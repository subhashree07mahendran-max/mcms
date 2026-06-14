# MLA Constituency Management System API Documentation

## Base URL

http://localhost:5000/api

---

# Authentication

## Login

POST /auth/login

Request

{
    "email":"user@gmail.com",
    "password":"123456"
}

Response

{
    "success":true,
    "token":"jwt_token",
    "role":"Citizen"
}

---

## Register

POST /auth/register

Request

{
    "name":"Murali",
    "email":"murali@gmail.com",
    "mobile":"9876543210",
    "password":"123456"
}

Response

{
    "message":"Registration Successful"
}

---

## Verify OTP

POST /auth/verify-otp

Request

{
    "email":"murali@gmail.com",
    "otp":"123456"
}

Response

{
    "message":"OTP Verified"
}

---

# Complaints

## Get All Complaints

GET /complaints

---

## Get Complaint By ID

GET /complaints/:id

---

## Create Complaint

POST /complaints

Request

{
    "title":"Water Leakage",
    "description":"Pipe damaged",
    "location":"Ward 5"
}

---

## Update Complaint

PUT /complaints/:id

---

## Delete Complaint

DELETE /complaints/:id

---

# Projects

GET /projects

POST /projects

PUT /projects/:id

DELETE /projects/:id

---

# Funds

GET /funds

POST /funds/allocate

GET /funds/utilization

---

# Officers

GET /officers

GET /officers/:id

GET /officers/performance

---

# Reports

GET /reports/complaints

GET /reports/projects

GET /reports/funds

GET /reports/analytics

---

# Notifications

GET /notifications

PUT /notifications/:id/read

DELETE /notifications/:id

---

# GIS

GET /gis/map

Returns complaint and project coordinates.

