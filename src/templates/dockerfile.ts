import { Template } from ".";

export const dockerfileTemplates: Template[] = [
  {
    commandId: "createExample.dockerfile.node",
    title: "Example: Dockerfile: Node",
    language: "dockerfile",
    body: `FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["node", "index.js"]
`,
  },
  {
    commandId: "createExample.dockerfile.python",
    title: "Example: Dockerfile: Python",
    language: "dockerfile",
    body: `FROM python:3.12-slim

WORKDIR /app

COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["python", "main.py"]
`,
  },
  {
    commandId: "createExample.dockerfile.multiStage",
    title: "Example: Dockerfile: MultiStage",
    language: "dockerfile",
    body: `# Build stage
FROM node:22-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# Production stage
FROM node:22-alpine

WORKDIR /app
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY package*.json ./

EXPOSE 3000

CMD ["node", "dist/index.js"]
`,
  },
];
