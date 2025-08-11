const isDev = true;
// const isDev = false;

export default !isDev ? "http://localhost:7010" : "https://api.spamadmin.cloud";

export const _WEBSITE_ADDRESS = isDev
  ? "http://localhost:4555"
  : "https://spamadmin.cloud";

export const _APP_NAME = "SPAM FOLDER";
export const googleAPIKey = "AIzaSyCgKObxgKUQL5c2r9397eiTglA1UMCCzZ8";
// export const googleAPIKey = "AIzaSyBoobvW3DjKS-BszqdrBsNi3YQ2B-UMcCQ";

export const server = isDev
  ? {
    port: 4555,
  }
  : {};
