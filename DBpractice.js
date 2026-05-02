//week 12 - mongoDB practice 

//Below is the Task-1 student database creations and practice for CRUD 

//----------------------------------
//1. Database & Collection Setup:
//----------------------------------

// Create a new database (e.g., studentDB)

use("studentDB");

// //Create a collection (e.g., students)

db.createCollection("students");
print("StudentDB database and students collection are ready.\n");

//----------------------
//2. Insert Operations:
//----------------------

// Insert one document into the students collection.

db.students.insertOne(
    {
        name: "K Padmini",
        age: 26,
        course: "MERN stack",
        status: "Inprogress"
    }
)


//Insert multiple documents with fields like name, age, course, status.

db.students.insertMany([
    {
        name: "K Lalitha",
        age: 24,
        course: "Devops",
        status: "Inprogress"
    },
     {
        name: "K Raji",
        age: 28,
        course: "AWS",
        status: "Completed"
    },
     {
        name: "S Naveens",
        age: 25,
        course: "Full-stack development",
        status: "Completed"
    },
    {
        name: "N Priya",
        age: 27,
        course: "MERN stack",
        status: "Completed"
    },
     {
        name: "J Kannan",
        age: 30,
        course: "MERN stack",
        status: "Inprogress"
    },
     {
        name: "Umanath",
        age: 30,
        course: "MERN stack",
        status: "Inprogress"
    }
]);

print("students have been added.\n");

//-----------------
//3.Read Operations:
//-----------------

//Fetch all documents from the collection.

print("--- All the students records ---");
db.students.find({}, { name: 1, age: 1, course: 1, status: 1, _id: 0 }).forEach(printjson);

//Use filters to fetch specific data (e.g., students enrolled in “MERN Stack”).

print("----students enrolled in MERN stack")
db.students.find({course: "MERN stack"}, { name: 1, age: 1, course: 1, status: 1, _id: 0 }).forEach(printjson);

//--------------------
//4.Update Operations:
//--------------------

//Update a single document (e.g., change the status of a student to completed).

print("---updating single document----")
db.students.updateOne(
  {name : "K Padmini"},
  {$set : {status: "Completed"}}
);

// checking the status updated for padmini

db.students.find({name: "K Padmini"}, {name: 1, status: 1, _id: 0}).forEach(printjson);
print("padmini data");

//Update multiple documents at once.

db.students.updateMany(
    {course : "MERN statck"},
    {$set : {status:"Completed"}}
)
print("MERN stack course status changed to Completed ");

//checking the status updated for MERN stack

db.students.find({course : "MERN stack"}, {name: 1, status: 1, _id: 0}).forEach(printjson);
print("MERN stack course status changed to Completed ");

//-----------------------
//5. Delete Operations:
//-----------------------

//Delete one document based on a condition.

print("--- deleting one document ----");
db.students.deleteOne({ name: "K Padmini" });

//Delete all documents in the collection (for practice purpose only).

print("--- deleting Devops students ----");
db.students.deleteMany({ course: "Devops" });

//check the document list, whether deleted or not?

db.students.find({}, { name: 1, age: 1, course: 1, status: 1, _id: 0 }).forEach(printjson);
print("List of remaining students after deletion")

//-------------------
//6 Query Operators:
//-------------------

// Practice using $gt, $lt, $in, $and, $or, $exists in different queries.

//1. $gt (Greater Than)

print("--- students age > 25 ---");

db.students.find({age: {$gt: 25} }, {name : 1, age : 1, _id:0}).forEach(printjson);

//2. $lt (Lesser Than)

print("--- students age < 26 ---");

db.students.find({ age: { $lt: 26 } },{ name: 1, age: 1, _id: 0 }).forEach(printjson);

//3. $in - find students in specific course 

print("--- students in MERN and AWS ---");

db.students.find({ course: { $in: ["MERN stack", "AWS"] } },{ name: 1, course: 1, _id: 0 }).forEach(printjson);

//4. $and - Students in MERN AND age > 25

print("--- MERN students with age > 25 ---");

db.students.find({$and: [
      { course: "MERN stack" },
      { age: { $gt: 25 } }
    ]
  },
  { name: 1, age: 1, course: 1, _id: 0 }
).forEach(printjson);

//5. $or - Students in MERN or devops

print("--- students in MERN or Devops ---");

db.students.find(
  {
    $or: [
      { course: "MERN stack" },
      { course: "Devops" }
    ]
  },
  { name: 1, course: 1, _id: 0 }
).forEach(printjson);

//6. $exists - Find students where status field exists

print("--- students where status exists ---");

db.students.find(
  { status: { $exists: true } },
  { name: 1, status: 1, _id: 0 }
).forEach(printjson);




