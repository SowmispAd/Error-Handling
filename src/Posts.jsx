import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const API = "http://localhost:5000/api/posts";

function Posts() {

  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");

  const fetchPosts = async () => {

    try {

      const res = await fetch(API);

      const data = await res.json();

      setPosts(data);

    } catch (error) {

      toast.error("Failed to load posts");

    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async () => {

    try {

      const res = await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ title })
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success("Post created");

      setTitle("");

      fetchPosts();

    } catch (error) {

      toast.error(error.message);

    }
  };

  const deletePost = async (id) => {

    try {

      const res = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message);

      toast.success("Post deleted");

      fetchPosts();

    } catch (error) {

      toast.error(error.message);

    }
  };

  return (

    <div>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter title"
      />

      <button onClick={createPost}>
        Add Post
      </button>

      <ul>

        {posts.map((post) => (

          <li key={post.id}>

            {post.title}

            <button onClick={() => deletePost(post.id)}>
              Delete completely
            </button>

          </li>

        ))}

      </ul>

    </div>

  );
}

export default Posts;
