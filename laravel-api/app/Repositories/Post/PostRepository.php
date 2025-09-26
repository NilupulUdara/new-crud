<?php

namespace App\Repositories\Post;
use App\Models\Post;
use App\Repositories\BaseRepository;
class PostRepository extends BaseRepository implements PostInterface
{
    public function __construct(Post $model)
    {
        parent::__construct($model);
    }
    public function getUserPosts($userId)
    {
        return $this->model->where('user_id', $userId)->get();
    }
}