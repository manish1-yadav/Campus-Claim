import React, { useEffect, useMemo, useState } from "react";
import { fetchItems, fetchMyItems, updateItemStatus, claimItem } from "../api";
import ItemCard from "../components/ItemCard";

const Home = () => {
	const [items, setItems] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const user = JSON.parse(localStorage.getItem("user") || "null");
	const token = localStorage.getItem("token");

	useEffect(() => {
		const getItems = async () => {
			try {
				setLoading(true);
				setError("");
				// Check if user and token exist in localStorage (fresh check)
				const currentUser = JSON.parse(localStorage.getItem("user") || "null");
				const currentToken = localStorage.getItem("token");
				
				if (currentUser && currentToken) {
					// If user is logged in, fetch approved Lost items that can be claimed
					try {
						const res = await fetchItems({ kind: "Lost" });
						// Filter to show only approved Lost items that are not claimed and not created by the user
						const claimableItems = (res.data || []).filter(item => 
							item.kind === "Lost" && 
							item.status === "approved" && 
							!item.claimedBy &&
							item.createdBy?._id?.toString() !== currentUser.id?.toString()
						);
						setItems(claimableItems);
						if (claimableItems.length === 0) {
							console.log('No claimable lost items found');
						}
					} catch (err) {
						console.error('Error fetching claimable items:', err);
						// If 401 (unauthorized), user might have logged out, fetch public Lost items
						if (err?.response?.status === 401) {
							const publicRes = await fetchItems();
							// Filter to show only Lost items for public view
							const lostItems = (publicRes.data || []).filter(item => item.kind === "Lost");
							setItems(lostItems);
						} else {
							throw err;
						}
					}
				} else {
					// If not logged in, show public approved Lost items
					const res = await fetchItems();
					// Filter to show only Lost items
					const lostItems = (res.data || []).filter(item => item.kind === "Lost");
					setItems(lostItems);
				}
			} catch (err) {
				// Only show error if it's not a 401 (which we handle gracefully)
				if (err?.response?.status !== 401) {
					setError(err?.response?.data?.message || "Unable to load items right now.");
				} else {
					// For 401, just fetch public Lost items
					try {
						const res = await fetchItems();
						// Filter to show only Lost items
						const lostItems = (res.data || []).filter(item => item.kind === "Lost");
						setItems(lostItems);
					} catch (fetchErr) {
						setError("Unable to load items right now.");
					}
				}
			} finally {
				setLoading(false);
			}
		};
		getItems();
	}, [user, token]);

	const handleStatusChange = async (id, newStatus) => {
		try {
			const currentToken = localStorage.getItem("token");
			if (!currentToken) {
				alert('Please login to update item status');
				return;
			}
			await updateItemStatus(id, newStatus, currentToken);
			setItems(items.map(item => item._id === id ? { ...item, status: newStatus } : item));
		} catch (err) {
			if (err?.response?.status === 401) {
				alert('Session expired. Please login again.');
				localStorage.removeItem('token');
				localStorage.removeItem('user');
				window.location.href = '/login';
			} else {
				alert(err?.response?.data?.message || 'Failed to update status');
			}
		}
	};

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

	const stats = useMemo(() => {
		// Count Lost and Found items
		const lostCount = items.filter(item => item.kind === "Lost").length;
		const foundCount = items.filter(item => item.kind === "Found").length;
		return {
			total: items.length,
			lost: lostCount,
			found: foundCount,
		};
	}, [items]);

	return (
		<div className="home-page">
			<section className="hero-section">
				<div className="hero-content">
					<h1>Campus Claim</h1>
					<p>
						One place to report, track, and recover belongings around campus. Browse recently
						approved items or share what you have found.
					</p>
					<div className="hero-stats">
						<div className="stat-card">
							<span className="stat-number">{stats.lost}</span>
							<span className="stat-label">Lost Items</span>
						</div>
						{user && stats.found > 0 && (
							<div className="stat-card">
								<span className="stat-number">{stats.found}</span>
								<span className="stat-label">Found Items</span>
							</div>
						)}
					</div>
				</div>
			</section>

			<section className="items-section">
				<header className="items-header">
					<div>
						<h2>{user ? "Lost Items Available to Claim" : "Lost Items"}</h2>
						<p>{user ? "Approved lost items that you can claim. These are items reported by others that match items you may have lost." : "Lost items that have been verified by admins and are ready to be claimed."}</p>
					</div>
				</header>

				{loading && <p className="status-text loading">Loading items...</p>}
				{error && !loading && <p className="status-text error">{error}</p>}
				{!loading && !error && (
					<div className="item-grid">
						{items.length === 0 ? (
							<p className="status-text">{user ? "No lost items available to claim at the moment. Check back soon!" : "No lost items yet. Check back soon!"}</p>
						) : (
							items.map((item) => (
								<ItemCard 
									key={item._id} 
									item={item}
									showStatusChange={false}
									onStatusChange={handleStatusChange}
									currentUserId={user?.id}
									onClaim={handleClaim}
								/>
							))
						)}
					</div>
				)}
			</section>
		</div>
	);
};

export default Home;
