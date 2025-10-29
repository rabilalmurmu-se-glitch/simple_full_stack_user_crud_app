import "dotenv/config";

const getEnvVal = (key) => process.env[key];
export const config = {
  app: {
    port: getEnvVal("PORT"),
    env: getEnvVal("ENV"),
  },
  db: {
    uri: getEnvVal("MONGO_URI"),
  },
};
