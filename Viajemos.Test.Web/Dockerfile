FROM node:20-bookworm-slim AS build
WORKDIR /app
COPY Viajemos.Test.Web/package.json Viajemos.Test.Web/package-lock.json ./
RUN npm ci
COPY Viajemos.Test.Web/ ./
ENV API_BASE_URL=http://localhost:5000
RUN npm run build

FROM node:20-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=8080
COPY --from=build --chown=node:node /app ./
USER node
EXPOSE 8080
CMD ["npm", "start"]
