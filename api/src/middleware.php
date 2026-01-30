<?php

use Slim\App;

return function (App $app) {
    $config = require_once base_path('app/config.php');

    $app->addErrorMiddleware(
        $config['slim']['displayErrorDetails'],
        $config['slim']['logErrors'],
        $config['slim']['logErrorDetails']
    );
};
