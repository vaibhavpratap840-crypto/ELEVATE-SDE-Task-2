# CredVault - Certificate Issuing & Verification Platform (Frontend)

Frontend prototype for **CredVault**, built for the ELEVATE SDE Internship (Task 2). Citizens can request digital certificates, track their application status, and verify issued certificates, while admins can review applications, issue or reject requests, and revoke certificates.

## Features & Pages

- **Home Page (`/`)**: Displays the CredVault title, tagline, and navigation to Request Certificate, Track Application, Verify Certificate, and Admin Login.
- **Request Certificate (`/request`)**: Form with Name, Phone, Gender, City, and State (all Indian states and UTs), with validation and automatic Application ID generation.
- **Track Application (`/track`)**: Look up application status (`Pending`, `Approved`, `Rejected`) and submission date by Application ID.
- **Verify Certificate (`/verify`)**: Public lookup by Certificate ID showing holder details, issue date, and status (`Valid`, `Revoked`, or `Not Found`).
- **Admin Login (`/admin/login`)**: Frontend authentication (`username: admin`, `password: admin`) with empty-field validation.
- **Admin Applications (`/admin/applications`)**: Table of all applications with `Issue` (approves application and generates a certificate) and `Reject` actions.
- **Admin Certificates (`/admin/certificates`)**: Table of all issued certificates with `Revoke` functionality.

## Tech Stack

- HTML5 (semantic structure)
- CSS3 (responsive layout with CSS custom properties)
- Vanilla JavaScript (ES6+, `localStorage` dummy data store ready to swap with backend APIs in Task 3)

## Project Structure

```text
ELEVATE-SDE-Task-2/
├── index.html
├── request/index.html
├── track/index.html
├── verify/index.html
├── admin/
│   ├── login/index.html
│   ├── applications/index.html
│   └── certificates/index.html
├── css/style.css
├── js/
│   ├── data.js
│   └── app.js
├── screenshots/
└── README.md
```

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/<your-username>/ELEVATE-SDE-Task-2.git
   ```
2. Open the folder in VS Code and launch `index.html` using **Live Server** (or open `index.html` directly in your browser).
3. Test with sample dummy data:
   - **Track Application IDs**: `#APP-0001` (Approved), `#APP-0002` (Pending), `#APP-0003` (Rejected)
   - **Verify Certificate IDs**: `#CERT-0001` (Valid), `#CERT-0002` (Revoked)
   - **Admin Credentials**: `admin` / `admin`

## Screenshots

### 1. Home Page
![Home Page](screenshots/home.png)

### 2. Request Certificate Page
![Request Certificate](screenshots/request.png)

### 3. Track Application Page
![Track Application](screenshots/track.png)

### 4. Verify Certificate Page
![Verify Certificate](screenshots/verify.png)

### 5. Admin Login Page
![Admin Login](screenshots/Admin-login.png)

### 6. Admin Applications Page
![Admin Applications](screenshots/Admin-Applications.png)

### 7. Admin Certificates Page
![Admin Certificates](screenshots/admin-certificates.png)
