# Known limitations and future work

This register distinguishes observed implementation limits from work that still needs verification. It is based on develop commit `b144aa3` dated November 30, 2026.

| Area | Current limitation or evidence gap | Next step |
|---|---|---|
| Application lifecycle | The model supports Applied, Interview, Rejected, and Offer; the course specification also names Under Review. | Add the missing state consistently or obtain clarification and document the accepted mapping. |
| Notifications | Deadline reminders are implemented; complete coverage of interview invitations, application updates, and recruiter actions was not established in this review. | Run scenario-based acceptance checks and record results. |
| AI quality | Automated provider mocks cannot establish real output relevance. PR #73 did not claim live quality verification. | Evaluate representative and edge-case fictional inputs with the configured provider. |
| PDF editing | Scans, ambiguous text matches, and rewrites that do not fit may prevent safe editing. | Keep clear user feedback and validate varied PDF layouts. |
| AI deployment | Provider key/model access is external to the repository. | Verify deployment configuration and failure handling before the demo. |
| Session deployment | Server configuration uses a fixed session secret, default in-memory session storage, and cookies without the secure flag. | Before public production use, configure an external secret, suitable session storage, HTTPS, and appropriate cookie settings. |
| Analysis coverage | SonarQube targets main PRs; ESLint currently targets backend code. | Decide whether to expand coverage and preserve scan evidence for the final version. |
| Documentation | A verified deployment URL and completed Sprint 4 contribution records were not present in the inspected documentation. | Add reviewed links and records. |

These items should become tracked issues where they require implementation changes. Update this page with the resolving PR and verification evidence when each item is completed.

Sources: [application model](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/models/jobApplication.js), [server/session configuration](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/server.js), [matching PR #73](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/73), [analysis workflow](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/.github/workflows/sonarqube.yml), and [contribution log](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/contribution_log/contribution_log.md).
