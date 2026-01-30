<?php

namespace Core\Interfaces;

use Core\Entities\Task;

interface TaskRepositoryInterface
{
    public function findAll(): array;
    public function findOne(int $id): Task;
    public function save(Task $task): void;
}
