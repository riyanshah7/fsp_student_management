const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Result = sequelize.define(
  "Result",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    subjectName: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    marksObtained: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },

    totalMarks: {
      type: DataTypes.INTEGER,
      defaultValue: 100,
    },

    grade: {
      type: DataTypes.STRING,
    },

    studentId: {
      type: DataTypes.INTEGER,
    },
  },
  {
    tableName: "results",
    timestamps: true,
  }
);

module.exports = Result;