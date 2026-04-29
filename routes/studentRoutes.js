const express = require("express");
const router = express.Router();

const {
  addStudent,
  getStudents,
  deleteStudent,
} = require("../controllers/studentController");

const auth = require("../middleware/authMiddleware");

router.post("/", auth, addStudent);
router.get("/", auth, getStudents);
router.delete("/:id", auth, deleteStudent);

module.exports = router;