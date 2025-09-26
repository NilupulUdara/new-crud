import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPost } from "../services/postService";


export function PostShow() {

    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    useEffect(() => {
        if (id) {
            getPost(id).then(res => {
                setTitle(res.data.title);
                setBody(res.data.body);
            })
        }
    }, [id]);


    return (
        <div>
            <div className="p-3">
                <h1 className="text-2xl font-bold mb-4">Show Post</h1>

                <Link to={"/"}
                    className="mb-4 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded hover:bg-blue-800">
                    Back
                </Link>
            </div>

            <div>
                <p><strong>Title:</strong>{title}</p>
                <p><strong>Body:</strong>{title}</p>
            </div>
        </div>
    )
}