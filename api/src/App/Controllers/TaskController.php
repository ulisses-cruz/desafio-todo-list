<?php

declare(strict_types=1);

namespace App\Controllers;

use Valitron\Validator;
use Core\Services\TaskService;
use Slim\Exception\HttpNotFoundException;
use Core\Exceptions\TaskNotFoundException;
use Psr\Http\Message\ResponseInterface as Response;
use Psr\Http\Message\ServerRequestInterface as Request;

final class TaskController
{
    public function __construct(private TaskService $service, private Validator $validator)
    {
        $this->validator->mapFieldsRules([
            'title' => [
                ['required', 'message' => 'O título é obrigatório'],
                ['lengthMin', 2, 'message' => 'O título deve ter no mínimo 2 caratéres']
            ],
            'description' => [
                ['required', 'message' => 'A descrição é obrigatória'],
                ['lengthMin', 4, 'message' => 'A descrição deve ter no mínimo 4 caratéres']
            ]
        ]);
    }

    public function index(Request $request, Response $response)
    {
        $tasks = $this->service->getAll();
        $payload = json_encode($tasks);
        $response->getBody()->write($payload);
        return $response;
    }

    public function store(Request $request, Response $response)
    {
        $body = $request->getParsedBody();
        $this->validator = $this->validator->withData($body);

        if (!$this->validator->validate()) {
            $response->getBody()->write(json_encode($this->validator->errors()));
            return $response->withStatus(400);
        }


        $task = $this->service->create($body['title'], $body['description']);
        $payload = json_encode($task);
        $response->getBody()->write($payload);
        return $response->withStatus(201);
    }

    public function update(Request $request, Response $response, string $id)
    {
        try {
            $task = $this->service->toggleCompleted((int) $id);
            $payload = json_encode($task);
            $response->getBody()->write($payload);
            return $response;
        } catch (TaskNotFoundException $e) {
            throw new HttpNotFoundException($request, $e->getMessage());
        }
    }
}
