# Library Management System

## Project Description

This project is a backend Library Management System built using Node.js and Express.js. It provides authentication with JWT, book management, author management, and book borrowing functionality.

## Features

* User registration and login
* JWT authentication
* Manage books
* Manage authors
* Borrow books
* Error handling middleware
* MongoDB database integration

## Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs

## Installation

1. Clone the repository.
2. Run `npm install`.
3. Configure the `.env` file.
4. Run `npm start`.

## API Endpoints

### Authentication

* POST /auth/register
* POST /auth/login

### Books

* GET /books
* POST /books

### Authors

* GET /authors
* POST /authors

### Borrow

* GET /borrow
* POST /borrow

