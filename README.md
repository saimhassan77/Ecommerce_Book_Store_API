# BookStore API 📚

A simple REST API for managing books using **Node.js**, **Express.js**, and **MongoDB**.
This project was created as part of my internship to practice basic CRUD operations.

## Features

* Add a new book
* Get all books
* Get a specific book by ID
* Update book details
* Delete a book
* MongoDB database integration
* Input validation

---

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* Dotenv

---

## Installation

### Clone Repository

```bash
git clone https://github.com/DevMudasir/BookStore-API.git
```

### Move into Project Folder

```bash
cd BookStore-API
```

### Install Dependencies

```bash
npm install
```

### Create `.env` File

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
```

### Run Server

```bash
npm start
```

Server will run on:

```bash
http://localhost:3000
```

---

# API Endpoints

## Base URL

```bash
http://localhost:3000
```

---

## 1. Welcome Route

### GET /

Returns welcome message.

#### Response

```json
Welcome to Bookstore API
```

---

## 2. Get All Books

### GET /books

#### Response

```json
{
  "data": [],
  "status": 200,
  "message": "All books are shown"
}
```

---

## 3. Get Single Book

### GET /books/:id

#### Example

```bash
GET /books/6854a123456789
```

#### Response

```json
{
  "status": 200,
  "data": {},
  "message": "Book found"
}
```

---

## 4. Add New Book

### POST /books

#### Request Body

```json
{
  "title": "Atomic Habits",
  "author": "James Clear",
  "price": 1200,
  "isbn": "123456789",
  "publishedDate": "2018-10-16"
}
```

#### Response

```json
{
  "message": "Book added successfully",
  "book": {}
}
```

---

## 5. Update Book

### PUT /books/:id

#### Example

```bash
PUT /books/6854a123456789
```

#### Request Body

```json
{
  "price": 1500
}
```

#### Response

```json
{
  "status": 200,
  "message": "Book updated successfully",
  "data": {}
}
```

---

## 6. Delete Book

### DELETE /books/:id

#### Example

```bash
DELETE /books/6854a123456789
```

#### Response

```json
{
  "status": 200,
  "message": "Book deleted successfully"
}
```

---

# Validation Rules

* All fields are required while adding a book
* Price must be greater than zero
* ISBN must be unique

---

# Project Structure

```bash
BookStore-API/
│
├── controllers/
├── db/
├── models/
├── routes/
├── .env
├── app.js
├── package.json
└── README.md
```

---

# Author

**Mudasir Arain**
Frontend & Backend Developer

GitHub: [DevMudasir](https://github.com/DevMudasir?utm_source=chatgpt.com)
