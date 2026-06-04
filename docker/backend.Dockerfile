# ---- Build Stage ----
FROM node:22-alpine AS builder

ARG NPM_REGISTRY=https://registry.npmmirror.com

WORKDIR /app

# Copy root workspace config
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copy app package.json
COPY apps/backend/package.json ./apps/backend/

# Install dependencies
RUN corepack enable && \
    COREPACK_ENABLE_STRICT=0 pnpm install --frozen-lockfile --registry ${NPM_REGISTRY}

# Copy source files
COPY apps/backend/ ./apps/backend/
COPY tsconfig.base.json ./ || true

# Generate Prisma client and build
WORKDIR /app/apps/backend
RUN npx prisma generate && \
    npx nest build

# ---- Production Stage ----
FROM node:22-alpine

WORKDIR /app

COPY --from=builder /app/apps/backend/dist ./dist
COPY --from=builder /app/apps/backend/prisma ./prisma
COPY --from=builder /app/apps/backend/package.json ./package.json
COPY --from=builder /app/node_modules ./node_modules

EXPOSE 3001

CMD ["node", "dist/main"]
