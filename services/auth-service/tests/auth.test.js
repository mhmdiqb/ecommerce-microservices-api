import { describe, it, expect } from "vitest";
import request from "supertest";
import jwt from "jsonwebtoken";
import app from "../app.js";
import User from "../models/user.js";
import "./setup.js";

const validUser = {
  name: "Testing User",
  email: "testing@example.com",
  password: "Password123",
};


async function createAuthenticatedUser(role = "CUSTOMER") {
  const registerResponse = await request(app)
    .post("/api/auth/register")
    .send(validUser);

  expect(registerResponse.status).toBe(201);

  if (role === "ADMIN") {
    await User.findByIdAndUpdate(
      registerResponse.body.user.id,
      { role: "ADMIN" }
    );
  }

  const loginResponse = await request(app)
    .post("/api/auth/login")
    .send({
      email: validUser.email,
      password: validUser.password,
    });

  expect(loginResponse.status).toBe(200);

  return {
    user: loginResponse.body.user,
    token: loginResponse.body.token,
  };
}

describe("Auth Service", () => {
  it("Health check berhasil", async () => {
    const response = await request(app).get("/health");

    expect(response.status).toBe(200);
    expect(response.body.service).toBe("auth-service");
    expect(response.body.database).toBe("connected");
  });
});

describe("POST /api/auth/register", () => {
  it("Berhasil mendaftarkan pengguna baru", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send(validUser);

    expect(response.status).toBe(201);
    expect(response.body.user.email).toBe(validUser.email);
    expect(response.body.user.role).toBe("CUSTOMER");
    expect(response.body.user).not.toHaveProperty("password");
  });

  it.each([
    ["nama kosong", { name: "" }],
    ["nama melebihi 100 karakter", { name: "a".repeat(101) }],
    ["email kosong", { email: "" }],
    ["format email salah", { email: "bukan-email" }],
    ["email melebihi 254 karakter", {
      email: "a".repeat(255) + "@example.com",
    }],
    ["password terlalu pendek", { password: "1234567" }],
    ["password melebihi 72 byte", { password: "a".repeat(73) }],
    ["tipe data nama salah", { name: 123 }],
    ["tipe data email salah", { email: true }],
    ["tipe data password salah", { password: null }],
  ])("Menolak %s", async (_, invalidData) => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        ...validUser,
        ...invalidData,
      });

    expect(response.status).toBe(400);
    expect(await User.countDocuments()).toBe(0);
  });

  it("Menolak email yang sudah terdaftar", async () => {
    const firstResponse = await request(app)
      .post("/api/auth/register")
      .send(validUser);

    expect(firstResponse.status).toBe(201);

    const response = await request(app)
      .post("/api/auth/register")
      .send(validUser);

    expect(response.status).toBe(409);
    expect(await User.countDocuments()).toBe(1);
  });

  it("Menyimpan password dalam bentuk hash", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send(validUser);

    expect(response.status).toBe(201);

    const user = await User.findOne({
      email: validUser.email,
    }).select("+password");

    expect(user).not.toBeNull();
    expect(user.password).not.toBe(validUser.password);
  });

  it("Mencegah registrasi sebagai ADMIN", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        ...validUser,
        role: "ADMIN",
      });

    expect(response.status).toBe(201);
    expect(response.body.user.role).toBe("CUSTOMER");
  });
});


describe("POST /api/auth/login", () => {
  it("Berhasil login dengan kredensial yang benar", async () => {
    const registerResponse = await request(app)
      .post("/api/auth/register")
      .send(validUser);

    expect(registerResponse.status).toBe(201);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: validUser.email,
        password: validUser.password,
      });

    expect(response.status).toBe(200);
    expect(response.body.token).toEqual(expect.any(String));
    expect(response.body.token.length).toBeGreaterThan(0);
    expect(response.body.user.email).toBe(validUser.email);
    expect(response.body.user.role).toBe("CUSTOMER");
    expect(response.body.user).not.toHaveProperty("password");
  });

  it("Menolak login dengan password yang salah", async () => {
    const registerResponse = await request(app)
      .post("/api/auth/register")
      .send(validUser);

    expect(registerResponse.status).toBe(201);

    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: validUser.email,
        password: "WrongPassword123",
      });

    expect(response.status).toBe(401);
    expect(response.body).not.toHaveProperty("token");
  });

  it("Menolak email yang tidak terdaftar", async () => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "unknown@example.com",
        password: "Password123",
      });

    expect(response.status).toBe(401);
    expect(response.body).not.toHaveProperty("token");
  });

  it.each([
    ["email kosong", { email: "" }],
    ["format email salah", { email: "bukan-email" }],
    ["email terlalu panjang", {
      email: "a".repeat(255) + "@example.com",
    }],
    ["password kosong", { password: "" }],
    ["password melebihi 72 byte", {
      password: "a".repeat(73),
    }],
    ["tipe data email salah", { email: 123 }],
    ["tipe data password salah", { password: null }],
  ])("Menolak %s", async (_, invalidData) => {
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: validUser.email,
        password: validUser.password,
        ...invalidData,
      });

    expect(response.status).toBe(400);
    expect(response.body).not.toHaveProperty("token");
  });
});


