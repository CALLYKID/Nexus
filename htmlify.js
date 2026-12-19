
const fs = require("fs");
const path = require("path");
const Packager = require("@turbowarp/packager");

const inputDir = "public/games/scratch";
const outputDir = "public/games/scratch-html";

async function main() {
  fs.mkdirSync(outputDir, { recursive: true });

  const files = fs.readdirSync(inputDir)
    .filter(file => file.endsWith(".sb3"));

  for (const file of files) {
    console.log(`\nPackaging: ${file}`);

    try {
      const projectData = fs.readFileSync(
        path.join(inputDir, file)
      );

      const loadedProject = await Packager.loadProject(
        projectData,
        (type, a, b) => console.log(type, a, b)
      );

      const packager = new Packager.Packager();
      packager.project = loadedProject;

      const result = await packager.package();

      const outputName = file.replace(/\.sb3$/i, ".html");

      fs.writeFileSync(
        path.join(outputDir, outputName),
        result.data
      );

      console.log(`Finished: ${outputName}`);
    } catch (error) {
      console.error(`Failed: ${file}`, error);
    }
  }

  console.log("\nPackaging complete!");
}

main();

