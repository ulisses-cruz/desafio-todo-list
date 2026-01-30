<?php

declare(strict_types=1);

use DI\ContainerBuilder;
use Slim\Factory\AppFactory;

define('APP_ROOT', dirname(__DIR__));
require APP_ROOT . '/vendor/autoload.php';

$builder = new ContainerBuilder();

$container = $builder
    ->addDefinitions(APP_ROOT . '/src/definitions.php')
    ->build();


AppFactory::setContainer($container);
$app = AppFactory::create();


$routes = require APP_ROOT . '/src/routes.php';
$routes($app);

$app->run();
