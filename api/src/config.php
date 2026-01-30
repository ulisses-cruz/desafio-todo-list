<?php

use Dotenv\Dotenv;
use Dotenv\Exception\InvalidPathException;

try {
    $dotenv = Dotenv::createImmutable(APP_ROOT);
    $dotenv->load();
} catch (InvalidPathException $e) {
}

return [
    'slim' => [
        'displayErrorDetails' => true,
        'logErrors' => true,
        'logErrorDetails' => true
    ],
    'doctrine' => [
        'dev_mode' => true,
        'cache_dir' => APP_ROOT . '/storage/cache/doctrine',
        'metadata_dirs' => [APP_ROOT . '/src/Core/Entities'],
        'connection' => [
            'driver' => 'pdo_mysql',
            'host' => $_ENV['DB_HOST'],
            'port' => (int) $_ENV['DB_PORT'],
            'dbname' => $_ENV['DB_NAME'],
            'user' => $_ENV['DB_USER'],
            'password' => $_ENV['DB_PASS'],
            'charset' => 'utf8'
        ]
    ]
];
