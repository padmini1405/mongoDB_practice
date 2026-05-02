## MongoDB Practice – CRUD & Library Management System

## Overview

This repository contains my hands-on practice with **MongoDB**, covering core database operations and a real-world use case.

I have implemented:

* CRUD operations (Create, Read, Update, Delete)
* Query operators
* A simple **Library Management System**

---

## Tech Stack

* MongoDB
* Mongosh (MongoDB Shell)
* JavaScript

---

## Project Structure

mongo-practice/
├── studentDB.js        # CRUD operations on students collection
├── librarySystem.js    # Library Management System use case
├── MongoDB_Practice_exercise.js    # extra practice for Library Management System
├── README.md

---

## How to Run

1. Install MongoDB and start the service
2. Open terminal
3. Run any script:

mongosh studentDB.js
mongosh librarySystem.js
mongosh MongoDB_Practice_exercise.js


## Features Implemented

### 1. Database & Collection Setup

* Created databases: `studentDB`, `libraryDB`
* Created collections: `students`, `books`

### 2. Insert Operations

* Insert single document (`insertOne`)
* Insert multiple documents (`insertMany`)

### 3. Read Operations

* Fetch all documents
* Filter data (e.g., MERN stack students)
* Projection (select specific fields)

### 4. Update Operations

* Update single document (`updateOne`)
* Update multiple documents (`updateMany`)
* Add new fields using `$set`

### 5. Delete Operations

* Delete one document (`deleteOne`)
* Delete multiple documents (`deleteMany`)
* Delete all documents (for practice)

### 6. Query Operators Practiced

* `$gt` – greater than
* `$lt` – less than
* `$in` – match multiple values
* `$and` – multiple conditions
* `$or` – alternative conditions
* `$exists` – field existence check

---

## Library Management System (Use Case)

Implemented a basic system where:

*  Books can be added to the catalog
*  Books can be searched
*  Books can be borrowed
*  Books can be returned
*  Books can be removed

### Example Operations:

* Insert books into `books` collection
* Find available books
* Borrow a book → update availability
* Return a book → reset availability
* Delete outdated books

---

## Key Learnings

* MongoDB works with **JSON-like documents**
* `find()` returns a cursor, not direct data
* `$set` is used to update fields safely
* Query filters must match exact field values
* Scripts run fully every time in `mongosh`

---

## Conclusion

This project helped me understand how MongoDB works in real-world scenarios and how to apply CRUD operations effectively.

---

## Author

K Padmini

---
