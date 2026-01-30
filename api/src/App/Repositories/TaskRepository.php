<?php

declare(strict_types=1);

namespace App\Repositories;

use Core\Entities\Task;
use Doctrine\ORM\EntityManager;
use Core\Exceptions\TaskNotFoundException;
use Core\Interfaces\TaskRepositoryInterface;

class TaskRepository implements TaskRepositoryInterface
{
    public function __construct(private EntityManager $em)
    {
    }

    public function findAll(): array
    {
        $repo = $this->em->getRepository(Task::class);
        $result = $repo->findAll();
        return $result;
    }

    public function findOne(int $id): Task
    {
        $repo = $this->em->getRepository(Task::class);
        $task = $repo->findOneBy(compact('id'));
        if (is_null($task)) {
            throw new TaskNotFoundException('task not found');
        }
        return $task;
    }

    public function save(Task $task): void
    {
        $this->em->persist($task);
        $this->em->flush();
    }
}
