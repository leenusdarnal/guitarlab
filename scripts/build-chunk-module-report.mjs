#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';

function normalizeModuleId(id, projectRoot) {
  if (id.startsWith('\0')) return id;

  const normalizedId = id.replaceAll('\\', '/');
  if (!isAbsolute(id)) return normalizedId;

  const relativeId = relative(projectRoot, id);
  if (relativeId === '..' || relativeId.startsWith(\`..\${sep}\`)) {
    return normalizedId;
  }

  return relativeId.split(sep).join('/');
}

export function createChunkModuleReport(bundle, projectRoot = process.cwd()) {
  const root = resolve(projectRoot);
  const chunks = Object.values(bundle)
    .filter((output) => output.type === 'chunk')
    .map((chunk) => {
      const modules = Object.entries(chunk.modules)
        .map(([id, metadata]) => ({
          id: normalizeModuleId(id, root),
          renderedBytes: metadata.renderedLength,
          originalBytes: metadata.originalLength
        }))
        .sort((left, right) => right.renderedBytes - left.renderedBytes);

      return {
        file: chunk.fileName,
        name: chunk.name,
        isEntry: chunk.isEntry,
        isDynamicEntry: chunk.isDynamicEntry,
        imports: chunk.imports,
        dynamicImports: chunk.dynamicImports,
        renderedBytes: modules.reduce((total, module) => total + module.renderedBytes, 0),
        originalBytes: modules.reduce((total, module) => total + module.originalBytes, 0),
        modules
      };
    })
    .sort((left, right) => right.renderedBytes - left.renderedBytes);

  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    commitSha: process.env.GUITARLAB_COMMIT_SHA || process.env.GITHUB_SHA || null,
    output: '.svelte-kit/output/client',
    chunks
  };
}

export function createChunkModuleReportPlugin({
  projectRoot = process.cwd(),
  reportPath = resolve(projectRoot, '.svelte-kit/build-chunk-module-report.json')
} = {}) {
  const clientOutput = resolve(projectRoot, '.svelte-kit/output/client');

  return {
    name: 'guitarlab-build-chunk-module-report',
    apply: 'build',
    async writeBundle(outputOptions, bundle) {
      if (!outputOptions.dir || resolve(outputOptions.dir) !== clientOutput) return;

      const report = createChunkModuleReport(bundle, projectRoot);
      await mkdir(dirname(reportPath), { recursive: true });
      await writeFile(reportPath, \`\${JSON.stringify(report, null, 2)}\n\`, 'utf8');
    }
  };
}
