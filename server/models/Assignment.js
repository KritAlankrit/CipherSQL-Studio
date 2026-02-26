const mongoose = require('mongoose');

const assignmentSchema = new mongoose.Schema({
    title: { 
        type: String, 
        required: true 
    },
    description: { 
        type: String, 
        required: true 
    },
    difficulty: { 
        type: String, 
        enum: ['Easy', 'Medium', 'Hard'], 
        default: 'Easy' 
    },
    tableSchemas: [{
        tableName: String,
        columns: [String],
        sampleData: [Object]
    }],
    expectedQuery: { 
        type: String, 
        required: true 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
});

module.exports = mongoose.model('Assignment', assignmentSchema);