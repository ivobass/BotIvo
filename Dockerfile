FROM node:18

# Instale o Chromium
RUN apt-get update && apt-get install -y \
    chromium \
    fonts-noto-color-emoji \
    && rm -rf /var/lib/apt/lists/*

# Defina o caminho correto para o Chromium no Puppeteer
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

CMD ["node", "botivo.js"]
