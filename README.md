# InternTrack – Internship Application Management System

InternTrack is a MERN stack web application designed to help students organize, manage, and track their internship applications in one place.

The application provides a dashboard with application statistics and charts, along with features to add, update, search, filter, sort, and delete internship application records.

## Features

- **Dashboard:** View total applications and application status statistics.
- **Visual Analytics:** View application status distribution using pie and bar charts.
- **Add Applications:** Store company name, position, application date, job link, status, description, interview date, and notes.
- **Edit Applications:** Update existing application details.
- **Delete Applications:** Remove application records.
- **Search:** Search applications by company name or position.
- **Filter:** Filter applications by status.
- **Sort:** Sort applications by newest or oldest application date.
- **Form Validation:** Validate required fields, dates, and job URLs.
- **Error Handling:** Handle invalid requests and server-side errors.
- **Responsive UI:** Access the application on different screen sizes.

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- Axios
- React Router DOM
- Lucide React
- Recharts
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git and GitHub
- CodeZero VS Code Extension

## Project Structure

```text
InternTrack/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/varsha3226/InternTrack.git
```

Move into the project directory:

```bash
cd InternTrack
```

### 2. Set Up the Backend

Open a terminal:

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder.

Add the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB value with your own connection string. Never upload your actual `.env` file to GitHub.

Start the backend:

```bash
npm run dev
```

The backend will run at:

`http://localhost:5000`

### 3. Set Up the Frontend

Open another terminal:

```bash
cd client
npm install
```

Start the frontend:

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

Keep both frontend and backend servers running while using the application.

## API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Get all applications |
| GET | `/:id` | Get an application by ID |
| POST | `/` | Create an application |
| PUT | `/:id` | Update an application |
| DELETE | `/:id` | Delete an application |
| GET | `/stats` | Get dashboard statistics |

## Application Statuses

InternTrack supports four application statuses:

- Applied
- Interview
- Selected
- Rejected

## Validation and Error Handling

The application includes validation on both the frontend and backend.

- Company name and position are required.
- Application date is required and cannot be in the future.
- Interview date cannot be earlier than the application date.
- Optional job links must be valid HTTP or HTTPS URLs.
- Invalid application IDs are handled.
- Missing routes return a 404 response.
- Database validation errors are handled by the backend.

## Database

InternTrack uses MongoDB with Mongoose for data storage and schema validation.

Application records include:

- Company name
- Position
- Job description
- Application date
- Job link
- Application status
- Interview date
- Additional notes

## Screenshots

Screenshots of the application will be added here.

<!-- Add dashboard and applications page screenshots after creating them. -->

## Future Improvements

- User authentication and individual accounts.
- Email reminders for upcoming interviews.
- Export application records.
- Advanced dashboard analytics.

## Author

**Developed as a MERN Stack Software Developer Internship Practical Assessment.**

---

**Note:** This project is intended for learning and internship application tracking purposes.