<?php

declare(strict_types=1);

use Slim\App;
use App\Controllers\TaskController;

return function (App $app) {
    $app->get('/tasks', [TaskController::class, 'index']);
    $app->post('/tasks', [TaskController::class, 'store']);
    $app->patch('/tasks/{id:[0-9]+}', [TaskController::class, 'update']);
};
