import { Template } from ".";

export const javascriptTemplates: Template[] = [
  {
    commandId: "createExample.js.helloWorld",
    title: "Example: JS: HelloWorld",
    language: "javascript",
    body: `function main() {
  console.log("Hello, World!");
}

main();
`,
  },
  {
    commandId: "createExample.js.httpServer",
    title: "Example: JS: HttpServer",
    language: "javascript",
    body: `import http from "node:http";

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello, World!");
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
`,
  },
  {
    commandId: "createExample.js.expressApp",
    title: "Example: JS: ExpressApp",
    language: "javascript",
    body: `import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Hello, World!" });
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
`,
  },
  {
    commandId: "createExample.js.asyncAwait",
    title: "Example: JS: AsyncAwait",
    language: "javascript",
    body: `async function fetchData(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(\`HTTP \${response.status}\`);
  }
  return response.json();
}

async function main() {
  try {
    const data = await fetchData("https://api.example.com/data");
    console.log(data);
  } catch (err) {
    console.error("Error:", err);
  }
}

main();
`,
  },
  {
    commandId: "createExample.js.fileReadWrite",
    title: "Example: JS: FileReadWrite",
    language: "javascript",
    body: `import fs from "node:fs/promises";

async function main() {
  const data = await fs.readFile("input.txt", "utf-8");
  console.log("Read:", data);

  await fs.writeFile("output.txt", data.toUpperCase(), "utf-8");
  console.log("Written to output.txt");
}

main();
`,
  },
  {
    commandId: "createExample.js.cliArgs",
    title: "Example: JS: CliArgs",
    language: "javascript",
    body: `const args = process.argv.slice(2);

if (args.length === 0) {
  console.error("Usage: node script.js <args>");
  process.exit(1);
}

console.log("Arguments:", args);
`,
  },
  {
    commandId: "createExample.js.readline",
    title: "Example: JS: Readline",
    language: "javascript",
    body: `import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const rl = readline.createInterface({ input, output });

const name = await rl.question("What is your name? ");
console.log(\`Hello, \${name}!\`);

rl.close();
`,
  },
  {
    commandId: "createExample.js.eventEmitter",
    title: "Example: JS: EventEmitter",
    language: "javascript",
    body: `import { EventEmitter } from "node:events";

class MyEmitter extends EventEmitter {
  doSomething() {
    this.emit("start", { message: "Starting..." });
    this.emit("end", { message: "Done!" });
  }
}

const myEmitter = new MyEmitter();
myEmitter.on("start", (data) => console.log(data.message));
myEmitter.on("end", (data) => console.log(data.message));

myEmitter.doSomething();
`,
  },
  {
    commandId: "createExample.js.timer",
    title: "Example: JS: Timer",
    language: "javascript",
    body: `let count = 0;
const interval = setInterval(() => {
  count++;
  console.log(\`Tick \${count}\`);
  if (count >= 5) {
    clearInterval(interval);
    console.log("Done!");
  }
}, 1000);`,
  },
  {
    commandId: "createExample.js.jsonProcess",
    title: "Example: JS: JsonProcess",
    language: "javascript",
    body: `import fs from "node:fs/promises";

async function main() {
  const raw = await fs.readFile("data.json", "utf-8");
  const data = JSON.parse(raw);

  data.forEach((item) => {
    console.log(item.name, item.value);
  });

  const output = JSON.stringify(data, null, 2);
  await fs.writeFile("output.json", output, "utf-8");
}

main();
`,
  },
];
