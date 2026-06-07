import { Template } from ".";

export const webTemplates: Template[] = [
  {
    commandId: "createExample.web.domQuery",
    title: "Example: Web: DomQuery",
    language: "javascript",
    body: `const button = document.querySelector("#myButton");
const output = document.querySelector("#output");

button?.addEventListener("click", () => {
  output.textContent = "Button clicked!";
});
`,
  },
  {
    commandId: "createExample.web.fetchAPI",
    title: "Example: Web: FetchAPI",
    language: "javascript",
    body: `async function loadData() {
  try {
    const response = await fetch("https://api.example.com/data");
    if (!response.ok) throw new Error(\`HTTP \${response.status}\`);
    const data = await response.json();
    console.log(data);
  } catch (err) {
    console.error("Fetch error:", err);
  }
}

loadData();
`,
  },
  {
    commandId: "createExample.web.localStorage",
    title: "Example: Web: LocalStorage",
    language: "javascript",
    body: `const KEY = "app_settings";

function save(value) {
  localStorage.setItem(KEY, JSON.stringify(value));
}

function load() {
  const raw = localStorage.getItem(KEY);
  return raw ? JSON.parse(raw) : null;
}

function remove() {
  localStorage.removeItem(KEY);
}

save({ theme: "dark", lang: "zh-CN" });
console.log(load());
`,
  },
  {
    commandId: "createExample.web.counter",
    title: "Example: Web: Counter",
    language: "javascript",
    body: `let count = 0;

const counterEl = document.querySelector("#counter");
const btnEl = document.querySelector("#increment");

btnEl?.addEventListener("click", () => {
  count++;
  if (counterEl) counterEl.textContent = String(count);
});
`,
  },
  {
    commandId: "createExample.web.formHandler",
    title: "Example: Web: FormHandler",
    language: "javascript",
    body: `const form = document.querySelector("#myForm");

form?.addEventListener("submit", (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const values = Object.fromEntries(data.entries());
  console.log("Form submitted:", values);
});
`,
  },
];
