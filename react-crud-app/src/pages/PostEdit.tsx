import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getPost, updatePost } from "../services/postService";


export function PostEdit() {

    const {id} = useParams();
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        if(id){
            getPost(id).then(res => {
                setTitle(res.data.title);
                setBody(res.data.body);
            })
        }
    }, [id]);

    const submit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!id) {
            console.error("No ID provided");
            return;
        }

        updatePost(id, {title: title, body: body}).then(()=>navigate("/"));
    }

    return (
        <div>
            <div className="p-3">
                <h1 className="text-2xl font-bold mb-4">Create Post</h1>

                <Link to={"/"}
                    className="mb-4 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded hover:bg-blue-800">
                    Back
                </Link>
            </div>

            <form onSubmit={submit} className="max-w-lg mx-auto p-6 bg-white rounded-lg shadow-md space-y-4">

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Title
                    </label>
                    <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter post title"
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Body
                    </label>
                    <textarea
                        value={body}
                        onChange={(e) => setBody(e.target.value)}
                        placeholder="Enter post body"
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                        rows={4}
                        required
                    />
                </div>

                <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                    Submit
                </button>
            </form>
        </div>
    )
}