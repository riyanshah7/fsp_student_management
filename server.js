const express = require("express");
const cors = require("cors");
require("dotenv").config();
const seedAdmin = require("./seedAdmin");
const app = express();

app.use(cors());
app.use(express.json());

const { sequelize, connectDB } = require("./config/db");
require("./models");

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/students", require("./routes/studentRoutes"));
app.use("/api/results", require("./routes/resultRoutes"));

const startServer = async () => {
  try {
    await connectDB();
    await sequelize.sync({ alter: true });

    await seedAdmin();

    console.log("All Tables Synced");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.log(error);
  }
};

startServer();