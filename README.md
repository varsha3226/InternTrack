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

### Testing and Development
- Jest
- Supertest
- MongoDB Memory Server
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension

## Project Structure

```text
InternTrack/
├── client/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       ├── index.css
│       └── main.jsx
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── tests/
│   ├── app.js
│   ├── jest.config.js
│   ├── server.js
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account or local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/varsha3226/InternTrack.git
cd InternTrack
```

### 2. Set Up the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB connection string. Never commit your actual `.env` file.

Start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Set Up the Frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

Keep both servers running while using the application.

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

- Applied
- Interview
- Selected
- Rejected

## Validation and Error Handling

- Company name and position are required.
- Application date is required and cannot be in the future.
- Interview date cannot be earlier than the application date.
- Optional job links must be valid HTTP or HTTPS URLs.
- Invalid application IDs are handled.
- Unknown routes return a 404 response.
- Database validation errors are handled by the backend.

## Testing

The backend uses Jest and Supertest for automated API testing, with MongoDB Memory Server providing a temporary database for tests.

Run the tests from the `server` directory:

```bash
npm test
```

**Latest test result:** 37 tests passed, 0 failed.

The test suite covers application CRUD operations, validation, error handling, routing, and dashboard statistics.

## Screenshots

### Dashboard
![InternTrack Dashboard](./screenshots/dashboard.png)

### Applications List
![Applications List](./screenshots/applications.png)

### Add/Edit Application Form
![Application Form](./screenshots/application-form.png)

### Search and Filtering
![Search and Filter](./screenshots/search-filter.png)

## Code0 AI Development Experience

Code0, the VS Code extension, was used during development to support project understanding, backend analysis, and testing.

Document the actual activities performed:

### Activity 1: Project Structure Review
- **Task:** Asked Code0 to review the InternTrack project structure and suggest an improvement.
- **How Code0 helped:** Identified areas for improvement, including the need for automated testing.
- **Independent verification:** Reviewed the existing folders and files and considered the suggested testing improvements.
- **Outcome:** Identified automated testing as an important next development step.

### Activity 2: Backend Architecture Review
- **Task:** Asked Code0 to explain how the Express routes, controllers, and MongoDB model work together.
- **How Code0 helped:** Explained the backend request flow and identified important API behaviours to test.
- **Independent verification:** Reviewed the route definitions, controller functions, and Mongoose model.
- **Outcome:** Improved understanding of the backend architecture and API responsibilities.

### Activity 3: Testing Strategy
- **Task:** Asked Code0 to propose a Jest and Supertest testing setup.
- **How Code0 helped:** Suggested a testing structure using MongoDB Memory Server to avoid affecting the actual database.
- **Independent verification:** Reviewed the proposed test setup and checked that tests used a temporary local database.
- **Outcome:** Established an isolated backend testing environment.

### Activity 4: Automated Test Implementation
- **Task:** Used Code0 to help draft the backend testing implementation.
- **How Code0 helped:** Assisted with the testing structure and test cases for application endpoints.
- **Independent verification:** Reviewed the implementation, ran the test suite, investigated failures, and corrected the backend error handling and validation behaviour.
- **Outcome:** Achieved 37 passing backend tests.

## Future Improvements

- User authentication and individual accounts.
- Email reminders for upcoming interviews.
- Export application records.
- Advanced dashboard analytics.

## Author

Developed as a MERN Stack Software Developer Internship Practical Assessment.

---

This project was developed for learning and internship application tracking purposes.
