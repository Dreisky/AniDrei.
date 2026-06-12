<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;

use function Laravel\Prompts\text;

class HomeController extends Controller
{
    public function index() {
        $topAnimes = Http::get('https://api.jikan.moe/v4/top/anime', [
            'limit' => 25
        ])->json('data');

        return inertia("Home/Index", [
            'topAnimes' => $topAnimes
        ]);
    }
}
