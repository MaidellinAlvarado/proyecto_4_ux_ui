# backend/Dockerfile
FROM node:20-alpine
WORKDIR /app


COPY package*.json ./


RUN npm install --production

# Copiar el resto del código del backend
COPY . .

# Exponer el puerto del servidor Express
EXPOSE 3000

CMD ["node", "index.js"]