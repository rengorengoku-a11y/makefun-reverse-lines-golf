import fs from "node:fs";

const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
let answer = text.replace(/[^\n]+/g, (line) => [...line].reverse().join(""));
if (text && !text.endsWith("\n")) answer += "\n";
fs.writeFileSync("/output/" + name.replace(".in", ".out"), answer);
