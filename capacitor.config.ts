import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.mahi.bloodflow",
  appName: "Bloodflow",
  webDir: "public",
  server: {
    url: "https://bloodflow-kappa.vercel.app",
    cleartext: false,
  },
};

export default config;
