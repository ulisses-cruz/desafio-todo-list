<?php

define('APP_ROOT', __DIR__);

return [
    'settings' => [
        'slim' => [
            'displayErrorDetails' => true,
            'logErrors' => true,
            'logErrorDetails' => true
        ],
        'doctrine' => [
            'dev_mode' => true,
            'cache_dir' => APP_ROOT . '/../cache/doctrine',
            'metadata_dirs' => [APP_ROOT . '/../app/Domain'],
            'connection' => [
                'driver' => 'pdo_mysql',
                'host' => '127.0.0.1',
                'port' => 3306,
                'dbname' => 'example_db',
                'user' => 'example_user',
                'password' => 'example_password',
                'charset' => 'utf8'
            ]
        ]
    ]
];
