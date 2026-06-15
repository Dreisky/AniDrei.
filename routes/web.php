<?php

use App\Http\Controllers\AnimeController;
use Illuminate\Support\Facades\Route;

Route::get('/', [AnimeController::class, "index"]);
Route::get('/anime/top', [AnimeController::class, "top"])->name("anime.top");
Route::get('/anime/trending', [AnimeController::class, "trending"])->name("anime.trending");
Route::get('/anime/inSeason', [AnimeController::class, "inSeason"])->name("anime.inSeason");
Route::get('/anime/popular', [AnimeController::class, "popular"])->name("anime.popular");
Route::get('/anime/upcoming', [AnimeController::class, "upcoming"])->name("anime.upcoming");

Route::get('anime/{anime}', [AnimeController::class, "show"])->name("anime.show");
