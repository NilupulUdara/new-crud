<?php

namespace App\Repositories\Post;

use App\Repositories\EloquentRepositoryInterface;

interface PostInterface extends EloquentRepositoryInterface
{
    // Example: you can add custom methods for posts
    public function getUserPosts($userId);
}
