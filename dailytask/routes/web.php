<?php

use Illuminate\Support\Facades\Route;

/*
| Frontend (HTML/CSS/JS) ada di folder terpisah: ../frontend (sejajar dailytask).
| Backend (Laravel) di folder dailytask/. Satu server: php artisan serve
*/

$frontendRoot = realpath(base_path('../frontend'));

Route::get('/frontend/{path}', function (string $path) use ($frontendRoot) {
    $full = $frontendRoot . DIRECTORY_SEPARATOR . $path;
    if (!file_exists($full)) abort(404);

    $type = 'text/plain';
    if (str_ends_with($path, '.css')) $type = 'text/css';
    if (str_ends_with($path, '.js'))  $type = 'application/javascript';
    if (str_ends_with($path, '.png')) $type = 'image/png';
    if (str_ends_with($path, '.jpg')) $type = 'image/jpeg';

    return response()->file($full, ['Content-Type' => $type]);
})->where('path', '.+');

$serveSpa = function () use ($frontendRoot) {
    $index = $frontendRoot.DIRECTORY_SEPARATOR.'index.html';
    if (! is_file($index)) {
        abort(500, 'index.html tidak ada di folder frontend: '.$frontendRoot);
    }

    return response()->file($index);
};

Route::get('/', $serveSpa);

Route::get('/{any}', $serveSpa)->where('any', '.*');
