<?php

use App\Http\Controllers\AnimeController;
use App\Http\Controllers\AnimePageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [AnimeController::class, "index"]);
Route::get('/anime/top', [AnimeController::class, "top"])->name("anime.top");
Route::get('/anime/trending', [AnimeController::class, "trending"])->name("anime.trending");
Route::get('/anime/inSeason', [AnimeController::class, "inSeason"])->name("anime.inSeason");
Route::get('/anime/popular', [AnimeController::class, "popular"])->name("anime.popular");
Route::get('/anime/upcoming', [AnimeController::class, "upcoming"])->name("anime.upcoming");

Route::get('/anime/{anime}', [AnimeController::class, "show"])->name("anime.show");
Route::get('/anime/{anime}/data', [AnimeController::class, 'anime'])->name('anime.data');
Route::get('/anime/{anime}/characters', [AnimeController::class,  'characters'])->name("anime.characters");
Route::get('/anime/{anime}/episodes', [AnimeController::class,  'episodes'])->name("anime.episodes");
Route::get('/anime/{anime}/themeSongs', [AnimeController::class,  'themeSongs'])->name("anime.themeSongs");

Route::get('/trending/{type?}', [AnimePageController::class, "trending"])->name("anime.page.trending");
Route::get('/season/{type?}', [AnimePageController::class, "season"])->name("anime.page.season");
Route::get('/popular/{type?}', [AnimePageController::class, "popular"])->name("anime.page.popular");
Route::get('/upcoming/{type?}', [AnimePageController::class, "upcoming"])->name("anime.page.upcoming");
Route::get('/search/{search?}/{type?}', [AnimePageController::class, "search"])->name("anime.page.search");





