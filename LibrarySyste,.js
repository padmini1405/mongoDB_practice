// ----------------------------------------------
// Task - 2 Library Management System (Use Case)
// ----------------------------------------------

//Create a small use case like a Library System and apply insert, update, and search operations.

use("libraryDB");
print("\nLibrary System Started\n");

// //Create a collection (e.g., students)

db.createCollection("books");
print("libraryDB database and books collection is ready.\n");

// -------------------------------------
// 1. INSERT: Add Books
// -------------------------------------

if (db.books.countDocuments() === 0) {
  db.books.insertMany([
    {
      title: "Clean Code",
      author: "Robert C Martin",
      genre: "Technology",
      available: true,
      borrowedBy: null
    },
    {
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self-help",
      available: true,
      borrowedBy: null
    },
    {
      title: "The Alchemist",
      author: "Paulo Coelho",
      genre: "Fiction",
      available: true,
      borrowedBy: null
    },
    {
      title: "JavaScript Basics",
      author: "Unknown",
      genre: "Technology",
      available: true,
      borrowedBy: null
    }
  ]);
  print("Books inserted\n");
} else {
  print("Books already exist, skipping insert\n");
}

//---------------------
// 2. Read Operation
//----------------------

print("--- All books records ---");
db.books.find({}, { title: 1, author: 1, genre: 1, available: 1,borrowedBy : 1, _id: 0 }).forEach(printjson);


// -------------------------------------
// 3. SEARCH: Find Available Books
// -------------------------------------

print("\n--- Available Books ---");

db.books.find(
  { available: true },
  { title: 1, author: 1, _id: 0 }
).forEach(printjson);

