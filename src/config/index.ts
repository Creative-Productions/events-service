export const config = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: parseInt(process.env.PORT || "3010", 10),
  database: { url: process.env.DATABASE_URL || "" },
  cors: { origin: (process.env.CORS_ORIGIN || "").split(",") },
  services: {
    viaju: process.env.VIAJU_API_URL || "",
    parametrization:
      process.env.PARAMETRIZATION_SERVICE_URL || "http://localhost:3015",
  },
};
