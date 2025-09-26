<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class RepositoryServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register() : void
{
    $this->app->bind(
        \App\Repositories\Post\PostInterface::class,
        \App\Repositories\Post\PostRepository::class
    );
}


    /**
     * Bootstrap services.
     */
    public function boot(): void
    {
        //
    }
}
