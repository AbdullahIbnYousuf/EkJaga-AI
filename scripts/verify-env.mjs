const requiredFrontend = [
  "VITE_APP_ENV",
  "VITE_SUPABASE_URL",
  "VITE_SUPABASE_PUBLISHABLE_KEY"
];

const missing = requiredFrontend.filter((name) => !process.env[name]);

if (missing.length > 0) {
  console.error(`Missing required public environment values: ${missing.join(", ")}`);
  process.exit(1);
}

console.log("Required public environment values are present.");
