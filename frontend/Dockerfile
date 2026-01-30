FROM node:24.13-alpine

RUN apk update \
	&& apk upgrade \
	&& npm install -g corepack@latest \
	&& corepack enable pnpm

WORKDIR /frontend
VOLUME [ "/frontend" ]
EXPOSE 3000/tcp

CMD ["sh", "-c", "pnpm i --frozen-lockfile && pnpm run dev"]
