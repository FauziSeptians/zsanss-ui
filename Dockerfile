# Stage 1: Build Nextra static documentation site
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
COPY lib ./lib
COPY apps/docs/package*.json ./apps/docs/

WORKDIR /app/apps/docs
RUN npm ci

WORKDIR /app
COPY apps/docs ./apps/docs

WORKDIR /app/apps/docs
RUN npm run build

# Stage 2: Production environment dengan Nginx (unprivileged, UID 101, port 8080)
FROM nginxinc/nginx-unprivileged:alpine
WORKDIR /usr/share/nginx/html

RUN rm -rf ./*

COPY --from=build /app/apps/docs/out .

# Copy config Nginx custom (listen di port 8080)
COPY storybook-nginx-default.conf /etc/nginx/conf.d/default.conf

RUN chown -R nginx:nginx /var/cache/nginx /var/run /usr/share/nginx/html /etc/nginx/conf.d && \
    touch /var/run/nginx.pid && \
    chown -R nginx:nginx /var/run/nginx.pid

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
