const isDev = true;
// const isDev = false;
1
export default isDev ? "http://localhost:7010" : "https://api.spamadmin.cloud";

export const _WEBSITE_ADDRESS = isDev
  ? "http://localhost:4555"
  : "https://spamadmin.cloud";

export const _APP_NAME = "SPAM FOLDER";
export const googleAPIKey = "AIzaSyBoobvW3DjKS-BszqdrBsNi3YQ2B-UMcCQ";

export const server = isDev
  ? {
      port: 4555,
    }
  : {};
