import { pythonTemplates } from "./python";
import { javascriptTemplates } from "./javascript";
import { bunTemplates } from "./bun";
import { denoTemplates } from "./deno";
import { webTemplates } from "./web";
import { typescriptTemplates } from "./typescript";
import { cTemplates } from "./c";
import { cppTemplates } from "./cpp";
import { csharpTemplates } from "./csharp";
import { goTemplates } from "./go";
import { rustTemplates } from "./rust";
import { javaTemplates } from "./java";
import { rubyTemplates } from "./ruby";
import { kotlinTemplates } from "./kotlin";
import { swiftTemplates } from "./swift";
import { rTemplates } from "./r";
import { shellTemplates } from "./shell";
import { luaTemplates } from "./lua";
import { zigTemplates } from "./zig";
import { dockerfileTemplates } from "./dockerfile";

export interface Template {
  commandId: string;
  title: string;
  language: string;
  body: string;
}

export const templates: Template[] = [
  ...pythonTemplates,
  ...javascriptTemplates,
  ...bunTemplates,
  ...denoTemplates,
  ...webTemplates,
  ...typescriptTemplates,
  ...cTemplates,
  ...cppTemplates,
  ...csharpTemplates,
  ...goTemplates,
  ...rustTemplates,
  ...javaTemplates,
  ...rubyTemplates,
  ...kotlinTemplates,
  ...swiftTemplates,
  ...rTemplates,
  ...shellTemplates,
  ...luaTemplates,
  ...zigTemplates,
  ...dockerfileTemplates,
];
