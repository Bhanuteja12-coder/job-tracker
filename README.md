# Job Application Tracker
A full stack app to track job applications.
## Tech stack
Django, Django REST Framework, SQLite, React, Vite, CSS
## API
| Method | URL             | Purpose        |
|--------|-----------------|----------------|
| GET    | /api/jobs/      | List jobs      |
| POST   | /api/jobs/      | Create a job   |
| GET    | /api/jobs/{id}/ | Get one job    |
| PUT    | /api/jobs/{id}/ | Replace a job  |
| PATCH  | /api/jobs/{id}/ | Update fields  |
| DELETE | /api/jobs/{id}/ | Delete a job   |

## Search and filter
GET /api/jobs/?search=google&status=applied

## Run locally
Backend (from backend/):
1. Create and activate a virtual environment
2. pip install -r requirements.txt
3. Copy .env.example to .env and set SECRET_KEY
4. python manage.py migrate
5. python manage.py runserver
Frontend (from frontend/):
1. npm install
2. Copy .env.example to .env
3. npm run dev