FROM composer/composer:2.9.4

WORKDIR /api
VOLUME [ "/api" ]
EXPOSE 8080/tcp

CMD ["bash", "-c", "composer install && php -S 0.0.0.0:8080 -t public"]

