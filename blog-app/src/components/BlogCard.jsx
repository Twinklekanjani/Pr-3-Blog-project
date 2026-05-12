import React from "react";
import { Link } from "react-router-dom";

const BlogCard = ({ blog, onDelete }) => {
  return (
    <div className="card">
      <img
        src={blog.image}
        alt={blog.title}
        width="100%"
        height="200px"
        style={{ objectFit: "cover" }}
      />

      <h2>{blog.title}</h2>

      <p>{blog.description.substring(0, 100)}...</p>

      <p>
        <strong>Category:</strong> {blog.category}
      </p>

      <p>
        <strong>Author:</strong> {blog.author}
      </p>

      <p>
        <strong>Date:</strong> {blog.date}
      </p>

      <Link to={`/blog/${blog.id}`}>
        <button>Read More</button>
      </Link>

      {onDelete && (
        <>
          <button onClick={() => onDelete(blog.id)}>
            Delete
          </button>

          <Link to={`/edit/${blog.id}`}>
            <button>Edit</button>
          </Link>
        </>
      )}
    </div>
  );
};

export default BlogCard;