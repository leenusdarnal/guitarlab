import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
const database='guitarlab-curriculum-cms-local';
const releaseManifest=JSON.parse(readFileSync(new URL('../content/curriculum/release.json',import.meta.url),'utf8'));
const [releaseMajor,releaseMinor,releasePatch]=releaseManifest.version.split('.').map(Number);
const baseReleaseId=releaseManifest.id;
const candidateVersion=`${releaseMajor}.${releaseMinor}.${releasePatch+1}`;
const candidateReleaseId=`curriculum-v${candidateVersion}`;
const suffix=Date.now().toString();
const draft='cms-draft-'+suffix, revision='cms-revision-'+suffix, audit='cms-audit-'+suffix;
function query(sql) {
  const r=spawnSync('npx',['wrangler','d1','execute',database,'--local','--command',sql],{encoding:'utf8'});
  if(r.status!==0){process.stderr.write(r.stderr||r.stdout);process.exit(r.status??1);}
  return r.stdout;
}
function expectFailure(sql,message) {
  const r=spawnSync('npx',['wrangler','d1','execute',database,'--local','--command',sql],{encoding:'utf8'});
  if(r.status===0) throw new Error(message);
}
const objects=query("SELECT name FROM sqlite_master WHERE type IN ('table','trigger','index') AND name LIKE 'curriculum_cms_%'");
for(const name of ['curriculum_cms_drafts','curriculum_cms_revisions','curriculum_cms_revisions_no_update','curriculum_cms_revisions_no_delete','curriculum_cms_role_events','curriculum_cms_role_events_no_update','curriculum_cms_role_events_no_delete','curriculum_cms_workflow_events','curriculum_cms_workflow_events_no_update','curriculum_cms_workflow_events_no_delete','curriculum_cms_audit_events','curriculum_cms_audit_events_no_update','curriculum_cms_audit_events_no_delete','curriculum_cms_release_candidates','curriculum_cms_release_candidates_no_update','curriculum_cms_release_candidates_no_delete','curriculum_cms_publications','curriculum_cms_publications_transition_guard','curriculum_cms_publications_no_delete','curriculum_cms_publication_verifications','curriculum_cms_publication_verifications_no_update','curriculum_cms_publication_verifications_no_delete']) {
  if(!objects.includes(name)) throw new Error('Missing CMS database object: '+name);
}
query("INSERT INTO curriculum_cms_drafts (id,title,status,created_by_user_id,created_by_email_snapshot,created_at,updated_at) VALUES ('"+draft+"','Fixture','draft','admin','admin@example.com',10,10)");
query("INSERT INTO curriculum_cms_revisions (id,draft_id,parent_revision_id,revision_number,content_json,content_sha256,schema_version,change_summary,author_user_id,author_email_snapshot,created_at) VALUES ('"+revision+"','"+draft+"',NULL,1,json_object('title','fixture'),'"+'a'.repeat(64)+"',1,'Initial fixture','admin','admin@example.com',10)");
query("UPDATE curriculum_cms_drafts SET current_revision_id='"+revision+"' WHERE id='"+draft+"'");
expectFailure("UPDATE curriculum_cms_revisions SET change_summary='tampered' WHERE id='"+revision+"'",'CMS revision update was not blocked.');
expectFailure("DELETE FROM curriculum_cms_revisions WHERE id='"+revision+"'",'CMS revision deletion was not blocked.');
const roleColumns=query("PRAGMA table_info(curriculum_cms_role_events)");
if(!roleColumns.includes('request_id')) throw new Error('CMS role events are missing request_id.');
const requestIndex=query("SELECT name FROM sqlite_master WHERE type='index' AND name='curriculum_cms_role_events_request_id_unique_idx'");
if(!requestIndex.includes('curriculum_cms_role_events_request_id_unique_idx')) throw new Error('CMS role request ID unique index is missing.');
query("INSERT INTO curriculum_cms_role_events (id,target_user_id,target_email_snapshot,role,action,actor_user_id,actor_email_snapshot,reason,created_at) VALUES ('role-"+suffix+"','editor-1','editor@example.com','editor','grant','admin','admin@example.com','Fixture grant',11)");
query("INSERT INTO curriculum_cms_role_events (id,target_user_id,target_email_snapshot,role,action,actor_user_id,actor_email_snapshot,reason,created_at,request_id) VALUES ('role-request-a-"+suffix+"','editor-2','editor2@example.com','editor','grant','admin','admin@example.com','Fixture request',14,'request-"+suffix+"')");
expectFailure("INSERT INTO curriculum_cms_role_events (id,target_user_id,target_email_snapshot,role,action,actor_user_id,actor_email_snapshot,reason,created_at,request_id) VALUES ('role-request-b-"+suffix+"','editor-3','editor3@example.com','editor','grant','admin','admin@example.com','Duplicate request',15,'request-"+suffix+"')",'CMS accepted a duplicate role request ID.');
expectFailure("UPDATE curriculum_cms_role_events SET action='revoke' WHERE id='role-"+suffix+"'",'CMS role events are not append-only.');
query("INSERT INTO curriculum_cms_workflow_events (id,draft_id,revision_id,event_type,actor_user_id,actor_email_snapshot,created_at) VALUES ('workflow-"+suffix+"','"+draft+"','"+revision+"','submitted','admin','admin@example.com',12)");
expectFailure("DELETE FROM curriculum_cms_workflow_events WHERE id='workflow-"+suffix+"'",'CMS workflow events are not append-only.');
query("INSERT INTO curriculum_cms_audit_events (id,actor_user_id,actor_email_snapshot,action,target_type,target_id,metadata_json,created_at) VALUES ('"+audit+"','admin','admin@example.com','fixture','draft','"+draft+"','{}',13)");
expectFailure("UPDATE curriculum_cms_audit_events SET action='tampered' WHERE id='"+audit+"'",'CMS audit events are not append-only.');
expectFailure("DELETE FROM curriculum_cms_audit_events WHERE id='"+audit+"'",'CMS audit events can be deleted.');
query("INSERT INTO curriculum_cms_release_candidates (id,base_release_id,candidate_release_id,candidate_version,content_sha256,source_revision_ids_json,bundle_gzip,actor_user_id,actor_email_snapshot,created_at) VALUES ('candidate-"+suffix+"','"+baseReleaseId+"','"+candidateReleaseId+"','"+candidateVersion+"','"+"b".repeat(64)+"','[]',X'1F8B','admin','admin@example.com',20)");
expectFailure("UPDATE curriculum_cms_release_candidates SET candidate_version='tampered' WHERE id='candidate-"+suffix+"'",'CMS release candidates are not immutable.');
expectFailure("DELETE FROM curriculum_cms_release_candidates WHERE id='candidate-"+suffix+"'",'CMS release candidates can be deleted.');
expectFailure("INSERT INTO curriculum_cms_role_events (id,target_user_id,target_email_snapshot,role,action,actor_user_id,actor_email_snapshot,reason,created_at) VALUES ('bad-role','u','u@example.com','owner','grant','admin','admin@example.com','invalid',1)",'CMS accepted an unknown role.');
const publication='publication-'+suffix;
query("INSERT INTO curriculum_cms_release_candidates (id,base_release_id,candidate_release_id,candidate_version,content_sha256,source_revision_ids_json,bundle_gzip,actor_user_id,actor_email_snapshot,created_at) VALUES ('"+publication+"','"+baseReleaseId+"','"+candidateReleaseId+"','"+candidateVersion+"','"+"c".repeat(64)+"','[]',X'1F8B','admin','admin@example.com',30)");
query("INSERT INTO curriculum_cms_publications (candidate_id,status,branch_name,lease_token,lease_expires_at,actor_user_id,actor_email_snapshot,created_at,updated_at) VALUES ('"+publication+"','preparing','curriculum/cms-"+publication+"','lease-1',9999999999999,'admin','admin@example.com',31,31)");
query("UPDATE curriculum_cms_publications SET status='pr_open',lease_token=NULL,lease_expires_at=NULL,base_commit_sha='abc',commit_sha='def',pull_request_number=1,pull_request_url='https://github.com/leenusdarnal/guitarlab/pull/1',updated_at=32 WHERE candidate_id='"+publication+"'");
const publicationState=query("SELECT status FROM curriculum_cms_publications WHERE candidate_id='"+publication+"'");
if(!publicationState.includes('pr_open')) throw new Error('CMS publication state did not record the valid leased transition.');
expectFailure("UPDATE curriculum_cms_publications SET status='failed',error_message='tampered',updated_at=10000000000001 WHERE candidate_id='"+publication+"'","CMS publication state accepted an invalid terminal transition.");
expectFailure("DELETE FROM curriculum_cms_publications WHERE candidate_id='"+publication+"'","CMS publication history can be deleted.");
query("INSERT INTO curriculum_cms_publication_verifications (id,candidate_id,pull_request_number,merge_commit_sha,merged_at,verified_at,content_sha256,actor_user_id,actor_email_snapshot,created_at) VALUES ('verification-"+suffix+"','"+publication+"',42,'dddddddddddddddddddddddddddddddddddddddd','2026-12-08T18:35:40Z',33,'eeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee','admin','admin@example.com',33)");
expectFailure("UPDATE curriculum_cms_publication_verifications SET merge_commit_sha='ffffffffffffffffffffffffffffffffffffffff' WHERE candidate_id='"+publication+"'","CMS publication verification is not immutable.");
expectFailure("DELETE FROM curriculum_cms_publication_verifications WHERE candidate_id='"+publication+"'","CMS publication verification can be deleted.");

console.log('Curriculum CMS D1 migration checks passed: immutable revisions, append-only role/workflow/audit events, immutable release candidates, unique role request IDs, and guarded publication state and immutable merged-publication verification verified.');
