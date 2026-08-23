# syntax=docker/dockerfile:1

# ---- build: compile the React/Vite app to static assets ----
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci
COPY . .
RUN npm run build

# ---- runtime: unprivileged nginx serving the static build ----
FROM nginxinc/nginx-unprivileged:1.27-alpine AS runtime

# Default points at the k8s Service name in the same namespace; override at
# deploy time (env: BACKEND_UPSTREAM) if that ever changes.
ENV BACKEND_UPSTREAM=http://expense-backend:8080

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx/default.conf.template /etc/nginx/templates/default.conf.template

EXPOSE 8080

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:8080/healthz || exit 1
