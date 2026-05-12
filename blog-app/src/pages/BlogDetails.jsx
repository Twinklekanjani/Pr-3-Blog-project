import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBlog } from "../services/api";
import Loader from "../components/Loader";

const BlogDetails = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchBlog = async () => {
    try {
      const res = await getBlog(id);
      setBlog(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  if (loading) return <Loader />;

  if (!blog) {
    return (
      <div className="container">
        <h2>Blog Not Found</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <img
        src={blog.image}
        alt={blog.title}
        width="100%"
        height="400px"
        style={{ objectFit: "cover" }}
      />

      <h1>{blog.title}</h1>

      <p>
        <strong>Category:</strong> {blog.category}
      </p>

      <p>
        <strong>Author:</strong> {blog.author}
      </p>

      <p>
        <strong>Date:</strong> {blog.date}
      </p>

      <p>{blog.description}</p>
    </div>
  );
};

export default BlogDetails;