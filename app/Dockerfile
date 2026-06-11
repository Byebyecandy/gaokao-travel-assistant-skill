FROM node:20-alpine

WORKDIR /skill/app
COPY app/package.json ./
RUN npm install --omit=dev
COPY app/ ./
COPY references /skill/references
COPY package /skill/package

ENV PORT=5188
EXPOSE 5188

CMD ["npm", "start"]
