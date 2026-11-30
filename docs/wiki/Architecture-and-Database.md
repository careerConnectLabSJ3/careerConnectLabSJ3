# Architecture and database

CareerConnect uses a React/Vite browser client, an Express backend, and MongoDB accessed through Mongoose. GridFS stores resume PDFs and profile images. The backend, rather than the browser, calls Anthropic for optional AI operations.

```mermaid
flowchart LR
  Browser["React and Vite client"] -->|HTTP /api and session cookie| API["Express routes and controllers"]
  API --> Models["Mongoose models"]
  Models --> DB[("MongoDB")]
  API --> Files["GridFS file storage"]
  Files --> DB
  API -->|Confirmed AI request| AI["Anthropic API"]
```

## Repository map

| Location | Responsibility |
|---|---|
| `src/client/components` | React pages and reusable UI. |
| `src/client/utils` | Matching text anchors, PDF writing, date and job helpers. |
| `src/client/public` | Static styles and assets. |
| `src/client/tests` | Client acceptance and utility tests. |
| `src/server/controllers` | Authentication, profiles, jobs, applications, analytics, AI operations. |
| `src/server/models` | User, Job, and JobApplication schemas. |
| `src/server/serverUtils` | Validation, authorization helpers, matching, and storage. |
| `src/server/test` | Backend tests. |
| `.github/workflows` | CI and static-analysis configuration. |
| `meeting_minutes`, `contribution_log`, `AI_Log` | Team process and assessment evidence. |

## Data relationships

```mermaid
erDiagram
  USER ||--o{ JOB : posts
  USER ||--o{ JOB_APPLICATION : submits
  JOB ||--o{ JOB_APPLICATION : receives
```

- **User:** name, normalized email, password hash, role, professional fields, resume/avatar references, saved searches, and favourite job references.
- **Job:** recruiter reference, posting details, publication/deadline dates, application count, and Active/Closed/Draft status.
- **JobApplication:** applicant and job references, application date, status, and optional interview date. A unique compound index on job and applicant prevents duplicate applications.
- **GridFS:** `profileImages` and `resumes` buckets. Resume metadata and an optional original-resume reference belong to the user record.

## Request boundaries

The server declares API routes centrally in `server.js`. Controllers enforce role and ownership requirements for their operations. Session cookies identify the logged-in user. AI keys remain on the backend.

The current session configuration is intended for the course application and needs deployment hardening; see [Known Limitations](Known-Limitations-and-Future-Work.md).

Sources: [server](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/server.js), [User](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/models/user.js), [Job](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/models/job.js), [JobApplication](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/models/jobApplication.js), [GridFS utilities](https://github.com/careerConnectLabSJ3/careerConnectLabSJ3/blob/b144aa3d4bf25b2b15d5c52d7d15697837c59749/src/server/serverUtils/fileStorage.js).
