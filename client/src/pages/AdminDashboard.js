import React, { useEffect, useState } from 'react';
import { fetchAllItems, approveItem, rejectItem, updateItemStatus } from '../api';
import ItemCard from '../components/ItemCard';

const AdminDashboard = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [kindFilter, setKindFilter] = useState('Lost');
    const [statusFilter, setStatusFilter] = useState('All');
    const token = localStorage.getItem('token');

    useEffect(() => {
        const getItems = async () => {
            try {
                setLoading(true);
                setError('');
                const currentToken = localStorage.getItem("token");
                if (!currentToken) {
                    // If no token, redirect to login
                    window.location.href = '/admin-login';
                    return;
                }
                const res = await fetchAllItems(currentToken);
                setItems(res.data || []);
            } catch (err) {
                // If 401, user logged out, redirect to login
                if (err?.response?.status === 401) {
                    localStorage.removeItem('token');
                    localStorage.removeItem('user');
                    window.location.href = '/admin-login';
                } else {
                    setError(err?.response?.data?.message || 'Failed to load items');
                    console.error('Error fetching items:', err);
                }
            } finally {
                setLoading(false);
            }
        };
        getItems();
    }, [token]);

    const handleApprove = async (id) => {
        try {
            const currentToken = localStorage.getItem("token");
            if (!currentToken) {
                window.location.href = '/admin-login';
                return;
            }
            await approveItem(id, currentToken);
            setItems(items.map(item => item._id === id ? { ...item, status: 'approved' } : item));
        } catch (err) {
            if (err?.response?.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = '/admin-login';
            } else {
                alert(err?.response?.data?.message || 'Failed to approve item');
            }
        }
    };

    const handleReject = async (id) => {
        try {
            const currentToken = localStorage.getItem("token");
            if (!currentToken) {
                window.location.href = '/admin-login';
                return;
            }
            await rejectItem(id, currentToken);
            setItems(items.map(item => item._id === id ? { ...item, status: 'rejected' } : item));
        } catch (err) {
            if (err?.response?.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = '/admin-login';
            } else {
                alert(err?.response?.data?.message || 'Failed to reject item');
            }
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            const currentToken = localStorage.getItem("token");
            if (!currentToken) {
                window.location.href = '/admin-login';
                return;
            }
            await updateItemStatus(id, newStatus, currentToken);
            setItems(items.map(item => item._id === id ? { ...item, status: newStatus } : item));
        } catch (err) {
            if (err?.response?.status === 401) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                window.location.href = '/admin-login';
            } else {
                alert(err?.response?.data?.message || 'Failed to update status');
            }
        }
    };

    // Filter items based on kind and status
    const filteredItems = items.filter(item => {
        const kindMatch = kindFilter === 'All' ? true : item.kind === kindFilter;
        const statusMatch = statusFilter === 'All' ? true : item.status === statusFilter;
        return kindMatch && statusMatch;
    });

    return (
        <div style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '30px' }}>Admin Dashboard</h1>
            
            {/* Filters */}
            <div style={{ 
                display: 'flex', 
                gap: '15px', 
                marginBottom: '20px', 
                justifyContent: 'center',
                flexWrap: 'wrap',
                alignItems: 'center'
            }}>
                <div>
                    <label style={{ marginRight: '8px', fontWeight: 'bold' }}>Type: </label>
                    <select 
                        value={kindFilter} 
                        onChange={e => setKindFilter(e.target.value)}
                        style={{ 
                            padding: '8px 15px', 
                            borderRadius: '5px', 
                            border: '1px solid #ccc',
                            fontSize: '14px',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="All">All Types</option>
                        <option value="Lost">Lost Items</option>
                        <option value="Found">Found Items</option>
                    </select>
                </div>
                <div>
                    <label style={{ marginRight: '8px', fontWeight: 'bold' }}>Status: </label>
                    <select 
                        value={statusFilter} 
                        onChange={e => setStatusFilter(e.target.value)}
                        style={{ 
                            padding: '8px 15px', 
                            borderRadius: '5px', 
                            border: '1px solid #ccc',
                            fontSize: '14px',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="All">All Status</option>
                        <option value="pending">Pending</option>
                        <option value="approved">Approved (Success)</option>
                        <option value="rejected">Rejected</option>
                    </select>
                </div>
            </div>


            {/* Loading State */}
            {loading && (
                <div style={{ 
                    textAlign: 'center', 
                    padding: '40px',
                    fontSize: '18px',
                    color: '#666'
                }}>
                    Loading items...
                </div>
            )}

            {/* Error State */}
            {error && !loading && (
                <div style={{ 
                    textAlign: 'center', 
                    padding: '40px',
                    fontSize: '18px',
                    color: '#f44336'
                }}>
                    {error}
                </div>
            )}

            {/* Items Grid */}
            {!loading && !error && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center' }}>
                    {filteredItems.length === 0 ? (
                        <p style={{ 
                            textAlign: 'center', 
                            fontSize: '18px', 
                            color: '#666',
                            padding: '40px'
                        }}>
                            No items found matching the selected filters.
                        </p>
                    ) : (
                        filteredItems.map(item => (
                            <ItemCard
                                key={item._id}
                                item={item}
                                onApprove={handleApprove}
                                onReject={handleReject}
                                showAdminButtons={true}
                                showStatusChange={true}
                                onStatusChange={handleStatusChange}
                            />
                        ))
                    )}
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
