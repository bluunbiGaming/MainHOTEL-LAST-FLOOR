# Recovery, Change, and Deployment Workflow — HOTEL: LAST FLOOR

This process must be included in every future HOTEL: LAST FLOOR recovery snapshot, master save point, restore guide, and checklist. It applies to changes and restores alike.

1. Confirm the exact HOTEL: LAST FLOOR repository and source before editing. Keep it separate from BluunbiRoom and all other game projects.
2. Before major edits, create a new dated, complete recovery snapshot. Never overwrite or replace an earlier master save point.
3. Edit only the requested files. Review the resulting source, asset references, runtime dependencies, and project structure for errors, missing files, broken links, and unintended duplicates.
4. Commit the change to the intended branch and record the commit SHA.
5. Check every GitHub Actions deployment run associated with that commit. Queued/running is still pending; wait for completed status and verify successful conclusion.
6. If deployment fails, inspect the job logs, repair the cause, commit again, and repeat. Do not announce completion or share a live link while deployment is pending or failed.
7. After Actions succeeds, verify deployed files and the actual browser game where possible. If visuals or behavior do not match, troubleshoot cache, source paths, and runtime loading; a successful commit alone is not proof.
8. Report what was changed and what was actually verified, clearly distinguishing confirmed results from anything still untested.
9. A restore must preserve the complete game source, assets, styles, scripts, dependencies, workflows, and established mechanics. Run this same deployment and verification process after restoring.

## User's required completion rule
**No game change is finished until the correct repository is committed, required GitHub Actions runs have completed successfully, and the deployed game/files have been checked.**
