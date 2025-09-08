FROM php:7.1-fpm-alpine

RUN adduser -D -u 1000 -g 1000 -s /bin/sh www

RUN apk add --no-cache --update nginx mariadb mariadb-client supervisor mariadb-connector-c-dev
RUN apk add --no-cache --update php7-mysqli php7-fpm php7-session php7-fileinfo

RUN mkdir /run/nginx
COPY challenge/config/supervisord.conf /etc/supervisord.conf
COPY challenge/config/nginx.conf /etc/nginx/nginx.conf
COPY challenge/config/fpm.conf /etc/php7/php-fpm.conf
COPY challenge /www
COPY flag.txt /
WORKDIR /www

RUN chown -R www:www /www /var/tmp/nginx
RUN chmod +w /www/uploads

EXPOSE 1337

RUN docker-php-ext-install mysqli

COPY entrypoint.sh /entrypoint.sh
ENTRYPOINT ["/entrypoint.sh"]