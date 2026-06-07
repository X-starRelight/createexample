import { Template } from ".";

export const goTemplates: Template[] = [
  {
    commandId: "createExample.go.helloWorld",
    title: "Example: Go: HelloWorld",
    language: "go",
    body: `package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
`,
  },
];
