# syntax=docker/dockerfile:1
# SONKO — image multi-stage (VPS Hostinger)
#   cible "api"   : API Express (bundle esbuild autonome) sur le port 8080
#   cible "web"   : site statique Vite servi par nginx, /api relayé vers l'API
#   cible "tools" : espace de travail complet (drizzle-kit, typecheck) pour les opérations ponctuelles

ARG NODE_IMAGE=node:24-bookworm-slim
ARG NGINX_IMAGE=nginxinc/nginx-unprivileged:1.27-alpine

# ---------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS deps
ENV PNPM_HOME=/pnpm PATH=/pnpm:$PATH CI=true
RUN corepack enable && corepack prepare pnpm@10.33.0 --activate
WORKDIR /workspace
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json .npmrc ./
COPY artifacts/api-server/package.json artifacts/api-server/
COPY artifacts/sonko-website/package.json artifacts/sonko-website/
COPY artifacts/mockup-sandbox/package.json artifacts/mockup-sandbox/
COPY lib/api-client-react/package.json lib/api-client-react/
COPY lib/api-spec/package.json lib/api-spec/
COPY lib/api-zod/package.json lib/api-zod/
COPY lib/db/package.json lib/db/
COPY scripts/package.json scripts/
RUN --mount=type=cache,id=sonko-pnpm,target=/pnpm/store pnpm install --frozen-lockfile

# ---------------------------------------------------------------------------
FROM deps AS tools
COPY . .

# ---------------------------------------------------------------------------
FROM tools AS build
# Identifiant GA4 public, injecté au build par Vite (identique au site Replit)
ARG VITE_GA_MEASUREMENT_ID=""
ENV VITE_GA_MEASUREMENT_ID=${VITE_GA_MEASUREMENT_ID}
RUN pnpm run typecheck
RUN PORT=8080 BASE_PATH=/ NODE_ENV=production pnpm --filter @workspace/sonko-website run build
RUN NODE_ENV=production pnpm --filter @workspace/api-server run build

# ---------------------------------------------------------------------------
FROM ${NODE_IMAGE} AS api
ENV NODE_ENV=production PORT=8080
WORKDIR /app
COPY --from=build --chown=node:node /workspace/artifacts/api-server/dist ./dist
USER node
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:8080/api/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "--enable-source-maps", "dist/index.mjs"]

# ---------------------------------------------------------------------------
FROM ${NGINX_IMAGE} AS web
COPY deploy/nginx/default.conf.template /etc/nginx/templates/default.conf.template
ENV SONKO_API_UPSTREAM=sonko-api:8080
COPY --from=build /workspace/artifacts/sonko-website/dist/public /usr/share/nginx/html
EXPOSE 8080
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1:8080/nginx-health || exit 1
