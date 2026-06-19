<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

class AnimePageController extends Controller
{
    public function trending(Request $request, ?string $type = null) 
    {
        $page = $request->query('page', 1);

        $params = [
            'page' => $page,
            'order_by' => 'members',
            'sort'     => 'desc',
            'status'   => 'airing',
            'limit' => 24
        ];

        if($type) {
            $params['type'] = $type;
        }

        $response = Http::get('https://api.jikan.moe/v4/anime', $params)->json();

        return inertia('Anime/Trending', [
            'trendingAnimes' => $response['data'],
            'pagination' => $response['pagination'],
            'activeType' => $type ?? 'all'
        ]);
    }

    public function season(Request $request) 
    {
        $page = $request->query('page', 1);

        $response = Http::get('https://api.jikan.moe/v4/seasons/now', [
            'page' => $page,
            'limit' => 24
        ])->json();

        return inertia('Anime/Season', [
            'seasonAnimes' => $response['data'],
            'pagination' => $response['pagination']
        ]);
    }

    public function popular(Request $request) 
    {
        $page = $request->query('page', 1);

        $response = Http::get('https://api.jikan.moe/v4/top/anime', [
            'page' => $page,
            'filter' => "bypopularity",
            'limit' => 24
        ])->json();

        return inertia('Anime/Popular', [
            'popularAnimes' => $response['data'],
            'pagination' => $response['pagination']
        ]);
    }

    public function upcoming(Request $request) 
    {
        $page = $request->query('page', 1);

        $response = Http::get('https://api.jikan.moe/v4/seasons/upcoming', [
            'page' => $page,
            'order_by' => "members",
            'limit' => 24
        ])->json();

        return inertia('Anime/Upcoming', [
            'upcomingAnimes' => $response['data'],
            'pagination' => $response['pagination']
        ]);
    }
}
