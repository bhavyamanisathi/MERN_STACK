const mongoose = require('mongoose');

// 1. Connect to the local MongoDB Server
// 'studentDB' is the name of the database that will be created automatically
mongoose.connect('mongodb://127.0.0.1:27017/studentDB')
    .then(() => console.log("✅ Connected to MongoDB successfully!"))
    .catch(err => console.error("❌ Connection failed:", err));

// 2. Define the Schema (Structure of your data)
const studentSchema = new mongoose.Schema({
    name: String,
    course: String,
    grade: String
});

// 3. Create the Model
const Student = mongoose.model('Student', studentSchema);

async function runDatabaseTask() {
    try {
        // --- CREATE ---
        const newStudent = new Student({ name: "John Doe", course: "BCA", grade: "A" });
        await newStudent.save();
        console.log("Data Saved: Student created.");

        // --- READ ---
        const allStudents = await Student.find();
        console.log("Current Students in DB:", allStudents);

        // --- UPDATE ---
        await Student.updateOne({ name: "John Doe" }, { grade: "A+" });
        console.log("Update Success: Grade changed to A+");

    } catch (error) {
        console.log("Error during CRUD:", error);
    }
}

runDatabaseTask();