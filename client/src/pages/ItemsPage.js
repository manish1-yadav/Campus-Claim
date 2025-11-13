import React, { useEffect, useState } from "react";
import { fetchItems, claimItem } from "../api";
import ItemCard from "../components/ItemCard";

const ItemsPage = () => {
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [categoryFilter, setCategoryFilter] = useState("All");
	const [kindFilter, setKindFilter] = useState("All");
	const user = JSON.parse(localStorage.getItem("user") || "null");
	const token = localStorage.getItem("token");

	useEffect(() => {
		const getItems = async () => {
			try {
				setLoading(true);
				setError("");
				// Build query params
				const params = {};
				if (categoryFilter !== "All") params.category = categoryFilter;
				if (kindFilter !== "All") params.kind = kindFilter;
				
				// Use fetchItems with query params
				const res = await fetchItems(Object.keys(params).length > 0 ? params : undefined);
				setItems(res.data || []);
			} catch (err) {
				setError(err?.response?.data?.message || "Unable to load items right now.");
			} finally {
				setLoading(false);
			}
		};
		getItems();
	}, [categoryFilter, kindFilter]);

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

	return (
		<div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
			<h1 style={{ textAlign: "center", marginBottom: "30px" }}>All Approved Items</h1>
			
			{/* Filters */}
			<div style={{ 
				display: "flex", 
				gap: "15px", 
				marginBottom: "20px", 
				justifyContent: "center",
				flexWrap: "wrap"
			}}>
				<div>
					<label style={{ marginRight: "8px", fontWeight: "bold" }}>Category: </label>
					<select 
						value={categoryFilter} 
						onChange={(e) => setCategoryFilter(e.target.value)}
						style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
					>
						<option value="All">All</option>
						<option value="ID Card">ID Card</option>
						<option value="Book">Book</option>
						<option value="Notebook">Notebook</option>
						<option value="Gadget">Gadget</option>
						<option value="Other">Other</option>
					</select>
				</div>
				<div>
					<label style={{ marginRight: "8px", fontWeight: "bold" }}>Type: </label>
					<select 
						value={kindFilter} 
						onChange={(e) => setKindFilter(e.target.value)}
						style={{ padding: "8px", borderRadius: "5px", border: "1px solid #ccc" }}
					>
						<option value="All">All</option>
						<option value="Lost">Lost</option>
						<option value="Found">Found</option>
					</select>
				</div>
			</div>

			{loading && <p style={{ textAlign: "center" }}>Loading items...</p>}
			{error && !loading && <p style={{ textAlign: "center", color: "red" }}>{error}</p>}
			{!loading && !error && (
				<div className="item-grid">
					{items.length === 0 ? (
						<p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>
							No items found. Try adjusting your filters.
						</p>
					) : (
						items.map((item) => (
							<ItemCard 
								key={item._id} 
								item={item}
								currentUserId={user?.id}
								onClaim={handleClaim}
							/>
						))
					)}
				</div>
			)}
		</div>
	);
};

export default ItemsPage;

