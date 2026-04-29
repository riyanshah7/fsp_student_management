const Student = require("./Student");
const Result = require("./Result");
const Admin = require("./admin");

/* Relations */

Student.hasMany(Result, {
  foreignKey: "studentId",
  onDelete: "CASCADE",
});

Result.belongsTo(Student, {
  foreignKey: "studentId",
});

module.exports = {
  Student,
  Result,
  Admin,
};