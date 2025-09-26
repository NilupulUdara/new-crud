import { useEffect, useState } from "react"
import { deletePost, getPosts } from "../services/postService";
import { logoutUser } from "../services/userService"; // import logout
import type { Post } from "../types/Post";
import { Link, useNavigate } from "react-router-dom";

export function PostList() {

    const [posts, setPosts] = useState<Post[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        getPosts().then(res => setPosts(res.data));
    }, []); 

    const handleDelete = (id: number | string) => {
        if (confirm("Are you sure?")) {
            deletePost(id).then(() => {
                setPosts(posts.filter(p => p.id !== id));
            });
        }
    }

    const handleLogout = async () => {
        try {
            await logoutUser();           
            localStorage.removeItem("token"); 
            navigate("/login");           
        } catch (err) {
            console.error("Logout failed", err);
        }
    }

    return (
        <div>
            <div className="p-3 flex justify-between items-center">
                <h1 className="text-2xl font-bold mb-4">CRUD App</h1>

                <div className="space-x-2">
                    <Link to={"/create"}
                        className="mb-4 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded hover:bg-blue-800">
                        Create
                    </Link>

                    <button onClick={handleLogout}
                        className="mb-4 px-4 py-2 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-700">
                        Logout
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto mt-4">
                <table className="w-full text-sm text-left text-gray-700 border border-gray-200 rounded-lg">
                    <thead className="text-xs uppercase bg-gray-50 text-gray-700">
                        <tr>
                            <th scope="col" className="px-6 py-3">ID</th>
                            <th scope="col" className="px-6 py-3">Title</th>
                            <th scope="col" className="px-6 py-3">Body</th>
                            <th scope="col" className="px-6 py-3 w-52">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {posts.map(post =>
                            <tr key={post.id} className="odd:bg-white even:bg-gray-50 border-b border-gray-200">
                                <td className="px-6 py-2 font-medium text-gray-900">{post.id}</td>
                                <td className="px-6 py-2">{post.title}</td>
                                <td className="px-6 py-2">{post.body}</td>
                                <td className="px-6 py-2 space-x-2">
                                    <Link to={`/edit/${post.id}`}
                                        className="cursor-pointer px-3 py-2 text-xs font-medium text-white bg-green-600 rounded hover:bg-green-700">
                                        Edit
                                    </Link>
                                    <Link to={`/show/${post.id}`}
                                        className="cursor-pointer px-3 py-2 text-xs font-medium text-white bg-indigo-600 rounded hover:bg-indigo-700">
                                        Show
                                    </Link>
                                    <button onClick={() => handleDelete(post.id)}
                                        className="cursor-pointer px-3 py-2 text-xs font-medium text-white bg-red-600 rounded hover:bg-red-700">
                                        Delete
                                    </button>

                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
