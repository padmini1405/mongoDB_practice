//-------------------------------------
// Task 3 - Mongo DB exercise question 
//-------------------------------------

//1. adding new column published_year to the document with the title

db.books.updateOne(
  { title: "Clean Code" },
  { $set: { published_year: 2008 } }
);
db.books.updateOne(
  { title: "Atomic Habits" },
  { $set: { published_year: 2010 } }
);
db.books.updateOne(
  { title: "The Alchemist" },
  { $set: { published_year: 2011 } }
);
db.books.updateOne(
  { title: "Clean Code" },
  { $set: { published_year: 2011 } }
);
db.books.updateOne(
  { title: "JavaScript Basics" },
  { $set: { published_year: 2009 } }
);
print("updated the published_year column in all the documents")

//2. checking whether the update in reflected in the document

db.books.find({}, { title: 1, author: 1, genre: 1, available: 1,borrowedBy : 1, published_year : 1, _id: 0 }).forEach(printjson);

//3. Find and display the top 3 recently published books from the "books" collection.

print("Top three latest published books are -")
db.books.find({},{ title: 1, published_year: 1, _id: 0 })
.sort({ published_year: -1 })   
.limit(3)                       
.forEach(printjson);

//4. Retrive documents with title "Clean Code"

print("Books with the title Clean Code")
db.books.find(
  { title: "Clean Code" },
  { title: 1, author: 1, published_year: 1,_id: 0 }
).forEach(printjson);