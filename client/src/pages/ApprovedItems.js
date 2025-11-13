import React, { useEffect, useState } from "react";
import { fetchItems, claimItem } from "../api";
import ItemCard from "../components/ItemCard";

const ApprovedItems = () => {
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const user = JSON.parse(localStorage.getItem("user") || "null");
	const token = localStorage.getItem("token");

	useEffect(() => {
		const load = async () => {
			try {
				const res = await fetchItems();
				setItems(res.data || []);
			} catch (err) {
				setError(err?.response?.data?.message || "Failed to load items");
			} finally {
				setLoading(false);
			}
		};
		load();
	}, []);

	const handleClaim = async (id) => {
		try {
			const currentToken = localStorage.getItem("token");
			if (!currentToken) {
				alert('Please login to claim items');
				window.location.href = '/login';
				return;
			}
			const res = await claimItem(id, currentToken);
			// Update the item in the list with claimed information
			setItems(items.map(item => 
				item._id === id 
					? { ...item, claimedBy: res.data.claimedBy, claimedAt: res.data.claimedAt }
					: item
			));
			alert('Item claimed successfully!');
		} catch (err) {
			if (err?.response?.status === 401) {
				alert('Session expired. Please login again.');
				localStorage.removeItem('token');
				localStorage.removeItem('user');
				window.location.href = '/login';
			} else {
				alert(err?.response?.data?.message || 'Failed to claim item');
			}
		}
	};

	if (loading) return <p style={{ textAlign: "center" }}>Loading approved items...</p>;
	if (error) return <p style={{ color: "red", textAlign: "center" }}>{error}</p>;

	return (
		<div>
			<h1>Approved Items</h1>
			{items.length === 0 ? (
				<p>No approved items yet.</p>
			) : (
				<div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
					{items.map((item) => (
						<ItemCard 
							key={item._id} 
							item={item}
							currentUserId={user?.id}
							onClaim={handleClaim}
						/>
					))}
				</div>
			)}
		</div>
	);
};

export default ApprovedItems;


