const fs = require("fs");
const path = require("path");

// Set working directory
process.chdir(
  "c:\\Users\\RAGHAD\\projects\\university\\automation\\automation",
);

const APP_PATH = path.join(process.cwd(), "src", "app");

// Create directories
const dirs = [
  "workflows",
  "api/workflows",
  "api/workflows/save",
  "api/workflows/[id]",
  "api/workflows/[id]/execute",
];

console.log("Creating directories...");
dirs.forEach((d) => {
  const fullPath = path.join(APP_PATH, d);
  if (!fs.existsSync(fullPath)) {
    fs.mkdirSync(fullPath, { recursive: true });
    console.log("✓", d);
  }
});

// Read sample files and create proper files
console.log("\nCreating files...");

// 1. Create workflows/page.tsx from workflows.tsx
const workflowsContent = fs.readFileSync(
  path.join(APP_PATH, "workflows.tsx"),
  "utf8",
);
fs.writeFileSync(
  path.join(APP_PATH, "workflows", "page.tsx"),
  workflowsContent,
  "utf8",
);
console.log("✓ workflows/page.tsx");

// 2-5. Create API routes
const files = [
  { from: "api-workflows-route.ts.sample", to: "api/workflows/route.ts" },
  {
    from: "api-workflows-save-route.ts.sample",
    to: "api/workflows/save/route.ts",
  },
  {
    from: "api-workflows-id-route.ts.sample",
    to: "api/workflows/[id]/route.ts",
  },
  {
    from: "api-workflows-execute-route.ts.sample",
    to: "api/workflows/[id]/execute/route.ts",
  },
];

files.forEach((f) => {
  const content = fs.readFileSync(path.join(APP_PATH, f.from), "utf8");
  fs.writeFileSync(path.join(APP_PATH, f.to), content, "utf8");
  console.log("✓", f.to);
});

console.log("\n✅ All files and directories created successfully!");
