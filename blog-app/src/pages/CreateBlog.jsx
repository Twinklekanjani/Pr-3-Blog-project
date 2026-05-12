import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createBlog } from "../services/api";

const CreateBlog = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    author: "",
    image: "",
    date: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createBlog(form);

    alert("Blog Created Successfully");
    navigate("/");
  };

  return (
    <div className="container">
      <h2>Create Blog</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="title"
          placeholder="Enter Blog Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <br /><br />

        <textarea
          name="description"
          placeholder="Enter Blog Description"
          value={form.description}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="category"
          placeholder="Enter Category"
          value={form.category}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="author"
          placeholder="Enter Author Name"
          value={form.author}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="text"
          name="image"
          placeholder="Enter Image URL"
          value={form.image}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit">Create Blog</button>
      </form>
    </div>
  );
};

export default CreateBlog;