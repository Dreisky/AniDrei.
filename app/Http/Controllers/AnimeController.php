<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

use function Laravel\Prompts\text;

class AnimeController extends Controller
{
    public function index() 
    {
        $topAnimes = Http::get('https://api.jikan.moe/v4/top/anime', [
            'limit' => 5
        ])->json('data');

        $topAnimes = collect($topAnimes)->map(function ($anime) {
            $response = Http::post('https://graphql.anilist.co', [
                'query' => '
                    query ($malId: Int) {
                        Media(idMal: $malId, type: ANIME) {
                            bannerImage
                        }
                    }
                ',
                'variables' => ['malId' => $anime['mal_id']],
            ])->json();

            $anime['banner_image'] = $response['data']['Media']['bannerImage'] ?? null;

            return $anime;
        })->toArray();

        $trendingAnimes = Http::get('https://api.jikan.moe/v4/anime', [
            'order_by' => 'members',
            'sort'     => 'desc',
            'status'   => 'airing',
            'limit' => 12
        ])->json('data');

        $inSeasonAnimes = Http::get('https://api.jikan.moe/v4/seasons/now', [
            'limit' => 12
        ])->json('data');

        $popularAnimes = Http::get('https://api.jikan.moe/v4/top/anime', [
            'filter' => "bypopularity",
            'limit' => 12
        ])->json('data');

        $upcomingAnimes = Http::get('https://api.jikan.moe/v4/seasons/upcoming', [
            'order_by' => "members",
            'limit' => 12
        ])->json('data');

        return inertia("Anime/Index", [
            'topAnimes' => $topAnimes,
            'trendingAnimes' => $trendingAnimes,
            'inSeasonAnimes' => $inSeasonAnimes,
            'popularAnimes' => $popularAnimes,
            'upcomingAnimes' => $upcomingAnimes
        ]);
    }

    public function show($anime) 
    {
        $anime = Http::get("https://api.jikan.moe/v4/anime/{$anime}/full")->json('data');

        return inertia("Anime/Show", [
            'anime' => $anime,
        ]);
    }
}
