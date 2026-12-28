# 💼 Job Application Tracker

A full-stack Job Application Tracker built using **React, Django REST Framework, and SQLite**. Manage job applications, monitor application progress through dashboard statistics, search and filter opportunities, and organize applications with sorting and pagination.

## 🚀 Features

### 📋 Job Management
- **Create Jobs** – Add new job applications.
- **View Applications** – Display tracked job applications.
- **Update Applications** – Edit existing job details.
- **Delete Applications** – Remove applications.
- **Status Management** – Track the progress of each application.

### 🔍 Search & Filtering
- **Search** – Search applications by company, role, or location.
- **Filter** – Filter applications by their current status.

### ↕️ Sorting & Pagination
- **Sorting** – Organize applications by:
  - Newest first
  - Oldest first
  - Company name (A–Z)
  - Company name (Z–A)
- **Pagination** – Display 5 job applications per page.

### 📊 Dashboard & Analytics
- **Dashboard Statistics** – Get an overview of job application activity.
- **Stats API** – Retrieve application statistics grouped by status.
- **Application Overview** – Monitor application progress through dashboard metrics.

### 🎨 UI & UX
- Enhanced UI with improved CSS styling.
- Improved layout, spacing, and visual consistency.
- Better user experience and interface organization.
- Reusable React components.

## 🛠️ Tech Stack

| Frontend | Backend | Database |
|---|---|---|
| React | Python | SQLite |
| Vite | Django | |
| JavaScript | Django REST Framework | |
| CSS | REST API | |

## 📂 Project Structure

```text
job-tracker/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Filters.jsx
│   │   │   ├── JobForm.jsx
│   │   │   ├── JobList.jsx
│   │   │   └── Pagination.jsx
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

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd job-tracker
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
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

Apply database migrations:

```bash
python manage.py migrate
```

Start the Django development server:

```bash
python manage.py runserver
```

Backend URL: `http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the Vite development server:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173/`

## 🔗 API Documentation

### Job Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/jobs/` | Retrieve job applications |
| POST | `/api/jobs/` | Create a job application |
| GET | `/api/jobs/<id>/` | Retrieve a specific job |
| PUT | `/api/jobs/<id>/` | Replace a job |
| PATCH | `/api/jobs/<id>/` | Update a job |
| DELETE | `/api/jobs/<id>/` | Delete a job |

### Query Parameters

The job listing endpoint supports:

| Parameter | Example | Description |
|---|---|---|
| `search` | `?search=Google` | Search by company, role, or location |
| `status` | `?status=Applied` | Filter by application status |
| `ordering` | `?ordering=newest` | Sort applications |
| `page` | `?page=2` | Navigate between pages |

### Dashboard Statistics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/stats/` | Retrieve dashboard statistics |

*Note: Adjust the statistics endpoint above if your Django URL configuration uses a different path.*

## 📈 Development Progress

- [x] Django backend setup
- [x] REST API development
- [x] React frontend setup
- [x] Job CRUD operations
- [x] Search functionality
- [x] Status filtering
- [x] Sorting (A–Z, Z–A, newest, oldest)
- [x] Pagination
- [x] Dashboard statistics
- [x] Stats API integration
- [x] Enhanced UI/UX and CSS styling
- [ ] Authentication
- [ ] Deployment

## 🎯 Project Goals

This project focuses on developing practical full-stack development skills, including:

- Python and Django REST Framework
- React and component-based architecture
- REST API development and integration
- Database operations and ORM queries
- Search, filtering, sorting, and pagination
- Dashboard analytics and API aggregation
- Frontend state management
- UI/UX design and responsive styling
- Backend testing and validation

---

**Built with ❤️ using React and Django.**