# Workspace Reservation System

## Description

Workspace Reservation System is a Single Page Application (SPA) built with Vanilla JavaScript. The application allows users to authenticate, create workspace reservations, manage their own reservations, and perform actions according to their assigned role.

This project was developed using:

- Vanilla JavaScript
- Vite
- JSON Server
- Tailwind CSS
- Local Storage

---

## Features

### Authentication

- User login
- Session persistence using Local Storage
- Logout functionality
- Route protection
- Role-based access control

### Administrator Permissions

Administrators can:

- View all reservations
- Create reservations
- Edit reservations
- Delete reservations
- Approve reservations
- Reject reservations

### User Permissions

Users can:

- Create reservations
- View only their own reservations
- Edit reservations that have not been approved
- Cancel their own reservations

---

## Project Structure

bash
src
├── api
│   └── http.js
├── components
│   ├── ReservationCard.js
│   └── Sidebar.js
├── controllers
│   ├── home.controller.js
│   ├── login.controller.js
│   └── reservation.controller.js
├── router
│   └── router.js
├── services
│   └── reservation.service.js
├── views
│   ├── homeView.js
│   ├── loginView.js
│   └── reservationFormView.js
├── utils.js
└── main.js


## Installation

1. Clone the repository:

bash
git clone <repository-url>


2. Install dependencies:

bash
npm install


3. Start JSON Server:

bash
npx json-server db.json


4. Start the development server:

bash
npm run dev


---

## Test Credentials

### Administrator

text
Email: admin@test.com
Password: A123456


### User

text
Email: user@test.com
Password: A123456


---

## Reservation Status

Reservations can have the following statuses:

- pending
- approved
- rejected
- cancelled

---

## Technologies Used

- JavaScript (ES6+)
- Vite
- JSON Server
- Tailwind CSS
- Local Storage

---

## Author

Dilan Chávez
