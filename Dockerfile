# Stage 1: Build React app
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package.json trước để cache
COPY package*.json ./

RUN npm install

# Copy source code
COPY . .

# Build production
RUN npm run build


# Stage 2: Serve bằng Nginx
FROM nginx:stable-alpine

# Xóa config mặc định
RUN rm -rf /etc/nginx/conf.d/default.conf

# Copy nginx config custom
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy build từ stage builder
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]