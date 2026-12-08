# EquipRent – Equipment Rental Management System

## 1. Project Overview

EquipRent is a web-based Equipment Rental Management System developed to simplify and manage the process of renting equipment.

The system allows customers to browse available equipment, book rental items, and track their bookings. Administrators and staff members can manage equipment, users, bookings, inventory, payments, returns, and refunds through their respective dashboards.

**Project No.:** 21  
**Project Title:** Equipment Rental Management System  
**Project Name:** EquipRent

---

## 2. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Vite

### Backend
- Java
- Spring Boot
- Spring Data JPA
- Spring Security
- REST APIs

### Database
- MySQL

### Development Tools
- Visual Studio Code
- MySQL Workbench
- Git and GitHub
- Maven

---

## 3. User Roles

### Customer
- Register and log in
- Browse available equipment
- View equipment details
- Book equipment
- View booking information
- View payment details

### Admin
- Manage equipment
- Add new equipment
- Edit and delete equipment
- Manage registered users
- View system information

### Rental Manager
- View rental bookings
- Review booking requests
- Approve or manage bookings

### Inventory Staff
- Manage equipment issue operations
- Handle equipment returns
- Record equipment condition
- Manage inspection details

---

## 4. Main Features

- User Registration and Login
- Role-Based Access
- Equipment Catalogue
- Equipment Management
- Rental Booking System
- Booking Approval
- Equipment Issue and Return
- Equipment Inspection
- Payment Management
- Security Deposit Management
- Damage and Missing Item Charges
- Refund Management
- User Management
- Dashboard for Different User Roles

---

## 5. Project Structure

```text
EquipRent-Equipment-Rental-Management-System/
│
├── equipment-rental-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── equipment-rental/
│   ├── src/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── equipment_rental_db.sql
│
└── README.md
```

---

## 6. Software Requirements

Install the following software before running the project:

- Java JDK
- Node.js and npm
- MySQL Server
- MySQL Workbench
- Visual Studio Code (recommended)

---

## 7. Database Setup

1. Open MySQL Workbench.
2. Connect to your local MySQL Server.
3. Create a database named:

```sql
CREATE DATABASE equipment_rental_db;
```

4. Open the `equipment_rental_db.sql` file included in this repository.
5. Import and execute the SQL script in MySQL Workbench.
6. Configure the database connection in the backend's `application.properties` file.

Example database configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/equipment_rental_db
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
```

Replace `YOUR_MYSQL_PASSWORD` with your local MySQL password.

---

## 8. Backend Setup

1. Open the project in Visual Studio Code.
2. Open a terminal.
3. Navigate to the backend folder:

```powershell
cd equipment-rental
```

4. Run the Spring Boot application:

```powershell
.\mvnw.cmd spring-boot:run
```

Backend URL:

`http://localhost:8080`

---

## 9. Frontend Setup

1. Open another terminal.
2. Navigate to the frontend folder:

```powershell
cd equipment-rental-frontend
```

3. Install the required dependencies:

```powershell
npm install
```

4. Start the frontend application:

```powershell
npm run dev
```

Open the local URL displayed in the terminal. Usually:

`http://localhost:5173/`

---

## 10. Demo Login Accounts

The following demo accounts are available for testing different user roles.

| Role | Login Email |
|---|---|
| Admin | testcustomer@gmail.com |
| Rental Manager | jwttest@gmail.com |
| Inventory Staff | rautnikhil347@gmail.com |

**Important:** Demo account passwords will be shared separately by the project developer and are not published in this public repository.

### Customer Login
Customers can create their own accounts using the Registration option on the website and then log in with their registered credentials.

---

## 11. Important Notes

- Make sure MySQL Server is running before starting the backend.
- Configure your local database credentials in `application.properties`.
- Install frontend dependencies using `npm install`.
- Keep both frontend and backend applications running while using the website.
- Do not publish private passwords or database credentials.

---

## 12. Project Repository

**GitHub Repository:**

https://github.com/nikhilll347/EquipRent-Equipment-Rental-Management-System

---

**Developed as Project No. 21 – Equipment Rental Management System.**
