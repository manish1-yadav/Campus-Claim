import React, { useState } from "react";
import { addItem } from "../api";
import { useNavigate } from "react-router-dom";

const ReportItem = ({ status }) => {
	const [title, setTitle] = useState("");
	const [description, setDescription] = useState("");
	const [category, setCategory] = useState("Other");
	const [image, setImage] = useState(null);
	const navigate = useNavigate();
	const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
		e.preventDefault();
		if (!token) return alert("Login first");
		const kind = status === "lost" ? "Lost" : "Found";
		const form = new FormData();
		form.append("title", title);
		form.append("description", description);
		form.append("category", category);
		form.append("kind", kind);
		if (image) form.append("image", image);
		try {
			await addItem(form, token);
			alert(`${kind} item reported successfully!`);
			navigate("/");
		} catch (err) {
			alert(err?.response?.data?.message || "Failed to submit");
		}
  };

  return (
    <div>
      <h1>Report {status} Item</h1>
      <form onSubmit={handleSubmit} noValidate>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="ID Card">ID Card</option>
          <option value="Book">Book</option>
          <option value="Notebook">Notebook</option>
          <option value="Gadget">Gadget</option>
          <option value="Other">Other</option>
        </select>
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export const ReportLost = () => <ReportItem status="lost" />;
export const ReportFound = () => <ReportItem status="found" />;
