import { Project } from "ts-morph";
import fs from "fs";

const project = new Project();
project.addSourceFilesAtPaths("ts_sample_repo/**/*.ts");

if (!fs.existsSync("parsed_repo")) {
  fs.mkdirSync("parsed_repo");
}

for (const file of project.getSourceFile()) {
  const functions = file.getFunctions().map((func) => ({
    name: func.getName(),
    code: func.getText(),
  }));

  fs.writeFileSync(
    `parsed_repo/${file.getBaseName()}.json`,
    JSON.stringify({ file: file.getFilePath(), functions }, null, 2)
  );
}
