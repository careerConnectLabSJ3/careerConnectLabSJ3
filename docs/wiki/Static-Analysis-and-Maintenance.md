# Static analysis and maintenance

Sprint 4 requires analysis in CI, documented issues and repairs, and links from fixes to analysis evidence.

## Tool configuration

[SonarQube workflow](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/.github/workflows/sonarqube.yml) scans non-fork PRs targeting `main`, using the repository's `SONAR_TOKEN` secret. Ordinary PRs to `develop` run the separate test/lint pipeline but do not trigger this SonarQube workflow.

## Maintenance record: PR #81

[PR #81](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/81) was merged into `develop` as [b144aa3](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/commit/b144aa3d4bf25b2b15d5c52d7d15697837c59749). Its description references the [PR #80 analysis report](https://sonarcloud.io/project/issues?id=careerConnectLabSJ3_careerConnectLabSJ3&pullRequest=80).

| Change | Evidence and verification status |
|---|---|
| Require a nonblank string session ID before job-matching database reads | Implemented in `jobMatchingController.js`; dedicated new validation tests were not added in this PR. |
| Reject non-string profile fields | Implemented in `profileController.js`; omitted fields remain permitted. |
| Explicit date comparator and Number parsing functions | Implemented in analytics and UI utilities/components. |
| Explicitly ignore selected async return values with void | Implemented in resume components; void itself does not handle rejected promises. |
| Remove selected focus/ARIA attributes | Implemented; browser accessibility behavior still needs contextual validation. |

The existing Jest, Vitest, and ESLint checks passed for [the PR head](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/actions/runs/46491590866). A post-fix SonarQube result was not verified for this documentation baseline; do not interpret the passing test pipeline as proof that every analyzer finding is closed.

The PR description names a fix in `jobSeekerController.js`, but that file is absent from the PR diff. Reconcile this statement with a specific finding and commit before using it as assessment evidence.

## Recording future maintenance

For each finding, record:

1. Rule/finding identifier and report URL.
2. Affected code and user impact.
3. Fix commit and reviewed PR.
4. Targeted test or justified verification procedure.
5. Post-fix scan result, or a documented reason for accepting a false positive.

Prefer links to stable findings or saved report artifacts. Filters that show only open findings can hide resolved items later. Preserve evidence without copying secrets or private data into reports.
