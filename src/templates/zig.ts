import { Template } from ".";

export const zigTemplates: Template[] = [
  {
    commandId: "createExample.zig.helloWorld",
    title: "Example: Zig: HelloWorld",
    language: "zig",
    body: `const std = @import("std");

pub fn main() !void {
    const stdout = std.io.getStdOut().writer();
    try stdout.print("Hello, World!\\n", .{});
}
`,
  },
];
