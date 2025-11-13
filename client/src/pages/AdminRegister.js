import React, { useState } from "react";
import { registerAdmin } from "../api";
import { useNavigate } from "react-router-dom";

const AdminRegister = () => {
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [adminCode, setAdminCode] = useState("");
	const [loading, setLoading] = useState(false);
	const navigate = useNavigate();

	const handleRegister = async (e) => {
		e.preventDefault();
		setLoading(true);
		try {
			const res = await registerAdmin({ name, email, password, adminCode });
			alert(res?.data?.message || "Admin registration successful!");
			setName(""); setEmail(""); setPassword(""); setAdminCode("");
			navigate("/admin-login");
		} catch (err) {
			alert(err?.response?.data?.message || "Registration failed");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div style={{ maxWidth: "400px", margin: "50px auto" }}>
			<h1>Admin Register</h1>
			<form onSubmit={handleRegister}>
				<input type="text" placeholder="Name" value={name} onChange={e => setName(e.target.value)} required />
				<input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
				<input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
				<input type="text" placeholder="Admin Code" value={adminCode} onChange={e => setAdminCode(e.target.value)} required />
				<button type="submit" disabled={loading}>{loading ? "Registering..." : "Register"}</button>
			</form>
		</div>
	);
};

export default AdminRegister;


