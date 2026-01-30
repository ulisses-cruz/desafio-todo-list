<?php

declare(strict_types=1);

use Slim\App;
use App\Middleware\EnableCORS;
use App\Controllers\TaskController;
use App\Middleware\AddJsonResponseHeader;
use Slim\Handlers\Strategies\RequestResponseArgs;
use Slim\Interfaces\RouteCollectorProxyInterface;

return function (App $app) {
    $collector = $app->getRouteCollector();
    $collector->setDefaultInvocationStrategy(new RequestResponseArgs());

    $app->addBodyParsingMiddleware();
    $error_middleware = $app->addErrorMiddleware(true, true, true);
    $error_handler = $error_middleware->getDefaultErrorHandler();
    $error_handler->forceContentType('application/json');


    $app->group('/tasks', function (RouteCollectorProxyInterface $group) {
        $group->get('', [TaskController::class, 'index']);
        $group->post('', [TaskController::class, 'store']);
        $group->patch('/{id:[0-9]+}', [TaskController::class, 'update']);
        $group->options('{route:.*}', function () use ($group) {
            return $group->getResponseFactory()->createResponse();
        });
    })
        ->add(new AddJsonResponseHeader())
        ->add(new EnableCORS());
};
