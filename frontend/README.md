# 💼 Job Application Tracker

A full-stack Job Application Tracker built with **React, Django REST Framework, and SQLite**. Track job applications, manage their status, search and filter opportunities, and organize them with sorting and pagination.

## 🚀 Features

- **Create Jobs** – Add new job applications with relevant details.
- **View Applications** – Display all your tracked job applications.
- **Update Applications** – Edit existing job details.
- **Delete Applications** – Remove applications you no longer need.
- **Status Management** – Track application progress.
- **Search** – Search jobs by company, role, or location.
- **Filter** – Filter applications by status.
- **Sorting** – Sort applications by:
  - Newest first
  - Oldest first
  - Company name (A–Z)
  - Company name (Z–A)
- **Pagination** – Display 5 job applications per page.
- **Responsive UI** – Clean interface for managing applications.

## 🛠️ Tech Stack

| Frontend | Backend | Database |
|---|---|---|
| React | Django | SQLite |
| Vite | Django REST Framework | |
| JavaScript | Python | |
| CSS | REST API | |

## 📂 Project Structure

```text
job-tracker/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── constants.js
│   ├── .env
│   └── package.json
│
├── backend/
│   ├── jobs/
│   │   ├── models.py
│   │   ├── serializers.py
│   │   ├── views.py
│   │   ├── urls.py
│   │   └── tests.py
│   ├── config/
│   ├── .env
│   ├── manage.py
│   └── requirements.txt
│
└── README.md
```

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd job-tracker
```

### 2. Backend Setup

```bash
cd backend

python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Run migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend runs at: `http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend

npm install
npm run dev
```

Frontend runs at the URL provided by Vite, usually `http://localhost:5173/`.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs/` | Retrieve jobs |
| POST | `/api/jobs/` | Create a job |
| GET | `/api/jobs/<id>/` | Retrieve a specific job |
| PUT | `/api/jobs/<id>/` | Replace a job |
| PATCH | `/api/jobs/<id>/` | Update a job |
| DELETE | `/api/jobs/<id>/` | Delete a job |

### Query Parameters

The job listing endpoint supports:

| Parameter | Example | Description |
|---|---|---|
| `search` | `?search=Google` | Search jobs |
| `status` | `?status=Applied` | Filter by status |
| `ordering` | `?ordering=newest` | Sort results |
| `page` | `?page=2` | Navigate pages |

## 📈 Development Progress

- [x] Django backend setup
- [x] REST API development
- [x] React frontend setup
- [x] Create, Read, Update and Delete (CRUD)
- [x] Search functionality
- [x] Status filtering
- [x] Sorting (A–Z, Z–A, newest, oldest)
- [x] Pagination
- [ ] Authentication
- [ ] Deployment

## 🎯 Project Goal

Build a practical full-stack application while strengthening my understanding of:

- Python and Django REST Framework
- React and component-based architecture
- REST API integration
- CRUD operations
- Database queries and filtering
- Sorting and pagination
- Frontend state management
- Full-stack application development

---

**Built with ❤️ using React and Django.**