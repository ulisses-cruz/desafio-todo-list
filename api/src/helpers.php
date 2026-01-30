<?php

declare(strict_types=1);

/* Global Helper functions */


if (!function_exists('dd')) {
    function dd(mixed $var)
    {
        echo '<pre>';
        var_dump($var);
        echo '</pre>';
        die();
    }
}

if (!function_exists('env')) {
    function env(string $key, string $default): string
    {
        $value = getenv($key);
        if (!$value) {
            return $default;
        }
        return $value;
    }
}
