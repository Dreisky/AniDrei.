<?php

use App\Http\Controllers\AnimeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [AnimeController::class, "index"]);
Route::get('anime/{anime}', [AnimeController::class, "show"])->name("anime.show");
