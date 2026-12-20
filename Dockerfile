# syntax=docker/dockerfile:1
# Bookey landing page (Nuxt, server-rendered). Build: docker build -t bookey-landing .
# Configure at run time with NUXT_PUBLIC_ADMIN_URL and NUXT_PUBLIC_I18N_BASE_URL.

FROM node:26-slim AS build
RUN npm install -g yarn@1 && npm cache clean --force
WORKDIR /app
COPY package.json yarn.lock ./
# postinstall (nuxt prepare) needs the sources, and husky is for local commits.
RUN --mount=type=cache,id=yarn,target=/usr/local/share/.cache/yarn \
    yarn install --frozen-lockfile --ignore-scripts
COPY . .
RUN yarn build

FROM node:26-slim
ENV NODE_ENV=production PORT=3002 HOST=0.0.0.0
WORKDIR /app
COPY --from=build --chown=node:node /app/.output ./.output
USER node
EXPOSE 3002
HEALTHCHECK --interval=15s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:'+process.env.PORT+'/healthz').then(r=>process.exit(r.ok?0:1),()=>process.exit(1))"
CMD ["node", ".output/server/index.mjs"]
