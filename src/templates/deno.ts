import { Template } from ".";

export const denoTemplates: Template[] = [
  {
    commandId: "createExample.deno.fileIO",
    title: "Example: Deno: FileIO",
    language: "typescript",
    body: `const text = await Deno.readTextFile("input.txt");
console.log("Read:", text);

await Deno.writeTextFile("output.txt", text.toUpperCase());
console.log("Written to output.txt");
`,
  },
  {
    commandId: "createExample.deno.kv",
    title: "Example: Deno: KV",
    language: "typescript",
    body: `const kv = await Deno.openKv();

await kv.set(["users", "1"], { name: "Alice", age: 30 });
const result = await kv.get(["users", "1"]);
console.log(result.value);

kv.close();
`,
  },
];
