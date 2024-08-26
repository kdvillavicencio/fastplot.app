FROM node:latest AS build
WORKDIR /usr/src/app
COPY package*.json /usr/src/app
RUN npm ci
COPY . /usr/src/app
RUN npm run build

FROM nginx:stable-alpine AS prod
WORKDIR /usr/src/app
COPY --from=build /usr/src/app/dist /usr/src/app
COPY docker/nginx.conf /etc/nginx/nginx.conf
# COPY docker/runtime-env.sh /docker-entrypoint.d/runtime-env.sh
# RUN chmod +x /docker-entrypoint.d/runtime-env.sh