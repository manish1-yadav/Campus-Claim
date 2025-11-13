import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchUserItems, claimItem } from "../api";
import ItemCard from "../components/ItemCard";

const UserItemsPage = () => {
	const { userId } = useParams();
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [userName, setUserName] = useState("");
	const [activeTab, setActiveTab] = useState("All"); // All, Lost, Found

	useEffect(() => {
		const getItems = async () => {
			try {
				setLoading(true);
				const res = await fetchUserItems(userId);
				setItems(res.data || []);
				// Get user name from first item if available
				if (res.data && res.data.length > 0 && res.data[0].createdBy) {
					setUserName(res.data[0].createdBy.name);
				}
			} catch (err) {
				setError(err?.response?.data?.message || "Unable to load items.");
			} finally {
				setLoading(false);
			}
		};
		if (userId) {
			getItems();
		}
	}, [userId]);

	// Filter items based on active tab
	const filteredItems = activeTab === "All" 
		? items 
		: items.filter(item => item.kind === activeTab);

	const lostCount = items.filter(item => item.kind === "Lost").length;
	const foundCount = items.filter(item => item.kind === "Found").length;
	const user = JSON.parse(localStorage.getItem("user") || "null");
	const token = localStorage.getItem("token");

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
			<h1 style={{ textAlign: "center", marginBottom: "10px" }}>
				{userName ? `${userName}'s Items` : "User Items"}
			</h1>
			{userName && (
				<p style={{ textAlign: "center", color: "#666", marginBottom: "20px" }}>
					All items reported by {userName}
				</p>
			)}

			{/* Tabs for Lost/Found */}
			<div style={{ 
				display: "flex", 
				justifyContent: "center", 
				gap: "10px", 
				marginBottom: "30px",
				flexWrap: "wrap"
			}}>
				<button
					onClick={() => setActiveTab("All")}
					style={{
						padding: "10px 20px",
						border: "none",
						borderRadius: "5px",
						backgroundColor: activeTab === "All" ? "#4CAF50" : "#e0e0e0",
						color: activeTab === "All" ? "white" : "#333",
						cursor: "pointer",
						fontWeight: "bold",
						fontSize: "16px"
					}}
				>
					All ({items.length})
				</button>
				<button
					onClick={() => setActiveTab("Lost")}
					style={{
						padding: "10px 20px",
						border: "none",
						borderRadius: "5px",
						backgroundColor: activeTab === "Lost" ? "#ff9800" : "#e0e0e0",
						color: activeTab === "Lost" ? "white" : "#333",
						cursor: "pointer",
						fontWeight: "bold",
						fontSize: "16px"
					}}
				>
					Lost Items ({lostCount})
				</button>
				<button
					onClick={() => setActiveTab("Found")}
					style={{
						padding: "10px 20px",
						border: "none",
						borderRadius: "5px",
						backgroundColor: activeTab === "Found" ? "#2196F3" : "#e0e0e0",
						color: activeTab === "Found" ? "white" : "#333",
						cursor: "pointer",
						fontWeight: "bold",
						fontSize: "16px"
					}}
				>
					Found Items ({foundCount})
				</button>
			</div>

			{loading && <p style={{ textAlign: "center" }}>Loading items...</p>}
			{error && !loading && (
				<p style={{ textAlign: "center", color: "red" }}>{error}</p>
			)}
			{!loading && !error && (
				<>
					{filteredItems.length === 0 ? (
						<p style={{ textAlign: "center", fontSize: "18px", color: "#666" }}>
							{userName 
								? `${userName} hasn't reported any ${activeTab === "All" ? "" : activeTab.toLowerCase()} items yet.` 
								: "No items found."}
						</p>
					) : (
						<>
							<h2 style={{ 
								textAlign: "center", 
								marginBottom: "20px",
								color: activeTab === "Lost" ? "#ff9800" : activeTab === "Found" ? "#2196F3" : "#333"
							}}>
								{activeTab === "All" ? "All Items" : `${activeTab} Items`} ({filteredItems.length})
							</h2>
							<div className="item-grid">
								{filteredItems.map((item) => (
									<ItemCard 
										key={item._id} 
										item={item}
										currentUserId={user?.id}
										onClaim={handleClaim}
									/>
								))}
							</div>
						</>
					)}
				</>
			)}
		</div>
	);
};

export default UserItemsPage;

