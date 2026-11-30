# Requirements and sprint progress

The Sprint 4 course guidelines require finalizing core features, implementing at least two generative-AI enhancements, testing through CI, peer review, static analysis, and complete team evidence. This page maps those expectations to repository artifacts; it does not declare every criterion complete.

## Feature traceability

| Requirement area | Implementation evidence | Validation or remaining check |
|---|---|---|
| Authentication and profiles | [Authentication controller](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/authController.js); [profile controller](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/profileController.js); [profile story #4](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/issues/4) | Verify both account roles and profile editing in the final demo. |
| Resume management | [Resume story #7](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/issues/7); [PR #36](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/36) | Upload, replacement, deletion, invalid files, and size limits. |
| Search and listings | [Search controller](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/jobSeekerController.js); [PR #77](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/77) | Search, posting eligibility, details, sorting, and pagination. |
| Applications and tracking | [Application controller](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/applicationController.js); [PR #51](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/51) | Under Review is absent from the current status enum; reconcile with the specification. |
| Recruiter tools | [Job controller](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/jobController.js); [PR #61](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/61) | Posting management, applicant access, ownership restrictions, and status changes. |
| Notifications and analytics | [Deadline logic](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/jobSeekerController.js); [analytics PR #77](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/77) | Confirm full notification coverage for interviews, application updates, and recruiter actions. |
| AI resume feedback | [Resume feedback controller](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/resumeFeedbackController.js); [PR #71](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/71) | Automated tests plus recorded representative live outputs. |
| AI job matching | [Issue #68](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/issues/68); [merged PR #73](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/73) | Automated tests exist; PR #73 explicitly says live recommendation quality was not verified. |

## Sprint history

- **Sprint 1:** project foundation, registration/login validation, profile work, and initial database setup. See [contribution log](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/contribution_log/contribution_log.md).
- **Sprint 2:** React migration and the core job/resume/application workflow. See [Sprint 2 integration PR #52](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/52).
- **Sprint 3:** recruiter applicant review, saved jobs, posting management, and expanded CI/test work. See [Sprint 3 minutes](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/meeting_minutes/s3_meeting_minutes.md).
- **Sprint 4:** AI resume assistance, search/AI recommendations, profile analytics, and static-analysis maintenance. See [Sprint 4 minutes](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/meeting_minutes/s4_meeting_minutes.md) and [PR #81](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/81).

## Evaluation checklist

- Finalize acceptance criteria in the linked issues and project board.
- Record a reviewer other than the author for each feature PR.
- Preserve test and static-analysis evidence for the evaluated commit.
- Document real AI outputs, limitations, privacy, and failure cases.
- Keep meeting minutes, contribution records, and each member's Sprint 4 AI-log PDF in the repository.
- Prepare the Sprint 4 summary report and final demonstration.
- Record TA approval for any new or substantially modified team-proposed feature where required.

The wiki indexes these artifacts; it does not replace the required repository files or the course submission.
