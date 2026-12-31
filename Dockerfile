FROM mcr.microsoft.com/playwright:v1.66.1-noble

WORKDIR /app

COPY . .

RUN npm ci --include=dev

CMD ["npm", "run", "start", "--workspace=@ghost-user/server"]