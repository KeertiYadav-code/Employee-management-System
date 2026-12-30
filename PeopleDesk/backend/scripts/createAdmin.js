


const dotenv = require("dotenv");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

dotenv.config();

const createAdmin = async () => {
  try {
    const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

    if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error("MONGO_URI, ADMIN_EMAIL and ADMIN_PASSWORD are required.");
    }

    if (ADMIN_PASSWORD.length < 16) {
      throw new Error("ADMIN_PASSWORD must be at least 16 characters long.");
    }

    await mongoose.connect(MONGO_URI);

    const email = ADMIN_EMAIL.trim().toLowerCase();

    const existingUser = await User.findOne({ email });

    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    if (existingUser) {
      if (existingUser.role !== "admin") {
        throw new Error("This email already belongs to a non-admin account.");
      }

      const passwordMatches = await bcrypt.compare(
        ADMIN_PASSWORD,
        existingUser.password
      );

      if (!passwordMatches) {
        existingUser.password = hashedPassword;
        await existingUser.save();
        console.log("Existing admin password updated successfully.");
      } else {
        console.log("Admin account already exists with the configured password.");
      }
    } else {
      await User.create({
        name: "PeopleDesk Admin",
        email,
        password: hashedPassword,
        role: "admin",
      });

      console.log("Admin account created successfully.");
    }
  } catch (error) {
    console.error("Admin setup failed:", error.message);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
};

createAdmin();
