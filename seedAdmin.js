const bcrypt = require("bcryptjs");
const { Admin } = require("./models");

const seedAdmin = async () => {
  try {
    const existingAdmin = await Admin.findOne({
      where: { email: "admin@gmail.com" },
    });

    if (existingAdmin) {
      console.log("Admin already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    await Admin.create({
      email: "admin@gmail.com",
      password: hashedPassword,
    });

    console.log("Default Admin Created");
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = seedAdmin;