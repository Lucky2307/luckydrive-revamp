# syntax=docker/dockerfile:1

FROM oven/bun:1.3-alpine AS deps

WORKDIR /app

COPY package.json bun.lock ./

RUN bun install --frozen-lockfile --omit=dev

FROM oven/bun:1.3-alpine AS release

WORKDIR /app

ENV NODE_ENV=production \
    DB_PATH=/data/luckydrive.sqlite

COPY --chown=bun:bun --from=deps /app/node_modules ./node_modules
COPY --chown=bun:bun package.json bun.lock tsconfig.json ./
COPY --chown=bun:bun src ./src

RUN mkdir -p /data && chown bun:bun /data

USER bun

VOLUME ["/data"]

EXPOSE 3000

CMD ["bun", "run", "start"]