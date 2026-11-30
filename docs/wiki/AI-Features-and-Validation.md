# AI features and validation

CareerConnect implements two AI enhancements: resume feedback and job matching. Both use server-side Anthropic requests and an optional `ANTHROPIC_MODEL` override. The code default is `claude-haiku-5-5`; provider availability must be checked in the deployment account.

## Resume feedback

| Item | Behavior |
|---|---|
| Purpose | Help job seekers improve the wording and clarity of resume bullets. |
| Inputs | The authenticated user's saved PDF and, when requested, a follow-up answer. |
| Prompt intent | Preserve supplied facts, emphasize contribution and measurable results, and avoid unsupported claims. |
| Output | Up to five structured edits, displayed against matching resume text. |
| User control | Review, approve or skip, preview, save, and restore the original after revision. |
| Safeguards | Structured-output validation, checks against unsupported numeric claims, unique source-text matching, and PDF fit checks. |
| Limitations | AI can be wrong; scanned text may not be matchable; revised text may not fit. Numeric checks do not prove every generated claim is true. |
| Privacy | Reviewing sends the saved PDF to Anthropic; follow-up answers are sent too. Resume contact details may be included. |
| Failure behavior | Missing key, unreadable PDF, provider error, timeout, rate limit, and export/save failures are surfaced to the user. Failed preview/save does not intentionally replace the active resume. |

Sources: [controller and prompts](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/resumeFeedbackController.js), [feedback UI](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/components/ResumeFeedback.jsx), [revision tests](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/test/resumeRevision.unit.test.js), [client tests](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/tests/ResumeFeedback.acceptance.test.jsx).

## Job matching

| Item | Behavior |
|---|---|
| Purpose | Recommend eligible jobs using a job seeker's professional background and interests. |
| Inputs | Skills, education, experience, up to 100 recent unique searches, saved resume when available, and eligible job postings. |
| Prompt intent | Ground recommendations in supplied evidence, allow reasonable partial matches, and explain missing qualifications. |
| Output | Up to four displayed recommendations, with explanations and relevant qualification information; reserves support refilling cards. |
| User control | Explicit confirmation for each AI run; non-AI search-based recommendations remain available. |
| Safeguards | Validate output fields, scores and job IDs; remove duplicates; recheck job availability and applications after processing. |
| Limitations | Scores are model estimates. Large catalogs require multiple calls. Broader suggestions may fill available cards and are labeled accordingly. |
| Privacy | Professional fields, search history, posting text, and the PDF are sent to Anthropic. Account identifiers are excluded from the constructed professional profile, but a PDF can contain contact details. |
| Failure behavior | Missing key, insufficient information, unreadable resume, timeout, rate limit, or provider errors produce action-level errors. |

Sources: [controller and prompts](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/controllers/jobMatchingController.js), [unit tests](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/test/jobMatching.unit.test.js), [client tests](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/tests/JobMatching.acceptance.test.jsx), [PR #73](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/73).

## Validation evidence and live evaluation

Automated tests mock provider responses. They verify request boundaries and application behavior, not the quality of a real model's reasoning. [PR #71](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/pull/71) reports a live resume review and numeric follow-up using a fictional resume, plus desktop and phone-width UI checks. These are author-reported results. PR #73 records that live recommendation quality had not been verified at its submission.

For each live evaluation, record the commit, date, model identifier, fictional input, actual output, expected behavior, reviewer decision, and any revision. Use these scenarios:

| Scenario | What to verify |
|---|---|
| Resume with clear accomplishments | Suggested rewrites preserve facts and improve clarity. |
| Resume without measurements | Output does not invent numbers or experience. |
| Scanned or ambiguous text | UI explains limitations and avoids unsafe edits. |
| Strong and partial job matches | Explanations refer to supplied qualifications; missing skills are accurate. |
| Empty profile/history or no eligible jobs | Clear empty/insufficient-information behavior. |
| Provider failure or rate limit | Useful error, no fabricated success, and preserved user data. |
| Job closes during AI processing | Closed job is excluded from final recommendations. |

Record completed results separately from this proposed checklist. Do not publish real resumes, keys, or personal test data as evaluation evidence.
