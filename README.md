# Study Task Scheduler

![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?logo=bootstrap&logoColor=white)

A full-stack web application that helps students organize their subjects, manage assignments and track their study progress.

Developed as a team project for the Web Engineering course at the Free University of Bozen-Bolzano (unibz), academic year 2025/2026.

## Features

- User registration and session-based authentication
- Subject and task management
- Task priorities and deadlines
- Task items with planned and actual study time
- Progress tracking and dashboard

## Tech Stack

| Layer | Technologies |
| --- | --- |
| Frontend | HTML, CSS, JavaScript, Bootstrap |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | bcrypt, express-session, connect-mongo |

The browser communicates with an Express REST API, which manages application data and sessions in MongoDB.

## Screenshots

### Homepage
![Homepage](docs/screenshots/homepage.png)

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### Subjects
![Subjects](docs/screenshots/subjects.png)

### Tasks
![Tasks](docs/screenshots/tasks.png)

### Task Items
![Task Items](docs/screenshots/task-items.png)

## Getting Started

Requirements: Node.js, npm and a MongoDB instance (local or Atlas).

```bash
git clone https://github.com/FelixAdami/study-task-scheduler.git
cd study-task-scheduler/backend
npm ci
cp .env.example .env
```

Configure the local `.env` file:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/study_task_scheduler
SESSION_SECRET=your_generated_session_secret
```

Use your own MongoDB connection string and generate a random session secret, for example:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start the application:

```bash
node index.js
```

Open [http://localhost:3000](http://localhost:3000) and register an account.

Keep your `.env` file private. The application is configured for local development.

## Contributors

- [Felix Adami](https://github.com/FelixAdami)
- Felix Hinteregger
- Florian Wierer

This project was developed for educational purposes.
