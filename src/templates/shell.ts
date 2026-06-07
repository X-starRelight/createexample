import { Template } from ".";

export const shellTemplates: Template[] = [
  {
    commandId: "createExample.shell.helloWorld",
    title: "Example: Shell: HelloWorld",
    language: "shellscript",
    body: `#!/usr/bin/env bash

echo "Hello, World!"
`,
  },
];
