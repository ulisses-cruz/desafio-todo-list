<?php

declare(strict_types=1);

use Doctrine\ORM\ORMSetup;
use Doctrine\ORM\EntityManager;
use Doctrine\DBAL\DriverManager;
use Symfony\Component\Cache\Adapter\ArrayAdapter;
use Symfony\Component\Cache\Adapter\FilesystemAdapter;

return function (): EntityManager {

    $opts = require APP_ROOT . '/src/config.php';

    $cache = $opts['doctrine']['dev_mode'] ?
        new ArrayAdapter() :
        new FilesystemAdapter(directory: $opts['doctrine']['cache_dir']);

    $config = ORMSetup::createAttributeMetadataConfiguration(
        $opts['doctrine']['metadata_dirs'],
        $opts['doctrine']['dev_mode'],
        null,
        $cache
    );

    $connection = DriverManager::getConnection($opts['doctrine']['connection']);

    return new EntityManager($connection, $config);
};
