# Agent instructions — ACU Engineering Hub

These instructions apply to every coding or repository agent working on this project.

## Project facts

- This is a static first-year Engineering Hub for Ahram Canadian University.
- The website is served as static files. There is no application backend and no build step required at serve time.
- `index.html` is the site shell; `assets/app.css` is the styling; `assets/app.js` contains routing, screens, and catalogue search.
- `catalogue.json` is generated. Do not edit it by hand. Change the approved source/generator workflow and regenerate only when the owner requests it.
- `data/timetable.json` is edited manually; verify exam details against the owner's approved schedule before changing it.
- Large academic files stay in their approved storage locations. Do not add large PDFs, videos, or batches of page images to Git history as a shortcut.

## Non-negotiable content rules

1. Do not invent lecture facts, answers, formulae, file names, dates, links, or exam details.
2. Every academic item must be traceable to an approved syllabus, lecture, question paper, answer key, or other owner-approved source.
3. When a source is missing or unclear, record it as **unverified / missing** rather than guessing.
4. Preserve original academic meaning. Do not silently paraphrase a source in a way that changes technical meaning.
5. Keep student IDs, personal emails, grades, private account details, and unapproved teacher/student marks off the public site.
6. Do not delete, move, overwrite, or deduplicate academic resources without an inventory and explicit owner approval.
7. Preserve the approved subject and section order and existing catalogue conventions.

## Collaboration workflow

- Never push directly to `main`.
- Make one narrowly scoped branch and one pull request per task.
- Before editing, inspect the current branch, the relevant source files, and any existing open pull requests that could overlap.
- Keep diffs small. Explain every changed file and why it is needed.
- Report what was actually tested. Separate verified results from assumptions; never claim a phone test, deployment, or source validation that did not happen.
- Use GitHub Issues for task handoffs and PR comments for evidence, questions, and review notes. Link the exact branch, commit, or PR.
- Do not claim another agent has completed work unless a commit, branch, or PR proves it.
- The project owner alone approves merges, production releases, destructive changes, account permission changes, and other irreversible actions.
- A successful preview deployment is not production approval.

## Suggested division of work

- **Planning/review agent:** clarify scope, verify source integrity, identify risks, and review the resulting diff independently.
- **Implementation agent:** make the code change on a task branch, run checks, and open a PR with a clear test report.
- **Audit/content agent:** inventory resources and verify catalogue entries, paths, and source references without changing academic content unless specifically authorized.
- Agents must state their actual access level. A role description does not imply repository access or permission to write.

## Before marking a task complete

Include:
1. Exact files and paths inspected/changed.
2. Source evidence for any academic content or timetable change.
3. Branch, commit, and PR link.
4. Checks run and their results, including mobile width tested where relevant.
5. Known limitations and anything still awaiting owner approval.
