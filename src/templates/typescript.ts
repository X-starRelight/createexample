import { Template } from ".";

export const typescriptTemplates: Template[] = [
  {
    commandId: "createExample.ts.helloWorld",
    title: "Example: TS: HelloWorld",
    language: "typescript",
    body: `function main(): void {
  console.log("Hello, World!");
}

main();
`,
  },
  {
    commandId: "createExample.ts.interface",
    title: "Example: TS: Interface",
    language: "typescript",
    body: `interface User {
  id: number;
  name: string;
  email: string;
}

function greet(user: User): string {
  return \`Hello, \${user.name}!\`;
}

const alice: User = { id: 1, name: "Alice", email: "alice@example.com" };
console.log(greet(alice));
`,
  },
  {
    commandId: "createExample.ts.generic",
    title: "Example: TS: Generic",
    language: "typescript",
    body: `function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

const num = first([1, 2, 3]);
const str = first(["a", "b", "c"]);
`,
  },
  {
    commandId: "createExample.ts.enumExample",
    title: "Example: TS: Enum",
    language: "typescript",
    body: `enum Status {
  Pending = "PENDING",
  Active = "ACTIVE",
  Done = "DONE",
}

interface Task {
  title: string;
  status: Status;
}

function isComplete(task: Task): boolean {
  return task.status === Status.Done;
}`,
  },
  {
    commandId: "createExample.ts.typeUtility",
    title: "Example: TS: TypeUtility",
    language: "typescript",
    body: `interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

type PartialUser = Partial<User>;
type PublicUser = Omit<User, "role">;
type NameOrId = Pick<User, "id" | "name">;
type UserMap = Record<string, User>;
`,
  },
  {
    commandId: "createExample.ts.typeGuard",
    title: "Example: TS: TypeGuard",
    language: "typescript",
    body: `interface Cat {
  type: "cat";
  meow(): void;
}

interface Dog {
  type: "dog";
  bark(): void;
}

type Animal = Cat | Dog;

function handle(animal: Animal): void {
  switch (animal.type) {
    case "cat":
      animal.meow();
      break;
    case "dog":
      animal.bark();
      break;
  }
}
`,
  },
  {
    commandId: "createExample.ts.reactComponent",
    title: "Example: TS: ReactComponent",
    language: "typescriptreact",
    body: `import { useState } from "react";

interface Props {
  initialCount?: number;
}

export function Counter({ initialCount = 0 }: Props) {
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount((c) => c + 1)}>+1</button>
    </div>
  );
}
`,
  },
  {
    commandId: "createExample.ts.decorator",
    title: "Example: TS: Decorator",
    language: "typescript",
    body: `function log(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor,
): void {
  const original = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log(\`Call \${propertyKey} with\`, args);
    return original.apply(this, args);
  };
}

class MyService {
  @log
  greet(name: string): string {
    return \`Hello, \${name}!\`;
  }
}
`,
  },
];
