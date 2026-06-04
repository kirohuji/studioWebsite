# ---- Build Stage ----
FROM node:22-alpine AS builder

ARG NPM_REGISTRY=https://registry.npmmirror.com
ARG VITE_API_BASE_URL=/api

WORKDIR /app

# Copy root workspace config
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copy app package.json
COPY apps/frontend/package.json ./apps/frontend/

# Install dependencies
RUN corepack enable && \
    COREPACK_ENABLE_STRICT=0 pnpm install --frozen-lockfile --registry ${NPM_REGISTRY}

# Copy source files
COPY apps/frontend/ ./apps/frontend/

# Build
WORKDIR /app/apps/frontend
RUN npx vite build

# ---- Nginx Stage ----
FROM nginx:alpine

COPY docker/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/apps/frontend/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
