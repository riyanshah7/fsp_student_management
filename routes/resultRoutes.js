const express = require("express");
const router = express.Router();

const {
  addResult,
  getResults,
} = require("../controllers/resultController");

const auth = require("../middleware/authMiddleware");

router.post("/", auth, addResult);
router.get("/", auth, getResults);

module.exports = router;