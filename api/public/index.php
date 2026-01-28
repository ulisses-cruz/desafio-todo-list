<?php

use Slim\Factory\AppFactory;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

require __DIR__ . '/../vendor/autoload.php';

$app = AppFactory::create();

$app->addErrorMiddleware(true, true, true);

$app->get('/', function (Request $request, Response $response, $args) {
    $payload = json_encode(['message' => 'Hello World!']);
    $response->getBody()->write($payload);
    return $response->withHeader('content-type', 'application/json');
});

$app->run();
