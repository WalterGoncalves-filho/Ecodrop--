FROM nginx:1.27-alpine

COPY public/ /usr/share/nginx/html/
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

RUN rm -f /usr/share/nginx/html/vercel.json

EXPOSE 80
