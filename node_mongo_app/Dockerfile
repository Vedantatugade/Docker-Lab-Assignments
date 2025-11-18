# Dockerfile
FROM node:20-slim

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm install

COPY app.js ./

# Create logs directory
RUN mkdir -p /app/logs

EXPOSE 3000

CMD ["npm", "start"]

