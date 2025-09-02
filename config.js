const APP_ENV = process.env.APP_ENV;
export default APP_ENV === "dev"
  ? "http://localhost:7010"
  : APP_ENV === "staging"
  ? "https://api.spamadmin.cloud" // live backend
  : "https://api.spamadmin.cloud"; // production

export const _WEBSITE_ADDRESS =
  APP_ENV === "dev"
    ? "http://localhost:4555"
    : APP_ENV === "staging"
    ? "http://localhost:4555" // frontend local
    : "https://spamadmin.cloud";

export const _APP_NAME = "SPAM FOLDER";

export const googleAPIKey = "AIzaSyCgKObxgKUQL5c2r9397eiTglA1UMCCzZ8";

// Mapbox configuration
export const mapboxAccessToken =
  "pk.eyJ1IjoibWV0YXZlcnNlZGV2ZWxvcG1lbnQiLCJhIjoiY21mMjVuMGZwMXBxMTJqcTRod2ZubDdpZyJ9.4vNoG-paKEhc2p8ew4FkwQ" ||
  "pk.your_actual_token_here";
export const mapboxStyle = "mapbox://styles/mapbox/streets-v12"; // Default style, can be customized

export const server =
  APP_ENV === "dev"
    ? { port: 4555 }
    : APP_ENV === "staging"
    ? { port: 4555 } // frontend local
    : {};
