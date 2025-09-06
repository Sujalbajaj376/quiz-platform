/**
 * Build script to copy frontend build to backend public folder
 */

const fs = require('fs');
const path = require('path');

// Create public directory if it doesn't exist
const publicDir = path.join(__dirname, 'src', 'public');
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir, { recursive: true });
  console.log('Created public directory');
}

// Copy frontend build to public directory
const frontendBuildDir = path.join(__dirname, '..', 'frontend', 'build');
if (fs.existsSync(frontendBuildDir)) {
  // Function to copy directory recursively
  const copyDir = (src, dest) => {
    // Create destination directory if it doesn't exist
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }

    // Read source directory
    const entries = fs.readdirSync(src, { withFileTypes: true });

    // Copy each entry
    for (const entry of entries) {
      const srcPath = path.join(src, entry.name);
      const destPath = path.join(dest, entry.name);

      if (entry.isDirectory()) {
        // Recursively copy subdirectory
        copyDir(srcPath, destPath);
      } else {
        // Copy file
        fs.copyFileSync(srcPath, destPath);
      }
    }
  };

  // Copy frontend build to public directory
  copyDir(frontendBuildDir, publicDir);
  console.log('Copied frontend build to public directory');
} else {
  console.error('Frontend build directory not found');
  process.exit(1);
}

console.log('Build completed successfully');