describe("GET /api/auth/me", () => {
  it("Berhasil mengambil profil dengan token valid", async () => {
    const { user, token } = await createAuthenticatedUser();

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.user.id).toBe(user.id);
    expect(response.body.user.email).toBe(user.email);
    expect(response.body.user.role).toBe("CUSTOMER");
    expect(response.body.user).not.toHaveProperty("password");
  });

  it("Menolak request tanpa token", async () => {
    const response = await request(app)
      .get("/api/auth/me");

    expect(response.status).toBe(401);
  });

  it("Menolak token tidak valid", async () => {
    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
  });

  it("Menolak format Authorization yang salah", async () => {
    const { token } = await createAuthenticatedUser();

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Basic ${token}`);

    expect(response.status).toBe(401);
  });

  it("Menolak token yang sudah kedaluwarsa", async () => {
    const { user } = await createAuthenticatedUser();

    const expiredToken = jwt.sign(
      { role: user.role },
      process.env.JWT_SECRET,
      {
        subject: user.id,
        expiresIn: -60,
        algorithm: "HS256",
      }
    );

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${expiredToken}`);

    expect(response.status).toBe(401);
  });

  it("Menolak token dengan tanda tangan yang salah", async () => {
    const { user } = await createAuthenticatedUser();

    const invalidToken = jwt.sign(
      { role: user.role },
      "incorrect-testing-secret",
      {
        subject: user.id,
        expiresIn: "1h",
        algorithm: "HS256",
      }
    );

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${invalidToken}`);

    expect(response.status).toBe(401);
  });

  it("Menolak profil pengguna yang sudah dihapus", async () => {
    const { user, token } = await createAuthenticatedUser();

    expect(User.db.name).toBe("auth_test_db");

    await User.findByIdAndDelete(user.id);

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(404);
  });
});


describe("GET /api/auth/admin", () => {
  it("Menolak akses admin tanpa token", async () => {
    const response = await request(app)
      .get("/api/auth/admin");

    expect(response.status).toBe(401);
  });

  it("Menolak akses admin dengan token tidak valid", async () => {
    const response = await request(app)
      .get("/api/auth/admin")
      .set("Authorization", "Bearer invalid-token");

    expect(response.status).toBe(401);
  });

  it("Menolak akses admin untuk role CUSTOMER", async () => {
    const { token } = await createAuthenticatedUser();

    const response = await request(app)
      .get("/api/auth/admin")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(403);
  });

  it("Mengizinkan akses admin untuk role ADMIN", async () => {
    const { user, token } = await createAuthenticatedUser("ADMIN");

    const response = await request(app)
      .get("/api/auth/admin")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(200);
    expect(response.body.user.id).toBe(user.id);
    expect(response.body.user.role).toBe("ADMIN");
  });
});


describe("Validasi JWT Payload", () => {
  const validId = "507f1f77bcf86cd799439011";

  it.each([
    ["ObjectId tidak valid", {
      sub: "abc123",
      role: "CUSTOMER",
    }],
    ["subject tidak tersedia", {
      role: "CUSTOMER",
    }],
    ["subject kosong", {
      sub: "",
      role: "CUSTOMER",
    }],
    ["role tidak dikenal", {
      sub: validId,
      role: "UNKNOWN",
    }],
    ["role tidak tersedia", {
      sub: validId,
    }],
    ["role kosong", {
      sub: validId,
      role: "",
    }],
    ["tipe data role salah", {
      sub: validId,
      role: 123,
    }],
  ])("Menolak JWT dengan %s", async (_, payload) => {
    const token = jwt.sign(
      payload,
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
        algorithm: "HS256",
      }
    );

    const response = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);

    expect(response.status).toBe(401);
    expect(response.body.message).toBe("Token tidak valid");
  });
});


describe("Error Handling", () => {
  it("Menolak format JSON yang tidak valid", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .set("Content-Type", "application/json")
      .send('{"name": "Testing",}');

    expect(response.status).toBe(400);
    expect(response.body.message).toBe(
      "Format JSON tidak valid"
    );
  });

  it("Menolak ukuran request terlalu besar", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "a".repeat(110 * 1024),
        email: "testing@example.com",
        password: "Password123",
      });

    expect(response.status).toBe(413);
    expect(response.body.message).toBe(
      "Ukuran request terlalu besar"
    );
  });

  it("Menolak endpoint yang tidak ditemukan", async () => {
    const response = await request(app)
      .get("/api/unknown");

    expect(response.status).toBe(404);
    expect(response.body.message).toBe(
      "Endpoint tidak ditemukan"
    );
  });
});
