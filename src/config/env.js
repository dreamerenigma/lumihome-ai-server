import dotenv from "dotenv";

dotenv.config();

const requiredEnvVariables = ["PORT", "FIREBASE_SERVICE_ACCOUNT_PATH", "PLANTNET_API_KEY"];
const missingVariables = requiredEnvVariables.filter((variable) => !process.env[variable]);

if (missingVariables.length > 0) {
  throw new Error(`Missing required environment variables: ${missingVariables.join(", ")}`);
}

const port = Number(process.env.PORT || 3000);

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  throw new Error('PORT must be an integer between 1 and 65535');
}

export const env = Object.freeze({
  nodeEnv: process.env.NODE_ENV || 'development',
  port,

  firebase: Object.freeze({
    serviceAccountPath: process.env.FIREBASE_SERVICE_ACCOUNT_PATH,
  }),

  plantNet: Object.freeze({
    apiKey: process.env.PLANTNET_API_KEY.trim(),
  }),
});
