import { Template } from ".";

export const cppTemplates: Template[] = [
  {
    commandId: "createExample.cpp.helloWorld",
    title: "Example: C++: HelloWorld",
    language: "cpp",
    body: `#include <iostream>

int main() {
    std::cout << "Hello, World!" << std::endl;
    return 0;
}
`,
  },
];
