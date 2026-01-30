<?php

declare(strict_types=1);

use Core\Services\TaskService;
use Doctrine\ORM\EntityManager;
use App\Repositories\TaskRepository;

return [
  EntityManager::class => function () {
    $get_entity_manager = require APP_ROOT . '/src/doctrine/get_entity_manager.php';
    return $get_entity_manager();
  },
  TaskService::class => function (TaskRepository $task_repository) {
    return new TaskService($task_repository);
  }
];
