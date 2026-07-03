# backend/Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar solo dependencias de producción para mantener la imagen ligera
RUN npm install --production

# Copiar el resto del código del backend
COPY . .

# Exponer el puerto del servidor Express
EXPOSE 3000

CMD ["node", "index.js"]