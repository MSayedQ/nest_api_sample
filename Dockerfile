# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/
COPY prisma.config.ts ./

# Install all dependencies (including dev for build)
RUN npm ci --legacy-peer-deps

# Copy source and build
COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine AS production

WORKDIR /app

# Copy package files, prisma schema and config
COPY package*.json ./
COPY prisma ./prisma/
COPY prisma.config.ts ./

# Install production dependencies only
RUN npm ci --omit=dev --legacy-peer-deps && npm cache clean --force

# Generate Prisma client
RUN npx prisma generate

# Copy built application from builder
COPY --from=builder /app/dist ./dist

# Create data dir for SQLite (mount volume here for persistence)
RUN mkdir -p /app/data

# Expose port
EXPOSE 3001

ENV PORT=3001
ENV DATABASE_URL="file:/app/data/sqlite.db"

# Run migrations and start the app
CMD ["sh", "-c", "npx prisma migrate deploy && node dist/src/main.js"]
