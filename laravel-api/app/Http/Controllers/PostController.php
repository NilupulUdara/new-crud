<?php

namespace App\Http\Controllers;

use App\Http\Requests\PostRequest;
use App\Repositories\Post\PostInterface;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class PostController extends Controller
{
    protected PostInterface $postInterface;

    public function __construct(PostInterface $postInterface)
    {
        $this->postInterface = $postInterface;
    }

    /**
     * Display a listing of the authenticated user's posts.
     */
    public function index(): JsonResponse
    {
        $user = Auth::user();

        $posts = $this->postInterface->getUserPosts($user->id);

        return response()->json($posts);
    }

    /**
     * Store a newly created post.
     */
    public function store(PostRequest $request): JsonResponse
    {
        $user = $request->user();
    if (!$user) {
        return response()->json(['message' => 'Unauthenticated'], 401);
    }
    $post = $this->postInterface->create([
        'title' => $request->title,
        'body' => $request->body,
        'user_id' => $user->id,
    ]);
    return response()->json($post, 201);
    }

    /**
     * Display the specified post.
     */
    public function show(int $id): JsonResponse
    {
        $post = $this->postInterface->find($id);

        if (!$post) {
            return response()->json(['message' => 'Post not found'], 404);
        }

        return response()->json($post);
    }

    /**
     * Update the specified post.
     */
    public function update(PostRequest $request, int $id): JsonResponse
    {
        $post = $this->postInterface->find($id);

        if (!$post) {
            return response()->json(['message' => 'Post not found'], 404);
        }

        $updated = $this->postInterface->update($id, [
            'title' => $request->title,
            'body' => $request->body,
        ]);

        return response()->json($updated);
    }

    /**
     * Remove the specified post.
     */
    public function destroy(int $id): JsonResponse
    {
        $post = $this->postInterface->find($id);

        if (!$post) {
            return response()->json(['message' => 'Post not found'], 404);
        }

        $this->postInterface->delete($id);

        return response()->json(['message' => 'Post deleted']);
    }
}
