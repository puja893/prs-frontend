import React from 'react';

const ReviewList = ({ reviews, onDelete, onEdit }) => {
    const total = reviews.length;
    const avg = total > 0 
        ? (reviews.reduce((acc, item) => acc + item.rating, 0) / total).toFixed(1) 
        : 0;

    return (
        <div style={styles.card}>
            {}
            <div style={styles.sleekBlueBox}>
                <div style={styles.boxContent}>
                    <span style={styles.boxLabel}>Average Rating</span>
                    <span style={styles.mainScore}>⭐ {avg} <small style={styles.smallText}>/ 5.0</small></span>
                    <span style={styles.countBadge}>{total} Total Reviews</span>
                </div>
            </div>

            <table style={styles.table}>
                <thead>
                    <tr style={styles.thead}>
                        <th style={styles.th}>Product ID</th>
                        <th style={styles.th}>User</th>
                        <th style={styles.th}>Rating</th>
                        <th style={styles.th}>Review</th>
                        <th style={styles.th}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {reviews.map((r) => (
                        <tr key={r.review_id} style={styles.tr}>
                            <td style={styles.td}><strong style={styles.idText}>{r.product_id}</strong></td>
                            <td style={styles.td}>{r.username}</td>
                            <td style={styles.td}>⭐ {r.rating}</td>
                            <td style={styles.td}>{r.review_text}</td>
                            <td style={styles.td}>
                                <button onClick={() => onEdit(r)} style={styles.editBtn}>Edit</button>
                                <button onClick={() => onDelete(r.review_id)} style={styles.delBtn}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

const styles = {
    card: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' },
    sleekBlueBox: { 
        background: 'linear-gradient(90deg, #4f46e5 0%, #3b82f6 100%)',
        color: 'white', 
        padding: '12px 25px', 
        borderRadius: '10px', 
        marginBottom: '20px',
        boxShadow: '0 4px 10px rgba(79, 70, 229, 0.2)'
    },
    boxContent: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    boxLabel: { fontSize: '14px', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px' },
    mainScore: { fontSize: '24px', fontWeight: 'bold' },
    smallText: { fontSize: '14px', opacity: 0.8, fontWeight: 'normal' },
    countBadge: { fontSize: '12px', background: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px' },
    
    table: { width: '100%', borderCollapse: 'collapse' },
    thead: { borderBottom: '2px solid #f1f5f9', textAlign: 'left' },
    th: { padding: '12px', color: '#64748b', fontSize: '12px', fontWeight: 'bold' },
    td: { padding: '12px', fontSize: '13px' },
    idText: { color: '#4f46e5' },
    tr: { borderBottom: '1px solid #f8fafc' },
    editBtn: { background: '#f0f9ff', color: '#0369a1', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer', marginRight: '5px' },
    delBtn: { background: '#fff1f2', color: '#be123c', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }
};

export default ReviewList;