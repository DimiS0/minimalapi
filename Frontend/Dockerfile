from node:22-alpine as build
workdir /app
copy package*.json ./
run npm ci
copy . .
run npm run build

FROM nginxinc/nginx-unprivileged:stable-alpine
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template
copy --from=build /app/dist /usr/share/nginx/html
env API_ORIGIN=http://api:8080
expose 8080