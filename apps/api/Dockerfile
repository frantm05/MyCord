FROM node:20-alpine
WORKDIR /app
COPY package.json .
RUN corepack enable && corepack prepare pnpm@9.12.2 --activate
COPY . .
RUN pnpm install --no-frozen-lockfile
RUN pnpm build
CMD ["pnpm", "start"]
