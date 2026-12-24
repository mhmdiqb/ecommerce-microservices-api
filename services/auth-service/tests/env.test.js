
import { describe, it, expect } from "vitest";
import { validateEnv } from "../config/env.js";

const validEnv = {
  PORT: "3002",
  MONGODB_URI: "mongodb://127.0.0.1:27018/auth_test_db",
  JWT_SECRET: "test-secret-not-for-production-123456789",
  JWT_EXPIRES_IN: "1h",
};

describe("Validasi Environment", () => {
  it("Menerima konfigurasi yang valid", () => {
    const config = validateEnv(validEnv);

    expect(config).toEqual({
      port: 3002,
      mongodbUri: validEnv.MONGODB_URI,
      jwtSecret: validEnv.JWT_SECRET,
      jwtExpiresIn: "1h",
    });
  });

  it.each([
    ["PORT kosong", ""],
    ["PORT bukan angka", "abc"],
    ["PORT bernilai nol", "0"],
    ["PORT negatif", "-1"],
    ["PORT melebihi batas", "65536"],
    ["PORT desimal", "3002.5"],
  ])("Menolak %s", (_, port) => {
    expect(() =>
      validateEnv({ ...validEnv, PORT: port })
    ).toThrow("PORT harus berupa angka");
  });

  it.each([
    ["URI kosong", ""],
    ["URI tidak valid", "invalid-uri"],
    ["Protokol salah", "https://localhost"],
  ])("Menolak %s", (_, uri) => {
    expect(() =>
      validateEnv({ ...validEnv, MONGODB_URI: uri })
    ).toThrow("MONGODB_URI tidak valid");
  });

  it.each([
    ["JWT secret kosong", ""],
    ["JWT secret terlalu pendek", "abc"],
    ["JWT secret hanya spasi", " ".repeat(32)],
  ])("Menolak %s", (_, secret) => {
    expect(() =>
      validateEnv({ ...validEnv, JWT_SECRET: secret })
    ).toThrow("JWT_SECRET minimal 32 karakter");
  });

  it.each(["invalid", "0h", "-1h", "1x", "60"])(
    "Menolak durasi JWT %s",
    (duration) => {
      expect(() =>
        validateEnv({
          ...validEnv,
          JWT_EXPIRES_IN: duration,
        })
      ).toThrow("JWT_EXPIRES_IN tidak valid");
    }
  );

  it.each(["30s", "15m", "2h", "7d"])(
    "Menerima durasi JWT %s",
    (duration) => {
      const config = validateEnv({
        ...validEnv,
        JWT_EXPIRES_IN: duration,
      });

      expect(config.jwtExpiresIn).toBe(duration);
    }
  );

  it("Menggunakan durasi default jika tidak tersedia", () => {
    const config = validateEnv({
      ...validEnv,
      JWT_EXPIRES_IN: undefined,
    });

    expect(config.jwtExpiresIn).toBe("1h");
  });

  it("Mengumpulkan beberapa kesalahan konfigurasi", () => {
    expect(() =>
      validateEnv({})
    ).toThrow(
      /PORT[\s\S]*MONGODB_URI[\s\S]*JWT_SECRET/
    );
  });
});
