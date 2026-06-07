import { Template } from ".";

export const javaTemplates: Template[] = [
  {
    commandId: "createExample.java.helloWorld",
    title: "Example: Java: HelloWorld",
    language: "java",
    body: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, World!");
    }
}
`,
  },
];
