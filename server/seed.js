const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Assignment = require('./models/Assignment');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log('--- Starting Database Seed ---');
        
        await Assignment.deleteMany({});

        await Assignment.create({
            title: "The Student Directory",
            description: "Retrieve all records from the 'students' table to see the full directory.",
            difficulty: "Easy",
            tableSchemas: [{
                tableName: "students",
                columns: ["id", "name", "email", "course"],
                sampleData: [
                    { id: 1, name: "Alankrit Sharma", email: "alankrit@example.com", course: "Biotechnology" },
                    { id: 2, name: "Sample User", email: "sample@cipher.com", course: "Computer Science" }
                ]
            }],
            expectedQuery: "SELECT * FROM students;"
        });

        console.log('Seed successful: 1 Assignment added to MongoDB.');
        process.exit(0);
    })
    .catch(err => {
        console.error('Seed failed:', err);
        process.exit(1);
    });