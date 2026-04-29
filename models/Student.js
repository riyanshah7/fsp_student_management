const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const Student = sequelize.define(
  "Student",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    rollNo: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },

    maths: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    science: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },

    english: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
  },
  {
    tableName: "students",
    timestamps: true,
  }
);

module.exports = Student;