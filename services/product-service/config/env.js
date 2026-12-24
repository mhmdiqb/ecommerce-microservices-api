
export const validateEnv = (env = process.env) => {
  const errors = [];
  const port = Number(env.PORT);

  if (
    !env.PORT ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    errors.push("PORT harus berupa angka antara 1 dan 65535");
  }

  if (
    !env.MONGODB_URI ||
    !/^mongodb(?:\+srv)?:\/\/\S+$/.test(env.MONGODB_URI)
  ) {
    errors.push("MONGODB_URI tidak valid");
  }

  if (errors.length > 0) {
    throw new Error(
      `Konfigurasi environment tidak valid:\n- ${errors.join("\n- ")}`
    );
  }

  return {
    port,
    mongodbUri: env.MONGODB_URI,
  };
};
