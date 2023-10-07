# Use a imagem base do Node.js
FROM node:16

# Instale as dependências necessárias
RUN apt-get update && apt-get install -y \
    chromium \
    fonts-noto-cjk \
    && rm -rf /var/lib/apt/lists/*

# Configure a variável de ambiente para o Puppeteer encontrar o Chromium
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium

# Crie o diretório de trabalho da aplicação
WORKDIR /app

# Crie o diretório .wwebjs_cache e conceda permissões adequadas
RUN mkdir .wwebjs_cache && chmod 777 .wwebjs_cache

# Copie o package.json e package-lock.json para o diretório de trabalho
COPY package*.json ./

# Instale a versão específica do whatsapp-web.js definida em package.json
RUN npm install https://github.com/Julzk/whatsapp-web.js/tarball/jkr_hotfix_8

# Copie todo o código fonte para o diretório de trabalho
COPY . .

# Make port 8585 available outside the container
EXPOSE 8585

# Inicialize a aplicação
CMD ["node", "botivo.js"]