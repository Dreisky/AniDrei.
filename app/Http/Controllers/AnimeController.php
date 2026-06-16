<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

use function Laravel\Prompts\text;

class AnimeController extends Controller
{
    public function index() 
    {
        return inertia("Anime/Index");
    }

    public function top()
    {
        $topAnimes = Http::get('https://api.jikan.moe/v4/top/anime', [
            'limit' => 5
        ])->json('data');

        return response()->json([
            'topAnimes' => $topAnimes
        ]);
    }

    public function trending()
    {
        $trendingAnimes = Http::get('https://api.jikan.moe/v4/anime', [
            'order_by' => 'members',
            'sort'     => 'desc',
            'status'   => 'airing',
            'limit' => 12
        ])->json('data');

        return response()->json([
            'trendingAnimes' => $trendingAnimes
        ]);
    }

    public function inSeason()
    {
        $inSeasonAnimes = Http::get('https://api.jikan.moe/v4/seasons/now', [
            'limit' => 12
        ])->json('data');

        return response()->json([
            'inSeasonAnimes' => $inSeasonAnimes
        ]);
    }

    public function popular()
    {
        $popularAnimes = Http::get('https://api.jikan.moe/v4/top/anime', [
            'filter' => "bypopularity",
            'limit' => 12
        ])->json('data');

        return response()->json([
            'popularAnimes' => $popularAnimes
        ]);
    }

    public function upcoming()
    {
        $upcomingAnimes = Http::get('https://api.jikan.moe/v4/seasons/upcoming', [
            'order_by' => "members",
            'limit' => 12
        ])->json('data');

        return response()->json([
            'upcomingAnimes' => $upcomingAnimes
        ]);
    }

    public function show($anime) 
    {
        return inertia("Anime/Show", [
            'animeId' => $anime,
        ]);
    }

    public function anime($anime) 
    {
        $animeData = Http::get("https://api.jikan.moe/v4/anime/{$anime}/full")->json('data');

        return response()->json([
            'anime' => $animeData
        ]);
    }

    public function characters($anime) 
    {
        $characters = collect(
            Http::get("https://api.jikan.moe/v4/anime/{$anime}/characters")->json('data')
        )->take(12)->values()->all();

        return response()->json([
            'characters' => $characters
        ]);
    }

    public function episodes($anime) 
    {
        $episodes = collect(
            Http::get("https://api.jikan.moe/v4/anime/{$anime}/episodes")->json('data')
        )->take(14)->values()->all();

        return response()->json([
            'episodes' => $episodes
        ]);
    }


    public function themeSongs($anime)  
    {
        $themeSongs = Http::get("https://api.jikan.moe/v4/anime/{$anime}/themes")->json('data');

        return response()->json([
            'themeSongs' => $themeSongs
        ]);
    }
}
