# Repo Config

How `ethereumclassic/ethereumclassic-org-website` is set up on GitHub. These settings live outside git, so a change to one is a change to this page too. An admin of the repo sets them under Settings, or with the commands below.

A merge to `main` publishes the site, and a build runs whatever code the branch holds. The settings keep both behind a review. On 2026-11-30 strangers ran their own code in this site's preview builds through pull requests, which the [advisory](https://ethereumclassic.org/blog/2026-12-05-security-advisory-website-build-pipeline-incident/) describes.

## General

| Setting | Value | Why |
| --- | --- | --- |
| Object format | SHA-256 | Chosen when the repo is created and fixed from then on |
| Default branch | `main` | Netlify publishes it |
| Website | `https://ethereumclassic.org` | |
| Issues | On | The report and submit links on the site open one |
| Wiki, Projects, Discussions, Pages | Off | Nothing uses them, and Netlify hosts the site |
| Merge methods | Squash only | One commit per pull request |
| Squash commit | Pull request title, with the commit messages | [Credits](history.md#credits) read the number at the end of the title, and the co-authors |
| Auto-merge, update button, delete merged branches | On | |

```sh
R=repos/ethereumclassic/ethereumclassic-org-website
gh api -X PATCH $R -f homepage=https://ethereumclassic.org \
  -F has_issues=true -F has_wiki=false -F has_projects=false -F has_discussions=false \
  -F allow_squash_merge=true -F allow_merge_commit=false -F allow_rebase_merge=false \
  -f squash_merge_commit_title=PR_TITLE -f squash_merge_commit_message=COMMIT_MESSAGES \
  -F allow_auto_merge=true -F allow_update_branch=true -F delete_branch_on_merge=true
```

## Access

- The `website` team has write access. People get access through a team and never one by one.
- Two or three people are admins. An admin can edit the rules on this page, so each one is a way around them.
- Two-factor sign-in is required for the whole organization, and the base permission for its members is read.
- [CODEOWNERS](../.github/CODEOWNERS) names at least two people with write access. Nobody can approve their own pull request, so with one owner that person's changes to the build can never merge.

## Branch and Tag Rules

The rules are rulesets, kept in [.github/rulesets/](../.github/rulesets). GitHub does not read that folder by itself. Import each file under Settings, Rules, Rulesets, or run this after the first push, since the rules block a direct push to `main`.

```sh
for f in .github/rulesets/*.json; do gh api -X POST $R/rulesets --input "$f"; done
```

| File | What It Does |
| --- | --- |
| [main.json](../.github/rulesets/main.json) | No force push, no deletion and no merge commits on `main`, for anyone |
| [main-review.json](../.github/rulesets/main-review.json) | Every change is a pull request, apart from [the daily push](#the-daily-push). It takes two approvals, a code owner's among them when it touches the build. A new push clears the approvals, and someone other than its author has to approve it. Open threads block the merge |
| [landing-tag.json](../.github/rulesets/landing-tag.json) | `neoclassic-landing` can't move or go away, since the credits count from it |

Two checks have to pass, `check` from [check.yml](../.github/workflows/check.yml) and Netlify's deploy preview, which is the only build. Each is tied to the app that reports it, so a check of the same name from anywhere else does not count. Rename a job or the Netlify site and the rule has to follow, or no pull request can merge.

Two rules are left off on purpose.

- Branches don't have to be up to date with `main`. The daily batch moves `main`, and each move would send every open pull request back through a build.
- Signed commits are not required. GitHub [checks the commits on the branch too](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets#require-signed-commits), so one unsigned commit from a contributor blocks the squash.

## Actions

| Setting | Value | Why |
| --- | --- | --- |
| Allowed actions | GitHub's own, `pnpm/action-setup` and `taiki-e/install-action` | The ones the workflows use. Verified creators are not allowed as a group |
| Pin actions to a full commit | Required | A tag can be moved to other code |
| Workflows from forks | Approval for everyone outside the organization | They run the contributor's code |
| Workflow token | Read only | A job that needs more asks for it in its own file |
| Actions can create and approve pull requests | On | The weekly job opens one. The same switch lets a workflow approve, which would count as one of the two, so no workflow here does |

```sh
gh api -X PUT $R/actions/permissions -F enabled=true -f allowed_actions=selected -F sha_pinning_required=true
gh api -X PUT $R/actions/permissions/selected-actions -F github_owned_allowed=true -F verified_allowed=false \
  -f 'patterns_allowed[]=pnpm/action-setup@*' -f 'patterns_allowed[]=taiki-e/install-action@*'
gh api -X PUT $R/actions/permissions/fork-pr-contributor-approval -f approval_policy=all_external_contributors
gh api -X PUT $R/actions/permissions/workflow -f default_workflow_permissions=read -F can_approve_pull_request_reviews=true
```

## Secrets and Variables

Secrets go in an environment and never on the repo. A secret on the repo is readable by anyone who can push a branch with a changed workflow. The environments hand their secrets only to jobs on `main`. `publish` holds the key that can push and nothing else, so no job that runs packages or reads other sites can ask for it.

```sh
for e in upkeep publish; do
  gh api -X PUT $R/environments/$e --input - <<< \
    '{"deployment_branch_policy": {"protected_branches": false, "custom_branch_policies": true}}'
  gh api -X POST $R/environments/$e/deployment-branch-policies -f name=main
done
```

| Name | Kind | Used By |
| --- | --- | --- |
| `DATA_PUSH_KEY` | Secret in `publish` | The batch, to push its commit. The private half of the deploy key |
| `NEOCLASSIC_EXPORT_SECRET` | Secret in `upkeep` | The batch, to read traffic. Netlify holds the same value |
| `OPENAI_API_KEY` | Secret in `upkeep`, optional | The weekly job, to tag news and work links. A key made for this job alone, on an account with a spending limit. The job stops itself after 40 calls a run |
| `ARCHIVE_ORG_ACCESS_KEY`, `ARCHIVE_ORG_SECRET_KEY` | Secrets in `upkeep`, optional | The link checks, for a larger cap at archive.org |
| `OPENAI_MODEL` | Variable on the repo | The weekly job. Without it the key is not used |
| `UPKEEP_ENABLED` | Variable on the repo | Turns on the schedules of the link check, the batch and the weekly job when it is `true` |

Previews on Netlify get no secrets. Every key there is scoped to production deploys.

## Apps

- Netlify's app has access to this repo and the org's other Netlify sites, not to every repo. Deploy previews from forks wait for a maintainer's approval, which is a setting on the Netlify site.

## The Daily Push

The daily batch pushes to `main` with a deploy key, and nobody approves it. Deploy keys are on the bypass list of `main-review.json` and no other ruleset, so the key can't force push or delete `main`. That entry covers every deploy key with write access, so this is the only one the repo has.

With that bypass the key can push any file. GitHub limits pushes by path only in private and internal repos, so the limit is the list in [paths.ts](../scripts/batch/paths.ts), which the job checks before it commits. The key is the most sensitive secret here.

## Security Features

| Setting | Value |
| --- | --- |
| Private vulnerability reporting | On, since [SECURITY.md](../SECURITY.md) links to it |
| Secret scanning and push protection | On |
| Dependabot alerts | On |
| Dependabot pull requests | Off. Updates are made by hand, with a full build |
| Code scanning | On, default setup |

```sh
gh api -X PUT $R/private-vulnerability-reporting
gh api -X PUT $R/vulnerability-alerts
gh api -X DELETE $R/automated-security-fixes
gh api -X PATCH $R --input - <<< \
  '{"security_and_analysis": {"secret_scanning": {"status": "enabled"}, "secret_scanning_push_protection": {"status": "enabled"}}}'
gh api -X PATCH $R/code-scanning/default-setup -f state=configured
```

## Checking It

These only read.

```sh
gh api $R/rules/branches/main --jq '.[].type'
gh api $R/actions/permissions
for e in upkeep publish; do gh api $R/environments/$e/deployment-branch-policies --jq '.branch_policies[].name'; done
gh api $R/keys --jq '.[] | [.title, .read_only]'
gh api $R --jq .security_and_analysis
```
