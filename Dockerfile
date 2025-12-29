FROM node:18.13-alpine

RUN npm i -g pnpm pm2

WORKDIR /app

COPY ./package.json ./pnpm-lock.yaml ./.npmrc ./

RUN pnpm i --frozen-lockfile

COPY . .

RUN pnpm build

CMD ["pm2-runtime", ".output/server/index.mjs"]