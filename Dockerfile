FROM node:26-alpine AS build
WORKDIR /usr/src/app
RUN npm install -g pnpm@12.21.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml /usr/src/app/
RUN pnpm install --frozen-lockfile
COPY . /usr/src/app
RUN pnpm run build

FROM nginx:stable-alpine AS prod
WORKDIR /usr/src/app
COPY --from=build /usr/src/app/dist /usr/src/app
COPY docker/nginx.conf /etc/nginx/nginx.conf
# COPY docker/runtime-env.sh /docker-entrypoint.d/runtime-env.sh
# RUN chmod +x /docker-entrypoint.d/runtime-env.sh
