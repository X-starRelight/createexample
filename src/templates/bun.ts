import { Template } from ".";

export const bunTemplates: Template[] = [
  {
    commandId: "createExample.bun.fileIO",
    title: "Example: Bun: FileIO",
    language: "javascript",
    body: `const input = Bun.file("input.txt");
const text = await input.text();
console.log("Read:", text);

await Bun.write("output.txt", text.toUpperCase());
console.log("Written to output.txt");
`,
  },
  {
    commandId: "createExample.bun.sqlite",
    title: "Example: Bun: SQLite",
    language: "javascript",
    body: `import { Database } from "bun:sqlite";

const db = new Database("example.db");
db.run(\`
  CREATE TABLE IF NOT EXISTS items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
  )
\`);

db.run("INSERT INTO items (name) VALUES (?)", ["Hello"]);
const rows = db.query("SELECT * FROM items").all();
console.log(rows);
`,
  },
];
