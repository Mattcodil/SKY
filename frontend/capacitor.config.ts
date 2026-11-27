import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "ir.mattcodil.sky",
  appName: "Sky",
  webDir: "dist",
  server: {
    // The web app is served from https://localhost inside the APK.
    // Add this origin to CORS_ORIGINS on the backend.
    androidScheme: "https",
  },
};

export default config;
