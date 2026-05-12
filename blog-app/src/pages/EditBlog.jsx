import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBlog, updateBlog } from "../services/api";
import Loader from "../components/Loader";

const EditBlog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    category: "",
    author: "",
    image: "",
    date: "",
  });

  const [loading, setLoading] = useState(true);

  const fetchBlog = async () => {
    try {
      const res = await getBlog(id);
      setForm(res.data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlog();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await updateBlog(id, form);

    alert("Blog Updated Successfully");
    navigate("/dashboard");
  };

  if (loading) return <Loader />;

  return (
    <div className="container">
      <h2>Edit Blog</h2>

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

        <button type="submit">Update Blog</button>
      </form>
    </div>
  );
};

export default EditBlog;