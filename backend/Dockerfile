FROM node:24-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

# prisma.config.ts requires DATABASE_URL to resolve at generate time,
# even though `prisma generate` itself never connects to a database.
# The real value is supplied at runtime via docker-compose.
ENV DATABASE_URL="postgresql://postgres:postgres@localhost:5432/todo_app"
RUN npx prisma generate

EXPOSE 5001

CMD ["sh", "-c", "npx prisma migrate deploy && node server.js"]
