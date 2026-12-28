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

USER root
RUN rm -rf ./*
COPY --from=build --chown=101:101 /app/apps/docs/out .
COPY --chown=101:101 storybook-nginx-default.conf /etc/nginx/conf.d/default.conf
USER 101

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
