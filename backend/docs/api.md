# API Documentation

## Authentication (`/api/auth`)
- `POST /login`: Authenticate and receive JWT tokens.
- `POST /register`: Register a new user (Admin/Doctor/Nurse/Receptionist).

## Patients (`/api/patients`)
- `GET /`: Get all patients (Requires Auth).
- `GET /:id`: Get specific patient with medical history.
- `POST /`: Create a new patient (Requires ADMIN or RECEPTIONIST).

*(More endpoints to be added for Appointments, Vaccinations, and Prescriptions following the same RESTful pattern)*
