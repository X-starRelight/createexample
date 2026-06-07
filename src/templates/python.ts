import { Template } from ".";

export const pythonTemplates: Template[] = [
  {
    commandId: "createExample.py.helloWorld",
    title: "Example: Py: HelloWorld",
    language: "python",
    body: `def main():
    print("Hello, World!")

if __name__ == "__main__":
    main()
`,
  },
  {
    commandId: "createExample.py.argparse",
    title: "Example: Py: Argparse",
    language: "python",
    body: `import argparse

def main():
    parser = argparse.ArgumentParser(description="")
    args = parser.parse_args()
    print(args)

if __name__ == "__main__":
    main()
`,
  },
  {
    commandId: "createExample.py.cli",
    title: "Example: Py: Cli",
    language: "python",
    body: `import sys

def main():
    args = sys.argv[1:]
    if not args:
        print("Usage: python script.py <args>")
        sys.exit(1)
    print(f"Arguments: {args}")

if __name__ == "__main__":
    main()
`,
  },
  {
    commandId: "createExample.py.flaskApp",
    title: "Example: Py: FlaskApp",
    language: "python",
    body: `from flask import Flask

app = Flask(__name__)

@app.route("/")
def home():
    return "Hello, World!"

if __name__ == "__main__":
    app.run(debug=True)
`,
  },
  {
    commandId: "createExample.py.fastapi",
    title: "Example: Py: FastAPI",
    language: "python",
    body: `from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"message": "Hello, World!"}
`,
  },
  {
    commandId: "createExample.py.asyncio",
    title: "Example: Py: AsyncIO",
    language: "python",
    body: `import asyncio

async def main():
    print("Hello, World!")
    await asyncio.sleep(1)
    print("Done")

if __name__ == "__main__":
    asyncio.run(main())
`,
  },
  {
    commandId: "createExample.py.classBasic",
    title: "Example: Py: ClassBasic",
    language: "python",
    body: `class MyClass:
    def __init__(self, name: str):
        self.name = name

    def __str__(self) -> str:
        return f"MyClass({self.name})"

    def __repr__(self) -> str:
        return f"MyClass(name={self.name!r})"
`,
  },
  {
    commandId: "createExample.py.dataclass",
    title: "Example: Py: Dataclass",
    language: "python",
    body: `from dataclasses import dataclass

@dataclass
class MyData:
    name: str
    value: int = 0
`,
  },
  {
    commandId: "createExample.py.enum",
    title: "Example: Py: Enum",
    language: "python",
    body: `from enum import Enum, auto

class MyEnum(Enum):
    OPTION_A = auto()
    OPTION_B = auto()
    OPTION_C = auto()
`,
  },
  {
    commandId: "createExample.py.unittest",
    title: "Example: Py: Unittest",
    language: "python",
    body: `import unittest

class TestMyModule(unittest.TestCase):
    def setUp(self):
        pass

    def tearDown(self):
        pass

    def test_example(self):
        self.assertEqual(1 + 1, 2)

if __name__ == "__main__":
    unittest.main()
`,
  },
  {
    commandId: "createExample.py.pytest",
    title: "Example: Py: Pytest",
    language: "python",
    body: `import pytest

def test_example():
    assert 1 + 1 == 2
`,
  },
  {
    commandId: "createExample.py.logging",
    title: "Example: Py: Logging",
    language: "python",
    body: `import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
)
log = logging.getLogger(__name__)

def main():
    log.info("Application started")
    log.debug("Debug message")
    log.error("Error message")

if __name__ == "__main__":
    main()
`,
  },
  {
    commandId: "createExample.py.clickCli",
    title: "Example: Py: ClickCli",
    language: "python",
    body: `import click

@click.command()
@click.option("--name", default="World", help="Name to greet")
@click.option("--count", default=1, help="Number of times to greet")
def main(name: str, count: int):
    for _ in range(count):
        click.echo(f"Hello, {name}!")

if __name__ == "__main__":
    main()
`,
  },
  {
    commandId: "createExample.py.typerCli",
    title: "Example: Py: TyperCli",
    language: "python",
    body: `import typer

app = typer.Typer()

@app.command()
def hello(name: str = "World"):
    typer.echo(f"Hello, {name}!")

@app.command()
def goodbye(name: str = "World", formal: bool = False):
    if formal:
        typer.echo(f"Goodbye, {name}!")
    else:
        typer.echo(f"Bye {name}!")

if __name__ == "__main__":
    app()
`,
  },
  {
    commandId: "createExample.py.pydantic",
    title: "Example: Py: Pydantic",
    language: "python",
    body: `from pydantic import BaseModel, Field

class Item(BaseModel):
    name: str = Field(..., min_length=1)
    price: float = Field(..., gt=0)
    description: str | None = None
`,
  },
];
