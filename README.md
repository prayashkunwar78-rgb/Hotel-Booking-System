# Hotel Booking System Backend

## Project Overview

This is the backend of the Hotel Booking System built using the MERN Stack.

## Tech Stack

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- bcrypt
- dotenv

## Features

- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Role-Based Authorization
- MongoDB Database
- Global Error Handling
- Reusable Response Helper

## Project Structure

```
src/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── utils/
├── app.js
└── server.js
```

## Installation

```bash
npm install
```

## Run Project

```bash
npm run dev
```

Server runs on:

```
http://localhost:5000
```

## Environment Variables

Create a `.env` file.

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

## API Endpoints

### Authentication

POST /api/auth/register

POST /api/auth/login

GET /api/auth/me

