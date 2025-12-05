# Usamos uma imagem Node
FROM node:18-alpine

WORKDIR /app

# Instala dependências
COPY package.json package-lock.json ./
RUN npm install

# Copia o código fonte
COPY . .

# Expõe a porta padrão do Angular
EXPOSE 4200

# Comando para rodar permitindo acesso externo (0.0.0.0)
# O parametro --host 0.0.0.0 é CRUCIAL para docker
CMD ["npm", "start", "--", "--host", "0.0.0.0", "--disable-host-check"]