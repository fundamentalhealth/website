# syntax=docker/dockerfile:1

ARG NODE_VERSION=20.11.1
FROM node:${NODE_VERSION}-alpine AS build

WORKDIR /usr/src/app
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile
COPY . .
RUN yarn build

FROM nginx:stable-alpine AS production

RUN apk add --no-cache jq
COPY --from=build /usr/src/app/build /var/www/html/
COPY ./default.conf /etc/nginx/conf.d
COPY ./entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 3000
EXPOSE 3001
ENTRYPOINT ["/bin/sh", "-c", "/entrypoint.sh > /var/www/html/data/vars.json && exec /docker-entrypoint.sh \"$@\"", "--"]
CMD ["nginx", "-g", "daemon off;"]
