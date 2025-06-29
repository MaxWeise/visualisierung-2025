FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:stable-alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

# Docker-Build: Erstellt das Docker-Image mit dem Tag "frontend"
# docker build -t frontend .

# Docker-Run: Startet einen Container im Hintergrund, verbindet Port 8080 auf dem Host mit Port 80 im Container,
# und benennt den Container "frontend-container"
# docker run -d -p 8080:80 --name frontend-container frontend

# Docker-Stop: Stoppt den laufenden Container mit dem Namen "frontend-container"
# docker stop frontend-container