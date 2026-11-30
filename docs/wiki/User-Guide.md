# User guide

## Create an account and manage a profile

1. Choose **Register**, enter the requested details, and select the appropriate role.
2. Log in. The dashboard depends on whether the account is a job seeker or recruiter.
3. Select the profile picture in the header to open **Profile**.
4. Edit the profile and save changes. A selected avatar is a preview until saved; supported images are PNG or JPEG up to 2 MB.

Job seekers can enter education, experience, and skills, and upload a PDF resume up to 5 MB. They can replace or delete the saved resume.

## Find and apply for jobs

1. Open the job seeker dashboard and browse Job Opportunities.
2. Search by title, skill, company, or other supported posting text.
3. Switch between all, active, and closed postings, and sort by newest, oldest, or title.
4. Open a posting's details and apply when it is eligible. Follow the displayed confirmation or validation message.
5. Use **Applications** to view application history and filter by status.
6. Use **Favourites** to revisit saved jobs.

The stored application statuses in this version are **Applied**, **Interview**, **Rejected**, and **Offer**. A distinct **Under Review** status is not implemented in the model. Deadline reminders appear on the dashboard; do not assume that every recruiter action produces a separate notification.

## Use AI assistance

For resume feedback, open **Profile → Improve resume with AI**. Start a review, examine suggested edits, answer a follow-up if needed, approve suitable edits, preview the updated PDF, and save it. **Restore original** becomes available after saving a revision.

For job matching, use the recommendation area on the dashboard. Search-based suggestions work without AI. Confirm the data-sharing request before starting AI matching. Read the explanation and missing-qualification notes before deciding to apply.

AI output is advice to review, not a guarantee of qualification or a reason to invent resume facts. See [AI Features and Validation](AI-Features-and-Validation.md).

## Recruiter workflow

1. Log in as a recruiter and open the dashboard.
2. Create a job posting with its title, company, department, location, description, requirements, dates, and status.
3. Manage existing postings, including editing, duplicating, and closing postings.
4. Open the applications for a posting, search or sort candidates, and inspect a candidate's profile and available resume.
5. Update the application status using the provided controls.

## Analytics

Profile analytics provides job seeker application/status views and recruiter application-volume/status views with 30-day, 90-day, and all-time ranges.

Sources: [routes and role-specific pages](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/App.jsx), [dashboard](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/components/JobSeekerDashboard.jsx), [profile](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/components/Profile.jsx), [analytics](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/components/ProfileAnalytics.jsx), and [recruiter applications](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/client/components/RecruiterApplications.jsx).
