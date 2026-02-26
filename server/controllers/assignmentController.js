const Assignment = require('../models/Assignment');

exports.getAllAssignments = async (req, res) => {
    try {
        const assignments = await Assignment.find({}, 'title difficulty description');
        res.status(200).json(assignments);
    } catch (error) {
        res.status(500).json({ message: "Error fetching assignments", error: error.message });
    }
};

exports.getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findById(req.params.id);
        if (!assignment) return res.status(404).json({ message: "Assignment not found" });
        res.status(200).json(assignment);
    } catch (error) {
        res.status(500).json({ message: "Error fetching assignment details", error: error.message });
    }
};