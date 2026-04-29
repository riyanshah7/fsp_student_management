const { Result, Student } = require("../models");

const getGrade = (marks) => {
  if (marks >= 90) return "A+";
  if (marks >= 80) return "A";
  if (marks >= 70) return "B";
  if (marks >= 60) return "C";
  return "Fail";
};

exports.addResult = async (req, res) => {
  try {
    const { marksObtained } = req.body;

    const result = await Result.create({
      ...req.body,
      grade: getGrade(marksObtained),
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getResults = async (req, res) => {
  try {
    const results = await Result.findAll({
      include: Student,
    });

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};