<?php

declare(strict_types=1);

namespace Core\Services;

use Core\Entities\Task;
use Core\Interfaces\TaskRepositoryInterface;

class TaskService
{
    private TaskRepositoryInterface $taskRepository;

    public function __construct(TaskRepositoryInterface &$taskRepository)
    {
        $this->taskRepository = $taskRepository;
    }

    public function getAll()
    {
        return $this->taskRepository->findAll();
    }

    public function getOne(int $id): Task
    {
        return $this->taskRepository->findOne($id);
    }

    public function create(string $title, string $description): Task
    {

        $task = new Task($title, $description);
        $this->taskRepository->save($task);
        return $task;
    }

    public function toggleCompleted(int $id): Task
    {
        $task = $this->getOne($id);
        $task->toggleCompleted();
        $this->taskRepository->save($task);
        return $task;
    }
}
