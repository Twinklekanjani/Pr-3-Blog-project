import React, { useEffect, useState } from "react";
import { getBlogs, deleteBlog } from "../services/api";
import BlogCard from "../components/BlogCard";
import Loader from "../components/Loader";

const Dashboard = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      const res = await getBlogs();
      setBlogs(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this blog?"
    );

    if (confirmDelete) {
      await deleteBlog(id);
      fetchBlogs();
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="container">
      <h1>Dashboard</h1>

      <h3>Total Blogs: {blogs.length}</h3>

      {blogs.length === 0 ? (
        <h2>No Blogs Available</h2>
      ) : (
        blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onDelete={handleDelete}
          />
        ))
      )}
    </div>
  );
};

export default Dashboard;