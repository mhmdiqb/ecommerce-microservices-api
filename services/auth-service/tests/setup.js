
import mongoose from "mongoose";
import { beforeAll, beforeEach, afterAll } from "vitest";
import User from "../models/user.js";

const TEST_DB_URI = "mongodb://127.0.0.1:27018/auth_test_db";

process.env.JWT_SECRET = "local-testing-secret-not-for-production";
process.env.JWT_EXPIRES_IN = "1h";

beforeAll(async () => {
  await mongoose.connect(TEST_DB_URI);
  await User.init();
}, 15000);

beforeEach(async () => {
  if (mongoose.connection.name !== "auth_test_db") {
    throw new Error("Database pengujian tidak valid");
  }

  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
});
