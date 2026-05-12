import React, { useEffect, useState } from "react";
import { getBlogs } from "../services/api";
import BlogCard from "../components/BlogCard";
import Loader from "../components/Loader";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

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

  useEffect(() => {
    fetchBlogs();
  }, []);

  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <Loader />;

  return (
    <div className="container">
      <h1>All Blogs</h1>

      <input
        type="text"
        placeholder="Search by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <br /><br />

      {filteredBlogs.length === 0 ? (
        <h2>No Blogs Found</h2>
      ) : (
        filteredBlogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
          />
        ))
      )}
    </div>
  );
};

export default Home;