const fs = require("fs");
const path = require("path");

function tree(dir, prefix = "") {
  let files;

  try {
    files = fs.readdirSync(dir);
  } catch (e) {
    console.error("Cannot read directory:", dir);
    return;
  }

  files.forEach((file, index) => {
    const fullPath = path.join(dir, file);
    const isLast = index === files.length - 1;
    const connector = isLast ? "└── " : "├── ";

    console.log(prefix + connector + file);

    let stats;
    try {
      stats = fs.statSync(fullPath);
    } catch (e) {
      console.error("Cannot stat file:", fullPath);
      return;
    }

    if (stats.isDirectory()) {
      const nextPrefix = prefix + (isLast ? "    " : "│   ");
      tree(fullPath, nextPrefix);
    }
  });
}

// START from current folder (.)
// You can also replace "." with absolute path if you want:
tree(".");
