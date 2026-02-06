FROM node:18-bullseye-slim

# Install build tools required by native modules (better-sqlite3)
RUN apt-get update && \
    apt-get install -y build-essential python3 libsqlite3-dev --no-install-recommends && \
    rm -rf /var/lib/apt/lists/*

WORKDIR /usr/src/app

# Copy package manifests first for efficient rebuilds
COPY package.json package-lock.json* ./

# Install deps (including dev deps for build/test)
RUN npm install

# Copy source
COPY . .

# Build TypeScript
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
