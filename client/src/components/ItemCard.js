import React from 'react';
import { Link } from 'react-router-dom';
import { getServerBaseURL } from '../api';

const ItemCard = ({ item, onApprove, onReject, showAdminButtons, onStatusChange, showStatusChange, currentUserId, hideImage, onClaim }) => {
    // Helper function to get image source URL
    const getImageSrc = (imageUrl) => {
        if (!imageUrl || imageUrl.trim() === '') return null;
        if (imageUrl.startsWith('http')) return imageUrl;
        
        const serverBase = getServerBaseURL();
        const path = imageUrl.startsWith('/') ? imageUrl : `/${imageUrl}`;
        const fullUrl = serverBase ? `${serverBase}${path}` : path;
        return fullUrl;
    };

    const imageSrc = getImageSrc(item.imageUrl || item.image);
    
    // Debug logging in development
    if (process.env.NODE_ENV === 'development' && imageSrc) {
        console.log('Image URL for item:', item.title, '->', imageSrc);
    }

    const getStatusBadgeStyle = (status) => {
        const baseStyle = {
            display: 'inline-block',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: '600',
            textTransform: 'capitalize',
            letterSpacing: '0.3px'
        };
        
        switch(status) {
            case 'approved':
                return {
                    ...baseStyle,
                    backgroundColor: '#d1fae5',
                    color: '#065f46',
                    border: '1px solid #6ee7b7'
                };
            case 'rejected':
                return {
                    ...baseStyle,
                    backgroundColor: '#fee2e2',
                    color: '#991b1b',
                    border: '1px solid #fca5a5'
                };
            default:
                return {
                    ...baseStyle,
                    backgroundColor: '#fef3c7',
                    color: '#92400e',
                    border: '1px solid #fcd34d'
                };
        }
    };

    return (
        <div className="item-card">
            <h3>{item.title}</h3>
            <p style={{ color: '#64748b', marginBottom: '12px' }}>{item.description}</p>
            <div style={{ 
                display: 'flex', 
                gap: '8px', 
                flexWrap: 'wrap', 
                marginBottom: '12px',
                alignItems: 'center'
            }}>
                <span style={{
                    display: 'inline-block',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    backgroundColor: item.kind === 'Lost' ? '#fef3c7' : '#dbeafe',
                    color: item.kind === 'Lost' ? '#92400e' : '#1e40af'
                }}>
                    {item.kind}
                </span>
                <span style={{
                    display: 'inline-block',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '0.8rem',
                    fontWeight: '600',
                    backgroundColor: '#f1f5f9',
                    color: '#475569'
                }}>
                    {item.category}
                </span>
            </div>
            <div style={{ marginBottom: '12px' }}>
                <label style={{ 
                    fontWeight: '600', 
                    marginRight: '8px',
                    color: '#475569',
                    fontSize: '0.9rem'
                }}>Status: </label>
                {showStatusChange && onStatusChange ? (
                    <select 
                        value={item.status}
                        onChange={(e) => onStatusChange(item._id, e.target.value)}
                        style={{
                            padding: '6px 12px',
                            borderRadius: '8px',
                            border: '1px solid #cbd5e1',
                            backgroundColor: 'white',
                            color: item.status === 'approved' ? '#065f46' : 
                                   item.status === 'rejected' ? '#991b1b' : '#92400e',
                            fontWeight: '600',
                            cursor: 'pointer',
                            fontSize: '0.85rem',
                            transition: 'all 0.2s ease'
                        }}
                    >
                        <option value="pending">Pending</option>
                        <option value="approved">Approved</option>
                        <option value="rejected">Rejected</option>
                    </select>
                ) : (
                    <span style={getStatusBadgeStyle(item.status)}>
                        {item.status}
                    </span>
                )}
            </div>
            { (item.createdBy?.name || item.user?.name) && (
                <p style={{ 
                    fontWeight: '600', 
                    color: '#475569', 
                    marginTop: '12px',
                    fontSize: '0.9rem'
                }}>
                    Reported By: {' '}
                    {item.createdBy?._id ? (
                        <Link 
                            to={`/user/${item.createdBy._id}`}
                            style={{ 
                                color: '#1976d2', 
                                textDecoration: 'none',
                                cursor: 'pointer',
                                fontWeight: '700',
                                transition: 'color 0.2s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.textDecoration = 'underline';
                                e.target.style.color = '#1565c0';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.textDecoration = 'none';
                                e.target.style.color = '#1976d2';
                            }}
                        >
                            {item.createdBy.name}
                        </Link>
                    ) : (
                        <span style={{ color: '#1976d2', fontWeight: '700' }}>
                            {item.createdBy?.name || item.user?.name}
                        </span>
                    )}
                </p>
            )}
            
            {/* Show claimed status */}
            {item.claimedBy && (
                <div style={{ 
                    marginTop: '12px',
                    padding: '10px 14px',
                    backgroundColor: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
                    background: '#dbeafe',
                    borderRadius: '10px',
                    border: '1px solid #93c5fd'
                }}>
                    <p style={{ 
                        fontWeight: '600', 
                        color: '#1e40af', 
                        margin: 0,
                        fontSize: '0.9rem'
                    }}>
                        ✓ Claimed by: <span style={{ fontWeight: '700' }}>{item.claimedBy.name || item.claimedBy}</span>
                        {item.claimedAt && (
                            <span style={{ 
                                fontSize: '0.85em', 
                                color: '#3b82f6', 
                                marginLeft: '8px',
                                display: 'block',
                                marginTop: '4px'
                            }}>
                                {new Date(item.claimedAt).toLocaleDateString()}
                            </span>
                        )}
                    </p>
                </div>
            )}

            {/* Display image if available and not hidden */}
            {imageSrc && hideImage !== true && (
                <div style={{
                    marginTop: '16px',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                    backgroundColor: '#f1f5f9'
                }}>
                    <img
                        src={imageSrc}
                        alt={item.title}
                        style={{
                            width: '100%',
                            height: '220px',
                            objectFit: 'cover',
                            display: 'block',
                            transition: 'transform 0.3s ease'
                        }}
                        onError={(e) => {
                            // Hide broken images
                            console.error('Image failed to load:', imageSrc);
                            e.target.style.display = 'none';
                        }}
                    />
                </div>
            )}

            {/* Claim button - show for approved items that aren't claimed and user is logged in */}
            {onClaim && item.status === 'approved' && !item.claimedBy && currentUserId && item.createdBy?._id?.toString() !== currentUserId?.toString() && (
                <div style={{ marginTop: '16px' }}>
                    <button 
                        onClick={() => onClaim(item._id)}
                        style={{ 
                            background: 'linear-gradient(135deg, #4CAF50 0%, #45a049 100%)',
                            color: 'white', 
                            padding: '12px 24px',
                            border: 'none',
                            borderRadius: '10px',
                            cursor: 'pointer',
                            fontWeight: '700',
                            fontSize: '0.95rem',
                            width: '100%',
                            boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)',
                            transition: 'all 0.2s ease',
                            textTransform: 'uppercase',
                            letterSpacing: '0.5px'
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.transform = 'translateY(-2px)';
                            e.target.style.boxShadow = '0 6px 16px rgba(76, 175, 80, 0.4)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.transform = 'translateY(0)';
                            e.target.style.boxShadow = '0 4px 12px rgba(76, 175, 80, 0.3)';
                        }}
                    >
                        ✓ Claim This Item
                    </button>
                </div>
            )}

            {/* Admin buttons */}
            {showAdminButtons && (
                <div style={{ marginTop: '10px' }}>
                    {item.status !== 'approved' && (
                        <button onClick={() => onApprove(item._id)}>Approve</button>
                    )}
                    {item.status !== 'rejected' && (
                        <button onClick={() => onReject(item._id)} style={{ backgroundColor: '#f44336', color: 'white', marginLeft: '10px' }}>Reject</button>
                    )}
                </div>
            )}
        </div>
    );
};

export default ItemCard;
