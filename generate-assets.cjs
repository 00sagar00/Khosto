const fs = require("fs");
const path = require("path");

const assetsPath = path.join(__dirname, "src", "assets");

const files = fs.readdirSync(assetsPath);

console.log("Assets folder:", assetsPath);
console.log("Files found:", files);

let imports = "";
let exportObject = "export const assets = {\n";

files.forEach((file) => {
  if (file === "assets.js") return;

  const name = path.parse(file).name.replace(/[-\s]/g, "_");

  imports += `import ${name} from "./${file}";\n`;
  exportObject += `  ${name},\n`;
});

exportObject += "};";

const content = imports + "\n" + exportObject;

// console.log("Writing to:", path.join(assetsPath, "assets.js"));
// console.log(content);

fs.writeFileSync(path.join(assetsPath, "assets.js"), content);

console.log("✅ assets.js generated successfully!");
