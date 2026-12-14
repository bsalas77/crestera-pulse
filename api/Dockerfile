FROM node:26-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY tsconfig.json tsconfig.build.json ./
COPY src ./src
RUN npm run build

FROM node:26-alpine
WORKDIR /app
ENV NODE_ENV=production
COPY package.json package-lock.json ./
# Copied files keep the build host's permissions; on a hardened server
# (umask 027) package.json would be unreadable to the non-root runtime user and
# Node refuses to start ("Cannot read package config").
RUN chmod 0644 package.json package-lock.json && npm ci --omit=dev && npm cache clean --force
# Security fixes the base image has not picked up yet, and no package manager
# at runtime: the container only runs `node`, and npm brings its own
# dependencies (and their advisories) along.
RUN apk upgrade --no-cache \
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/lib/node_modules/corepack \
    /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /root/.npm
COPY --from=build /app/dist ./dist

USER node

EXPOSE 8000
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3   CMD wget -qO- http://127.0.0.1:8000/health || exit 1

CMD ["node", "dist/main.js"]
