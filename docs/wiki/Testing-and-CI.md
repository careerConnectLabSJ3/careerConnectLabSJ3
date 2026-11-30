# Testing and continuous integration

## Run checks from the repository root

```sh
npm test
npm run test:unit
npm run test:acceptance
npm run lint
npm --prefix src/client run build
```

Install locked dependencies first as described in [Setup](Setup-and-Running.md). Use the root test scripts: the server package's standalone scripts are not the documented Jest entry point.

## Coverage structure

| Suite | Scope |
|---|---|
| Jest | Backend tests in `src/server/test` and client utility tests ending in `.unit.test.js`. |
| Vitest and Testing Library | React acceptance tests in `src/client/tests`, using jsdom. |
| ESLint | The current root lint command runs `eslint src/server`; it does not lint the frontend. |
| Vite build | Checks whether the frontend can produce a production bundle. |

Database and AI calls are mocked in relevant automated tests. Tests named integration tests exercise application boundaries with their configured test doubles; their names alone do not establish live database/provider coverage.

## GitHub Actions

The CI pipeline runs ESLint, Jest, and Vitest as separate jobs on PRs targeting `develop` or `main`, and on pushes to `main`. The SonarQube workflow separately runs on non-fork PRs targeting `main`.

[CI run 46491590866](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/actions/runs/46491590866), for PR #81 head `c5c2e0c`, completed successfully for all three CI jobs. This is historical evidence for that commit, not proof that later commits or live scenarios pass.

Sources: [CI configuration](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/.github/workflows/github-ci.yml), [Jest configuration](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/jest.config.js), [Vitest configuration](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/vite.config.js), [root scripts](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/package.json).

## Final demo validation

Use separate fictional seeker and recruiter accounts. Exercise registration/login, profile and resume operations, job posting/search, submission, applicant review, status changes, favourites, analytics, and both AI flows. Include failure cases and an unauthorized cross-account request.

Record the build commit and actual outcomes. Link any failures to issues and retest after repairs. A green automated pipeline does not replace this manual and live-AI validation.
