<script lang="ts">
  import { onMount } from 'svelte';
  import { resolve } from '$app/paths';
  import Icon from '../../../lib/components/Icon.svelte';
  import {
    getLearnerStoragePersistenceStatus,
    requestLearnerStoragePersistence,
    type LearnerStoragePersistenceStatus
  } from '../../../lib/storage/persistence';
  import { exportActiveLearnerBackup } from '../../../lib/storage/backup-storage';
  import {
    clearLastBackupExportAt,
    readLastBackupExportAt,
    recordLastBackupExportAt
  } from '../../../lib/storage/backup-metadata';
  import {
    resetActiveLearnerData,
    restoreLearnerBackup,
    reviewLearnerBackup,
    type RestoreReview
  } from '../../../lib/storage/restore-storage';

  let isExporting = $state(false);
  let isReviewing = $state(false);
  let isRestoring = $state(false);
  let isResetting = $state(false);
  let feedback = $state({
    storage: { text: '', isError: false },
    export: { text: '', isError: false },
    restore: { text: '', isError: false },
    reset: { text: '', isError: false }
  });
  let lastBackupExportAt = $state<number | null>(null);
  let review = $state<Extract<RestoreReview, { success: true }> | null>(null);
  let selectedFileName = $state('');
  let restoreConfirmed = $state(false);
  let resetPhrase = $state('');
  let storageStatus = $state<LearnerStoragePersistenceStatus | null>(null);
  let isCheckingStorage = $state(true);
  let isRequestingPersistence = $state(false);

  onMount(() => {
    try {
      lastBackupExportAt = readLastBackupExportAt(window.localStorage);
    } catch {
      lastBackupExportAt = null;
    }
    void refreshStorageStatus();
  });

  async function refreshStorageStatus() {
    isCheckingStorage = true;
    try {
      storageStatus = await getLearnerStoragePersistenceStatus();
    } catch {
      showMessage(
        'storage',
        "The browser's storage status could not be checked. Your learner data has not been changed. Select Check again to retry.",
        true
      );
    } finally {
      isCheckingStorage = false;
    }
  }

  async function requestPersistentStorage() {
    isRequestingPersistence = true;
    try {
      storageStatus = await requestLearnerStoragePersistence();
      if (storageStatus.persisted || storageStatus.requestGranted) {
        showMessage('storage', 'This browser has granted persistent storage. Keep exporting backups for recovery.');
      } else if (storageStatus.canRequest) {
        showMessage('storage', 'The browser did not grant persistent storage. Keep a downloaded backup for recovery.', true);
      } else {
        showMessage('storage', 'This browser cannot make a keep-data request. Keep a downloaded backup for recovery.', true);
      }
    } catch {
      showMessage(
        'storage',
        "The browser could not complete the storage request. Your learner data has not been changed. Select Check again to retry.",
        true
      );
    } finally {
      isRequestingPersistence = false;
    }
  }

  function formatStorageBytes(bytes: number): string {
    if (bytes < 1024) return `${Math.round(bytes)} B`;
    const units = ['KB', 'MB', 'GB', 'TB'];
    let value = bytes / 1024;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
      value /= 1024;
      unit += 1;
    }
    return `${value.toFixed(value >= 10 ? 0 : 1)} ${units[unit]}`;
  }

  type FeedbackTarget = 'storage' | 'export' | 'restore' | 'reset';

  function showMessage(target: FeedbackTarget, value: string, error = false) {
    feedback = {
      ...feedback,
      [target]: { text: value, isError: error }
    };
  }

  function formatBackupDate(timestamp: number): string {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(timestamp);
  }

  function forgetBackupDownloadDate() {
    lastBackupExportAt = null;
    try {
      clearLastBackupExportAt(window.localStorage);
    } catch {
      // The learner data action still succeeds when local storage is unavailable.
    }
  }

  function recordBackupDownloadDate(timestamp: number): boolean {
    try {
      return recordLastBackupExportAt(window.localStorage, timestamp);
    } catch {
      return false;
    }
  }

  async function downloadBackup() {
    isExporting = true;
    showMessage('export', '');
    try {
      const exportedAt = Date.now();
      const backup = await exportActiveLearnerBackup(exportedAt);
      const file = new Blob([JSON.stringify(backup, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      const date = new Date().toISOString().slice(0, 10);
      link.href = url;
      link.download = `guitarlab-backup-${date}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      const metadataSaved = recordBackupDownloadDate(exportedAt);
      lastBackupExportAt = metadataSaved ? exportedAt : null;
      showMessage(
        'export',
        metadataSaved
          ? 'Backup download started. Your browser decides where the file is saved.'
          : 'Backup download started, but this browser could not save its download date.'
      );
    } catch {
      showMessage(
        'export',
        'GuitarLab could not create a backup. Your existing learner data has not been changed.',
        true
      );
    } finally {
      isExporting = false;
    }
  }

  async function selectBackup(event: Event) {
    const input = event.currentTarget as HTMLInputElement;
    const file = input.files?.[0];
    review = null;
    restoreConfirmed = false;
    showMessage('restore', '');
    if (!file) {
      selectedFileName = '';
      return;
    }

    selectedFileName = file.name;
    if (file.size > 10_000_000) {
      showMessage('restore', 'This file is too large. Choose a backup smaller than 10 MB.', true);
      input.value = '';
      return;
    }

    isReviewing = true;
    try {
      const result = await reviewLearnerBackup(await file.text());
      if (!result.success) {
        showMessage('restore', result.message, true);
        return;
      }
      review = result;
      showMessage('restore', 'Backup validated. Review the replacement preview before restoring.');
    } catch {
      showMessage('restore', 'GuitarLab could not read this backup from the selected file.', true);
    } finally {
      isReviewing = false;
    }
  }

  async function applyRestore() {
    if (!review || !restoreConfirmed) return;
    isRestoring = true;
    showMessage('restore', '');
    try {
      await restoreLearnerBackup(review.backup, true);
      forgetBackupDownloadDate();
      review = null;
      restoreConfirmed = false;
      selectedFileName = '';
      showMessage('restore', 'Restore completed. Your learner profile and local learning records have been replaced.');
    } catch {
      showMessage(
        'restore',
        'Restore failed. The database transaction was rolled back and the existing learner data was preserved.',
        true
      );
    } finally {
      isRestoring = false;
    }
  }

  async function resetLearner() {
    if (resetPhrase !== 'RESET') return;
    const confirmed = window.confirm(
      'Reset GuitarLab learner data on this device? This deletes the active profile and its learning history, then creates a fresh empty profile.'
    );
    if (!confirmed) return;

    isResetting = true;
    showMessage('reset', '');
    try {
      await resetActiveLearnerData(true);
      forgetBackupDownloadDate();
      review = null;
      restoreConfirmed = false;
      selectedFileName = '';
      resetPhrase = '';
      showMessage('reset', 'Your active learner data has been reset. A fresh empty profile is ready.');
    } catch {
      showMessage(
        'reset',
        'Reset failed. The database transaction was rolled back and your existing learner data was preserved.',
        true
      );
    } finally {
      isResetting = false;
    }
  }
</script>

<svelte:head>
  <title>Data & backups — GuitarLab</title>
  <meta
    name="description"
    content="Export, restore and safely reset your private GuitarLab learner data."
  />
</svelte:head>

<main id="main-content" tabindex="-1" class="data-page">
  <header>
    <a class="brand" href={resolve('/')}><span class="mark">G</span><strong>GuitarLab</strong></a>
    <a class="back-link" href={resolve('/')}><Icon name="arrow-left" size={14} /> Back to Today</a>
  </header>

  <section class="data-card">
    <div class="eyebrow">YOUR DATA · STORED ON THIS DEVICE</div>
    <h1>Keep your learning <em>safe.</em></h1>
    <p class="intro">
      Export a portable copy of your learner profile, preferences, lesson progress,
      assessment evidence, skill snapshots and practice sessions.
    </p>
    <section class="backup-panel export-panel" aria-labelledby="export-title">
      <div class="backup-icon" aria-hidden="true"><Icon name="download" size={24} /></div>
      <div>
        <h2 id="export-title">Export learner backup</h2>
        <p>
          Create a portable JSON copy of your active learner profile, preferences,
          lesson progress, assessments and practice history. The file stays on this
          device; GuitarLab does not upload it.
        </p>
        <button class="primary-button" type="button" onclick={downloadBackup} disabled={isExporting}>
          {isExporting ? 'Preparing backup…' : 'Download backup'} <Icon name="arrow-right" size={14} />
        </button>
        {#if lastBackupExportAt !== null}
          <p class="backup-recency">
            Last backup download started:
            <time datetime={new Date(lastBackupExportAt).toISOString()}>{formatBackupDate(lastBackupExportAt)}</time>.
            Your browser does not confirm where the file is saved.
          </p>
        {:else}
          <p class="backup-recency">No backup download has been started from this browser yet.</p>
        {/if}
        {#if feedback.export.text}
          <p class:error={feedback.export.isError} class="status-message" role={feedback.export.isError ? 'alert' : 'status'}>
            {feedback.export.text}
          </p>
        {/if}
      </div>
    </section>

    <section class="backup-panel" aria-labelledby="storage-protection-title">
      <div class="backup-icon" aria-hidden="true"><Icon name="shield-check" size={24} /></div>
      <div>
        <h2 id="storage-protection-title">Protect data in this browser</h2>
        {#if isCheckingStorage}
          <p role="status">Checking this browser's data-protection options…</p>
        {:else if storageStatus?.persisted === true}
          <p>This browser has agreed to keep GuitarLab's local data available. Browser settings or clearing site data can still remove it, so keep a downloaded backup too.</p>
        {:else if storageStatus?.persisted === false && storageStatus.canRequest}
          <p>GuitarLab stores your profile in this browser. The browser may clear it to save space. You can ask it to keep this site's data, but a backup is still the safest copy.</p>
        {:else if storageStatus?.persisted === false}
          <p>This browser cannot offer a keep-data request. It may clear site data, so download a backup and keep it somewhere safe.</p>
        {:else}
          <p>This browser does not report whether it may clear site data. Download a backup before changing browsers or clearing this site's data.</p>
        {/if}
        {#if storageStatus?.usageBytes !== null && storageStatus?.usageBytes !== undefined && storageStatus.quotaBytes !== null && storageStatus.quotaBytes !== undefined}
          <p>Approximate space used: {formatStorageBytes(storageStatus.usageBytes)} of {formatStorageBytes(storageStatus.quotaBytes)}.</p>
        {/if}
        <div class="storage-actions">
          {#if storageStatus?.persisted !== true && storageStatus?.canRequest}
            <button
              class="primary-button"
              type="button"
              onclick={requestPersistentStorage}
              disabled={isRequestingPersistence}
            >
              {isRequestingPersistence ? 'Asking…' : 'Ask this browser to keep GuitarLab data'}
            </button>
          {/if}
          <button
            class="file-picker"
            type="button"
            onclick={refreshStorageStatus}
            disabled={isCheckingStorage || isRequestingPersistence}
          >
            Check again
          </button>
        </div>
        {#if feedback.storage.text}
          <p class:error={feedback.storage.isError} class="status-message" role={feedback.storage.isError ? 'alert' : 'status'}>
            {feedback.storage.text}
          </p>
        {/if}
      </div>
    </section>

    <section class="section" aria-labelledby="restore-title">
      <div class="eyebrow">RECOVERY</div>
      <h2 id="restore-title">Restore from a backup</h2>
      <p class="section-copy">
        Select a GuitarLab backup file. It will be validated and previewed before any
        local data is changed.
      </p>
      <label class="file-picker">
        <span>{isReviewing ? 'Checking backup…' : 'Choose a backup file (JSON)'}</span>
        <input
          type="file"
          accept=".json,application/json"
          onchange={selectBackup}
          disabled={isReviewing || isRestoring}
        />
      </label>
      {#if selectedFileName}
        <p class="file-name">Selected: {selectedFileName}</p>
      {/if}

      {#if review}
        <div class="preview" aria-live="polite">
          <h3>Restore preview</h3>
          <p class="section-copy">
            {review.preview.replacesActiveProfile
              ? 'This backup belongs to a different learner profile and will replace the active profile.'
              : 'This backup will replace the records for the active learner profile.'}
          </p>
          <table>
            <thead><tr><th>Data</th><th>Add</th><th>Replace</th><th>Remove</th></tr></thead>
            <tbody>
              {#each Object.entries(review.preview.records) as entry (entry[0])}
                <tr>
                  <td>{entry[0].replace(/([A-Z])/g, ' $1')}</td>
                  <td>{entry[1].add}</td>
                  <td>{entry[1].replace}</td>
                  <td>{entry[1].remove}</td>
                </tr>
              {/each}
              <tr class="total-row">
                <th>Total</th>
                <th>{review.preview.totals.add}</th>
                <th>{review.preview.totals.replace}</th>
                <th>{review.preview.totals.remove}</th>
              </tr>
            </tbody>
          </table>
          <label class="confirm-choice">
            <input type="checkbox" bind:checked={restoreConfirmed} />
            <span>I understand this replaces my current active learner data with the selected backup.</span>
          </label>
          <button
            class="primary-button"
            type="button"
            onclick={applyRestore}
            disabled={!restoreConfirmed || isRestoring}
          >
            {isRestoring ? 'Restoring…' : 'Restore this backup'}
          </button>
        </div>
      {/if}
      {#if feedback.restore.text}
        <p class:error={feedback.restore.isError} class="status-message" role={feedback.restore.isError ? 'alert' : 'status'}>
          {feedback.restore.text}
        </p>
      {/if}
    </section>

    <section class="section danger-zone" aria-labelledby="reset-title">
      <div class="eyebrow">DESTRUCTIVE ACTION</div>
      <h2 id="reset-title">Reset learner data</h2>
      <p class="section-copy">
        This permanently deletes the active learner profile and its progress, assessments,
        mastery records and practice history from this browser. A new empty profile will
        be created. Export a backup first.
      </p>
      <label class="reset-label" for="reset-confirm">Type RESET to enable reset</label>
      <input
        id="reset-confirm"
        class="reset-input"
        type="text"
        autocomplete="off"
        spellcheck="false"
        bind:value={resetPhrase}
        placeholder="RESET"
      />
      <button
        class="danger-button"
        type="button"
        onclick={resetLearner}
        disabled={resetPhrase !== 'RESET' || isResetting}
      >
        {isResetting ? 'Resetting…' : 'Reset active learner data'}
      </button>
      {#if feedback.reset.text}
        <p class:error={feedback.reset.isError} class="status-message" role={feedback.reset.isError ? 'alert' : 'status'}>
          {feedback.reset.text}
        </p>
      {/if}
    </section>

    <p class="privacy-note">
      Your backup contains learner-owned records only. Audio recordings and media files
      are not included. Keep the downloaded file somewhere private and safe. This
      application does not sync learner data to a server.
    </p>
  </section>
</main>

<style>
  .data-page{max-width:820px;margin:0 auto;padding:28px 22px 70px}
  header{display:flex;justify-content:space-between;align-items:center;margin-bottom:52px}
  .brand{display:flex;align-items:center;gap:10px}.mark{width:34px;height:34px;display:grid;place-items:center;border-radius:10px;background:var(--primary);color:var(--primary-ink);font:700 22px Georgia,serif}.brand strong{font-size:15px}.back-link{font-size:12px;color:var(--muted)}
  .data-card{border:1px solid var(--border);border-radius:22px;background:var(--surface);padding:clamp(22px,5vw,48px)}
  .eyebrow{font-size:10px;letter-spacing:1.3px;color:var(--muted);font-weight:750}
  h1{font:500 clamp(34px,6vw,48px)/1.1 Georgia,serif;letter-spacing:-1.5px;margin:13px 0}h1 em{color:var(--primary)}
  .intro,.section-copy{color:var(--muted);font-size:13px;line-height:1.7;max-width:620px;margin:0 0 20px}
  .backup-panel{display:flex;align-items:flex-start;gap:16px;padding:20px;border:1px solid var(--border);border-radius:14px;background:var(--surface-raised);margin:28px 0}
  .backup-icon{width:38px;height:38px;flex:none;display:grid;place-items:center;border-radius:11px;background:color-mix(in srgb,var(--primary) 16%,transparent);color:var(--primary);font-size:22px}
  h2{font-size:15px;margin:2px 0 7px}.backup-panel p{font-size:12px;line-height:1.7;color:var(--muted);margin:0 0 14px}
  .primary-button,.danger-button{border:0;border-radius:10px;padding:13px 17px;font-weight:750;font-size:12px;cursor:pointer}.primary-button{background:var(--primary);color:var(--primary-ink)}.primary-button:disabled,.danger-button:disabled{opacity:.45;cursor:not-allowed}.primary-button :global(.icon){margin-left:12px}
  .section{border-top:1px solid var(--border);padding-top:25px;margin-top:30px}.file-picker{display:inline-flex;align-items:center;position:relative;overflow:hidden;min-height:44px;border:1px solid var(--control-border);border-radius:10px;padding:12px 15px;font-size:12px;font-weight:650;cursor:pointer;background:var(--surface-raised)}.file-picker:focus-within{outline:3px solid var(--focus);outline-offset:3px}.file-picker input:focus-visible{outline:0}.file-picker input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:pointer}.file-name{font-size:11px;color:var(--muted);margin:10px 0}
  .storage-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.storage-actions button:disabled{opacity:.45;cursor:not-allowed}
  .preview{border:1px solid var(--border);border-radius:13px;padding:18px;margin-top:18px}.preview h3{font-size:14px;margin:0 0 8px}.preview .section-copy{font-size:12px}
  table{width:100%;border-collapse:collapse;font-size:11px;margin:15px 0}th,td{padding:9px 7px;border-bottom:1px solid var(--border);text-align:right}th:first-child,td:first-child{text-align:left;text-transform:capitalize}thead{color:var(--muted)}.total-row{font-weight:750}
  .confirm-choice{display:flex;gap:10px;align-items:flex-start;font-size:11px;line-height:1.6;margin:16px 0}.confirm-choice input{accent-color:var(--primary);margin-top:2px}
  .danger-zone{border:1px solid color-mix(in srgb,var(--danger) 45%,var(--border));border-radius:13px;padding:18px;margin-top:30px}.danger-zone h2{margin-top:9px}.danger-zone .section-copy{margin-bottom:15px}
  .reset-label{display:block;font-size:11px;font-weight:650;margin-bottom:7px}.reset-input{display:block;width:100%;max-width:260px;border:1px solid var(--border);border-radius:9px;padding:11px 12px;background:var(--surface-raised);color:var(--text);font:inherit;font-size:12px;margin-bottom:12px}.danger-button{background:var(--danger);color:var(--danger-ink)}
  .status-message{padding:12px;background:var(--surface-raised);border-radius:9px;font-size:12px;line-height:1.6;margin:16px 0 0}.status-message.error{border:1px solid var(--danger)}
  .privacy-note{border-top:1px solid var(--border);padding-top:18px;margin:24px 0 0;color:var(--muted);font-size:11px;line-height:1.7}
  @media(max-width:520px){header{margin-bottom:28px}.backup-panel{flex-direction:column}.primary-button,.danger-button{width:100%}.preview{padding:12px}th,td{padding:8px 4px;font-size:10px}}

  /* Backup, restore and reset instructions are content, not metadata. */
  .back-link,
  .primary-button,
  .danger-button,
  .file-picker,
  .file-name,
  .reset-label,
  .status-message,
  .privacy-note {
    font-size: var(--font-size-supporting);
    line-height: var(--line-height-body);
  }

  .intro,
  .section-copy,
  .backup-panel p,
  .preview .section-copy {
    font-size: var(--font-size-body);
    line-height: var(--line-height-body);
  }

  .eyebrow {
    font-size: var(--font-size-metadata);
  }

  .backup-icon {
    font-size: inherit;
  }

  table {
    font-size: var(--font-size-metadata);
  }

  th,
  td {
    font-size: var(--font-size-metadata);
  }

  /* UI tool ergonomics pass — 22 Nov 2026 */

  .eyebrow,
  .file-name,
  table,
  th,
  td {
    font-size: var(--font-size-metadata);
    line-height: 1.4;
  }

  .intro,
  .section-copy,
  .backup-panel p,
  .preview .section-copy {
    font-size: var(--font-size-body);
    line-height: var(--line-height-body);
  }

  .back-link,
  .primary-button,
  .danger-button,
  .file-picker,
  .reset-label,
  .status-message,
  .privacy-note {
    font-size: var(--font-size-supporting);
    line-height: var(--line-height-body);
  }

  h2,
  .preview h3 {
    font-size: var(--font-size-panel-title);
    line-height: var(--line-height-heading);
  }
</style>
