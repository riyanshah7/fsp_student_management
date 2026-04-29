// ...existing code...
const Student = require("../models/Student");

exports.getStudents = async (req, res) => {
  const data = await Student.findAll();
  res.json(data);
};

exports.addStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// ...existing code...

exports.deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);
    if (!student) return res.status(404).json({ message: "Student not found" });
    await student.destroy();
    res.json({ success: true, message: "Student deleted" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};