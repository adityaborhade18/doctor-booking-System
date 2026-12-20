# Doctor Directory – Doctor Appointment Booking System

A MERN stack-based Doctor Appointment Booking System that allows patients to discover doctors, view their profiles, check availability, and book appointments. Doctors can manage their profiles and availability, while administrators verify and approve doctor registrations before making them visible to patients.

## 1. Project Description

Doctor Directory is a web-based application designed to simplify the process of finding doctors and booking appointments online.

The application provides three different roles: **Patient, Doctor, and Admin**, each with role-specific functionality.

- Patients can explore approved doctors, view their qualifications and specializations, check available appointment slots, and manage their bookings.
- Doctors can manage their professional profiles, configure their weekly availability, and manage appointment requests.
- Administrators can monitor platform activity, approve or reject doctor registrations, and view user and doctor statistics.

The main objective is to provide a simple, organized, and reliable appointment booking experience while ensuring that only approved doctors are available to patients.

## 2. Features and Functionality

### Patient Module
- Patient registration and login.
- Browse approved doctors.
- Search and filter doctors by specialization.
- View doctor profiles, qualifications, experience, and consultation fees.
- Check doctors' weekly availability.
- Book appointments based on available days and time slots.
- View appointment history and booking status.
- Cancel appointments.

### Doctor Module
- Doctor registration and login.
- Doctor profile management.
- Add professional qualifications, specialization, experience, and consultation fees.
- Configure weekly availability from Sunday to Saturday.
- Set available time ranges for individual weekdays.
- Patients cannot select appointment dates that fall on days when the doctor is unavailable.
- View appointment requests.
- Accept or reject appointment requests.
- Manage appointment statuses.

### Admin Module
- Secure admin login.
- View dashboard statistics, including registered patients and doctors.
- View pending doctor registrations.
- Approve or reject doctor accounts.
- Ensure that only approved doctors appear in patient-facing doctor listings.
- Monitor platform activity.

### Authentication and Security
- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Protected routes for patients, doctors, and administrators.
- Backend validation and error handling.

## 3. Technologies Used

| Category | Technologies |
|---|---|
| Frontend | React.js, Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| API Communication | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT |
| Password Security | bcrypt |
| API Testing | Postman |
| Version Control | Git and GitHub |
| AI Development Assistance | Code0 |


## 4. Project Structure

```text
doctor-directory/
│
├── client/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── context/
│       ├── services/
│       ├── routes/
│       ├── App.jsx
│       ├── main.jsx
│       └── index.css
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── app.js
│   └── server.js
│
└── README.md
```

## 5. Setup and Installation

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- MongoDB Atlas account or local MongoDB installation
- Git
- Code editor such as VS Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/adityaborhade18/doctor-booking-System

cd doctor-booking-System
```

### Step 2: Install Backend Dependencies

```bash
cd server

npm install
```

### Step 3: Configure Backend Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
CLIENT_URL=http://localhost:5173
```

Replace the placeholder values with your actual configuration.

### Step 4: Start the Backend

```bash
npm run dev
```

### Step 5: Install Frontend Dependencies

Open another terminal:

```bash
cd client

npm install
```

### Step 6: Configure Frontend Environment Variables

Create a `.env` file inside the client directory.

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 7: Start the Frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 7. Screenshots and Demonstration

Screenshots of the application will be added here.

### Patient Dashboard
<img width="763" height="431" alt="Screenshot 2026-12-20 190237" src="https://github.com/user-attachments/assets/b0bdfc5f-2503-4638-8f08-53bc5c09e5a4" />

### Doctor Dashboard
_Add doctor dashboard screenshot here._

### Admin Dashboard
_Add admin dashboard screenshot here._

### Doctor Availability Management
_Add weekly availability configuration screenshot here._

### Appointment Booking
_Add appointment booking screenshot here._

### Demonstration Video

_Add a link to the project demonstration video here._

## 8. AI Development Experience – Code0

During development, I used the Code0 AI development assistant to understand the existing project structure, implement additional business functionality, and improve the application's workflows.

I used AI assistance as a development support tool while reviewing the generated implementation, understanding the changes, and verifying the functionality.

### Specific Tasks Performed Using Code0

#### Task 1: Implemented Admin-Level Functionality

Initially, the application supported only Patient and Doctor authentication.

Using Code0, I implemented an additional Admin role with doctor verification and platform monitoring functionality.

The implementation included:

- Introducing an Admin role into the existing role-based authentication system.
- Implementing an admin dashboard.
- Adding functionality to view pending doctor registrations.
- Allowing administrators to approve or reject doctor registrations.
- Displaying the number of registered users and doctors on the admin dashboard.
- Ensuring that patients can view only approved doctors.

**Outcome:** Added an administrative verification workflow to ensure that newly registered doctors are reviewed before appearing in patient-facing listings.

#### Task 2: Implemented Weekly Doctor Availability Management

Initially, the application did not provide a complete weekly availability management workflow.

Using Code0, I implemented a feature that allows doctors to configure their availability for individual weekdays, from Sunday through Saturday.

The implementation included:

- Allowing doctors to enable or disable availability for each weekday.
- Allowing doctors to configure available time ranges for individual days.
- Storing the weekly availability information.
- Displaying appointment options according to the doctor's configured availability.
- Preventing patients from selecting appointment dates that fall on unavailable weekdays.

**Outcome:** Patients can select appointment dates based on the doctor's actual weekly availability, making the booking workflow more practical.

