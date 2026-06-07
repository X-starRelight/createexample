import { Template } from ".";

export const cTemplates: Template[] = [
  {
    commandId: "createExample.c.helloWorld",
    title: "Example: C: HelloWorld",
    language: "c",
    body: `#include <stdio.h>

int main(void) {
    printf("Hello, World!\\n");
    return 0;
}
`,
  },
];
