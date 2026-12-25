# SalonIQ - Multi-Tenant Salon Booking Management System
## Project Report

**Submitted by:** Parth Sharma  
**B.Tech Computer Science Engineering**  
**Internship Project**

---

## Table of Contents

1. [Introduction](#introduction)
2. [Problem Statement](#problem-statement)
3. [Objectives](#objectives)
4. [System Architecture](#system-architecture)
5. [Technology Stack](#technology-stack)
6. [Database Design](#database-design)
7. [API Documentation](#api-documentation)
8. [Features](#features)
9. [Security Implementation](#security-implementation)
10. [Testing](#testing)
11. [Deployment](#deployment)
12. [Future Scope](#future-scope)
13. [Conclusion](#conclusion)

---

## 1. Introduction

SalonIQ is a comprehensive multi-tenant salon booking and management SaaS platform designed to streamline operations for salon owners while providing customers with an intuitive booking experience. The system enables multiple salons to operate independently on a single platform, each with its own users, services, stylists, and bookings.

The project addresses the growing need for digital transformation in the beauty and wellness industry, providing a scalable solution that can serve salons of all sizes.

### 1.1 Background

Traditional salon management relies heavily on manual processes, phone calls, and paper-based record-keeping. This leads to inefficiencies, double bookings, missed appointments, and poor customer experience. SalonIQ modernizes these operations through a web-based platform accessible from anywhere.

### 1.2 Scope

The system covers:
- Multi-tenant salon management
- User authentication and authorization
- Service/treatment management
- Stylist management with scheduling
- Customer booking system
- Booking conflict detection
- Dashboard analytics for owners
- Role-based access control

---

## 2. Problem Statement

The beauty and wellness industry faces several challenges:

1. **Manual Booking Processes:** Most salons rely on phone calls and manual appointment books, leading to errors and inefficiencies.
2. **No Centralized Management:** Salon owners struggle to manage multiple aspects of their business (services, staff, appointments) in one place.
3. **Customer Inconvenience:** Customers cannot view available services or book appointments outside business hours.
4. **Double Bookings:** Manual systems often result in scheduling conflicts.
5. **Lack of Analytics:** Owners have limited visibility into business performance metrics.
6. **Scalability Issues:** Existing solutions are either too expensive for small salons or lack multi-tenant capabilities for larger chains.

SalonIQ addresses these challenges by providing an integrated, web-based solution that automates booking, centralizes management, and provides actionable insights.

---

## 3. Objectives

### 3.1 Primary Objectives

1. Develop a multi-tenant architecture allowing independent salon operations
2. Implement secure authentication and authorization using JWT
3. Create an intuitive booking system with conflict detection
4. Build role-based dashboards for different user types
5. Ensure data isolation between tenants
6. Provide responsive web interface accessible across devices

### 3.2 Secondary Objectives

1. Implement caching for performance optimization
2. Add scheduled tasks for booking expiration
3. Create comprehensive demo data for testing
4. Ensure production-ready code quality
5. Provide complete API documentation

---

## 4. System Architecture

### 4.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Client Layer                         │
│              (React + Vite Frontend)                     │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP/REST API
┌────────────────────▼────────────────────────────────────┐
│                  Presentation Layer                       │
│              (Spring Boot Controllers)                    │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                   Business Layer                         │
│              (Spring Boot Services)                       │
└────────────────────┬────────────────────────────────────┘
                     │
┌────────────────────▼────────────────────────────────────┐
│                  Data Access Layer                       │
│              (Spring Data JPA Repositories)              │
└────────────────────┬────────────────────────────────────┘
                     │
        ┌────────────┴────────────┐
        │                         │
┌───────▼────────┐      ┌────────▼────────┐
│   MySQL DB     │      │     Redis       │
│  (Persistent)  │      │    (Cache)      │
└────────────────┘      └─────────────────┘
```

### 4.2 Multi-Tenant Architecture

Each salon operates as an independent tenant with complete data isolation:

```
Tenant (Salon)
├── Users (Owners, Stylists, Customers)
├── Treatments (Services offered)
├── Stylists (Staff with schedules)
└── Bookings (Appointments)
```

Tenant isolation is enforced at the database level through tenant-aware queries and at the application level through security checks.

### 4.3 Security Architecture

```
Request → JWT Filter → JWT Validation → User Details → Security Context
                                                              │
                                                              ▼
                                                    Role-Based Access Control
                                                              │
                                                              ▼
                                                    Tenant Isolation Check
                                                              │
                                                              ▼
                                                    Business Logic Execution
```

---

## 5. Technology Stack

### 5.1 Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| Java | 17 | Programming language |
| Spring Boot | 3.x | Application framework |
| Spring Security | 6.x | Authentication/authorization |
| Spring Data JPA | 3.x | Database access |
| Hibernate | ORM | Object-relational mapping |
| MySQL | 8.x | Relational database |
| Redis | 7.x | Caching layer |
| JWT | io.jsonwebtoken:jjwt | Stateless authentication |
| Maven | 3.x | Build tool |
| JUnit | 5.x | Unit testing |
| Mockito | 5.x | Mock testing |
| Docker | Latest | Containerization |

### 5.2 Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI library |
| Vite | 5.x | Build tool |
| React Router | 6.x | Client-side routing |
| Axios | 1.x | HTTP client |
| JavaScript | ES6+ | Frontend language |
| CSS3 | - | Styling |

---

## 6. Database Design

### 6.1 Entity Relationship Diagram

```
┌─────────────┐       ┌─────────────┐
│   Tenant    │◄──────│    User     │
│  (Salon)    │       │  (Account)  │
└──────┬──────┘       └──────┬──────┘
       │                      │
       │                      │
       │              ┌───────▼───────┐
       │              │   Stylist     │
       │              │  (Staff)      │
       │              └───────┬───────┘
       │                      │
       │              ┌───────▼───────┐
       │              │   Booking     │
       │              │ (Appointment) │
       │              └───────┬───────┘
       │                      │
       │              ┌───────▼───────┐
       │              │  Treatment    │
       │              │   (Service)   │
       │              └───────────────┘
       │
       └───────┬───────────────┐
               │               │
        ┌──────▼──────┐  ┌────▼──────┐
        │  Treatment  │  │  Booking  │
        └─────────────┘  └───────────┘
```

### 6.2 Entity Descriptions

#### Tenant
- Represents a salon/business
- Attributes: id, name, email, contact, address
- Relationships: One-to-many with Users, Treatments, Stylists, Bookings

#### User
- Represents authenticated users
- Attributes: id, email, name, password, contact, role, tenant_id
- Roles: OWNER, CUSTOMER, STYLIST
- Relationships: Many-to-one with Tenant, One-to-one with Stylist

#### Treatment
- Represents salon services
- Attributes: id, name, duration_minutes, price, description, tenant_id
- Relationships: Many-to-one with Tenant, One-to-many with Bookings

#### Stylist
- Represents salon staff
- Attributes: id, name, contact, work_start_time, work_end_time, user_id, tenant_id
- Relationships: Many-to-one with Tenant and User, One-to-many with Bookings

#### Booking
- Represents appointments
- Attributes: id, start_time, end_time, status, user_id, treatment_id, stylist_id, tenant_id
- Status: PENDING, CONFIRMED, COMPLETED, CANCELLED
- Relationships: Many-to-one with User, Treatment, Stylist, Tenant

---

## 7. API Documentation

### 7.1 Authentication APIs

#### Owner Signup
```
POST /api/auth/signup
Content-Type: application/json

Request Body:
{
  "name": "Salon Name",
  "email": "owner@email.com",
  "password": "password",
  "contact": "1234567890",
  "address": "Salon Address"
}

Response:
{
  "token": "jwt-token",
  "email": "owner@email.com",
  "role": "ROLE_OWNER",
  "tenantId": 1
}
```

#### Customer Signup
```
POST /api/auth/customer-signup
Content-Type: application/json

Request Body:
{
  "name": "Customer Name",
  "email": "customer@email.com",
  "password": "password",
  "contact": "1234567890",
  "tenantId": 1
}

Response:
{
  "token": "jwt-token",
  "email": "customer@email.com",
  "role": "ROLE_CUSTOMER",
  "tenantId": 1
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

Request Body:
{
  "email": "user@email.com",
  "password": "password"
}

Response:
{
  "token": "jwt-token",
  "email": "user@email.com",
  "role": "ROLE_OWNER",
  "tenantId": 1
}
```

### 7.2 Tenant APIs

#### Get All Salons
```
GET /api/tenants
Response:
[
  {
    "id": 1,
    "name": "Glamour Studio",
    "address": "123 Main Street",
    "contact": "9876543210"
  }
]
```

#### Get Salon Details
```
GET /api/tenants/{tenantId}
Response:
{
  "id": 1,
  "name": "Glamour Studio",
  "email": "contact@glamourstudio.com",
  "contact": "9876543210",
  "address": "123 Main Street"
}
```

#### Get Salon Treatments
```
GET /api/tenants/{tenantId}/treatments
Response:
[
  {
    "id": 1,
    "name": "Classic Haircut",
    "durationMinutes": 30,
    "price": 500.00,
    "description": "Professional haircut"
  }
]
```

### 7.3 Booking APIs

#### Create Booking
```
POST /api/bookings
Authorization: Bearer {token}
Content-Type: application/json

Request Body:
{
  "treatmentId": 1,
  "stylistId": 1,
  "startTime": "2026-11-21T10:00:00"
}

Response:
{
  "id": 1,
  "treatmentName": "Classic Haircut",
  "stylistName": "John Doe",
  "startTime": "2026-11-21T10:00:00",
  "endTime": "2026-11-21T10:30:00",
  "status": "PENDING"
}
```

#### Get My Bookings
```
GET /api/bookings/my
Authorization: Bearer {token}

Response:
[
  {
    "id": 1,
    "treatmentName": "Classic Haircut",
    "stylistName": "John Doe",
    "startTime": "2026-11-21T10:00:00",
    "endTime": "2026-11-21T10:30:00",
    "status": "CONFIRMED"
  }
]
```

#### Get Tenant Bookings (Owner)
```
GET /api/bookings/tenant
Authorization: Bearer {token}
Role: OWNER

Response:
[
  {
    "id": 1,
    "customerEmail": "customer@email.com",
    "treatmentName": "Classic Haircut",
    "stylistName": "John Doe",
    "startTime": "2026-11-21T10:00:00",
    "endTime": "2026-11-21T10:30:00",
    "status": "CONFIRMED"
  }
]
```

#### Confirm Booking
```
PATCH /api/bookings/{id}/confirm
Authorization: Bearer {token}
Role: OWNER

Response: 200 OK
```

#### Complete Booking
```
PATCH /api/bookings/{id}/completed
Authorization: Bearer {token}
Role: OWNER

Response: 200 OK
```

#### Cancel Booking
```
PATCH /api/bookings/{id}/cancel
Authorization: Bearer {token}

Response: 200 OK
```

### 7.4 Dashboard API

#### Get Dashboard Statistics
```
GET /api/bookings/dashboard/stats
Authorization: Bearer {token}
Role: OWNER

Response:
{
  "totalBookings": 150,
  "pendingBookings": 10,
  "confirmedBookings": 20,
  "completedBookings": 100,
  "cancelledBookings": 20,
  "totalRevenue": 75000.00,
  "upcomingAppointments": 5
}
```

### 7.5 Treatment Management APIs

#### Get Treatments
```
GET /api/treatments
Authorization: Bearer {token}
Role: OWNER

Response:
[
  {
    "id": 1,
    "name": "Classic Haircut",
    "durationMinutes": 30,
    "price": 500.00,
    "description": "Professional haircut"
  }
]
```

#### Create Treatment
```
POST /api/treatments/create
Authorization: Bearer {token}
Role: OWNER
Content-Type: application/json

Request Body:
{
  "name": "Hair Coloring",
  "durationMinutes": 90,
  "price": 2500.00,
  "description": "Full hair coloring"
}

Response: 201 Created
```

#### Update Treatment
```
PUT /api/treatments/{id}
Authorization: Bearer {token}
Role: OWNER
Content-Type: application/json

Request Body:
{
  "name": "Hair Coloring",
  "durationMinutes": 90,
  "price": 2800.00,
  "description": "Full hair coloring with premium products"
}

Response: 200 OK
```

#### Delete Treatment
```
DELETE /api/treatments/{id}
Authorization: Bearer {token}
Role: OWNER

Response: 200 OK
```

### 7.6 Stylist Management APIs

#### Get Stylists
```
GET /api/stylists
Authorization: Bearer {token}
Role: OWNER

Response:
[
  {
    "id": 1,
    "name": "John Doe",
    "contact": "9876543230",
    "workStartTime": "09:00:00",
    "workEndTime": "19:00:00"
  }
]
```

#### Get Stylists by Tenant (Public)
```
GET /api/stylists/tenant/{tenantId}

Response:
[
  {
    "id": 1,
    "name": "John Doe",
    "contact": "9876543230",
    "workStartTime": "09:00:00",
    "workEndTime": "19:00:00"
  }
]
```

#### Create Stylist
```
POST /api/stylists
Authorization: Bearer {token}
Role: OWNER
Content-Type: application/json

Request Body:
{
  "name": "Jane Smith",
  "contact": "9876543231",
  "email": "jane@email.com",
  "password": "password",
  "workStartTime": "10:00:00",
  "workEndTime": "20:00:00"
}

Response: 201 Created
```

#### Update Stylist
```
PUT /api/stylists/{id}
Authorization: Bearer {token}
Role: OWNER
Content-Type: application/json

Request Body:
{
  "name": "Jane Smith",
  "contact": "9876543231",
  "workStartTime": "10:00:00",
  "workEndTime": "20:00:00"
}

Response: 200 OK
```

#### Delete Stylist
```
DELETE /api/stylists/{id}
Authorization: Bearer {token}
Role: OWNER

Response: 200 OK
```

---

## 8. Features

### 8.1 Multi-Tenant Architecture

- Complete data isolation between salons
- Tenant-aware database queries
- Independent user management per salon
- Scalable design supporting unlimited tenants

### 8.2 Authentication & Authorization

- JWT-based stateless authentication
- BCrypt password hashing
- Role-based access control (OWNER, CUSTOMER, STYLIST)
- Protected API endpoints
- Automatic token expiration handling

### 8.3 Booking System

- Real-time booking creation
- Automatic end-time calculation based on treatment duration
- Booking conflict detection
- Working hours validation
- Past date prevention
- 24-hour pending booking expiration
- Status management (PENDING, CONFIRMED, COMPLETED, CANCELLED)

### 8.4 Owner Dashboard

- Real-time statistics
- Total bookings count
- Status-wise booking breakdown
- Revenue calculation from completed bookings
- Upcoming appointments count
- Recent bookings table

### 8.5 Treatment Management

- CRUD operations for services
- Duration and price configuration
- Description management
- Tenant-scoped operations

### 8.6 Stylist Management

- CRUD operations for staff
- Working hours configuration
- Contact information management
- User account integration
- Tenant-scoped operations

### 8.7 Customer Features

- Browse salons
- View available services
- Book appointments
- View personal booking history
- Cancel bookings (PENDING/CONFIRMED status)
- Cross-salon booking capability

### 8.8 Frontend Features

- Responsive design for all devices
- Modern UI with professional styling
- Role-based navigation
- Protected routes
- Toast notifications
- Loading and error states
- Real-time data updates

---

## 9. Security Implementation

### 9.1 Authentication Flow

1. User submits credentials
2. Server validates credentials
3. Server generates JWT token
4. Client stores token in localStorage
5. Client includes token in Authorization header
6. JwtAuthenticationFilter validates token
7. SecurityContext populated with user details
8. Request proceeds to controller

### 9.2 Authorization

- Method-level security using @PreAuthorize
- Role checks in service layer
- Tenant isolation enforcement
- Custom access denied handling

### 9.3 Data Protection

- Passwords hashed with BCrypt
- JWT tokens with expiration
- Environment variables for sensitive data
- SQL injection prevention via JPA
- XSS prevention via React

### 9.4 Tenant Isolation

- All queries scoped to user's tenant
- Repository methods include tenant parameter
- Service layer validates tenant ownership
- Cross-tenant access prevented at multiple layers

---

## 10. Testing

### 10.1 Backend Testing

- Unit tests for service layer
- Integration tests for controllers
- Mock-based testing with Mockito
- Test coverage for booking logic
- Test coverage for authentication

### 10.2 Frontend Testing

- Component testing
- API integration testing
- Build verification
- Responsive design testing

### 10.3 Manual Testing

- End-to-end booking flow
- Authentication scenarios
- Role-based access verification
- Multi-tenant isolation testing
- Edge case handling

---

## 11. Deployment

### 11.1 Docker Deployment

The application supports Docker containerization:

```yaml
# docker-compose.yml
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: ${DB_PASSWORD}
      MYSQL_DATABASE: saloonmanagement
  
  redis:
    image: redis:7-alpine
  
  app:
    build: .
    ports:
      - "8000:8080"
    depends_on:
      - mysql
      - redis
```

### 11.2 Environment Variables

Required environment variables:

```bash
DB_USERNAME=root
DB_PASSWORD=your_password
JWT_SECRET=your_jwt_secret_key
DB_HOST=mysql
DB_PORT=3306
DB_NAME=saloonmanagement
```

### 11.3 Local Development

**Backend:**
```bash
cd SaloonBackend
./mvnw spring-boot:run
```

**Frontend:**
```bash
cd SaloonFrontend
npm install
npm run dev
```

---

## 12. Future Scope

### 12.1 Planned Enhancements

1. **Payment Integration**
   - Stripe/PayPal integration
   - Invoice generation
   - Refund management

2. **Notification System**
   - Email notifications for bookings
   - SMS reminders
   - Push notifications

3. **Advanced Analytics**
   - Revenue trends
   - Customer retention metrics
   - Staff performance analysis
   - Peak hour identification

4. **Calendar Integration**
   - Google Calendar sync
   - iCal export
   - Recurring appointments

5. **Mobile Applications**
   - React Native mobile apps
   - Offline booking capability
   - Push notifications

6. **Enhanced Caching**
   - Redis implementation for tenant listings
   - Query result caching
   - Session management

7. **API Documentation**
   - OpenAPI/Swagger integration
   - Interactive API explorer
   - Auto-generated documentation

8. **Logging & Monitoring**
   - SLF4J logging implementation
   - Application performance monitoring
   - Error tracking

9. **CI/CD Pipeline**
   - Automated testing
   - Automated deployment
   - Staging environments

10. **Advanced Features**
    - Loyalty programs
    - Gift cards
    - Multi-location support
    - Staff scheduling
    - Inventory management

---

## 13. Conclusion

SalonIQ successfully addresses the challenges faced by the salon industry through a modern, scalable, and user-friendly platform. The multi-tenant architecture enables the system to serve multiple salons independently while maintaining data security and isolation.

Key achievements:

1. **Complete Multi-Tenant System:** Fully functional multi-tenant architecture with complete data isolation
2. **Secure Authentication:** JWT-based authentication with role-based authorization
3. **Intelligent Booking:** Conflict detection, working hours validation, and automatic expiration
4. **Modern Frontend:** Responsive React application with professional UI/UX
5. **Owner Tools:** Comprehensive dashboard and management interfaces
6. **Production Ready:** Docker support, environment configuration, and demo data

The project demonstrates proficiency in full-stack development, database design, security implementation, and modern web technologies. It provides a solid foundation for further enhancement and can be deployed as a commercial SaaS product.

---

## Appendix

### A. Demo Credentials

**Owner Accounts:**
- Email: owner@glamourstudio.com
- Password: password123

**Customer Accounts:**
- Email: customer1@gmail.com
- Password: password123

### B. Project Links

- **Backend:** `SaloonBackend/`
- **Frontend:** `SaloonFrontend/`
- **Documentation:** `README.md`

### C. References

- Spring Boot Documentation
- React Documentation
- JWT Specification
- MySQL Documentation
- Redis Documentation

---

**End of Report**
