FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force
COPY tsconfig.json ./
COPY src ./src
RUN npm install -D typescript ts-node && npx tsc -b
EXPOSE 4000
CMD ["node", "dist/server.js"]










