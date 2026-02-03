import React, { useState, useEffect } from 'react';

const ReviewForm = ({ onSubmit, editingData, onCancel }) => {
    const [formData, setFormData] = useState({ product_id: '', username: '', rating: 5, review_text: '' });

    useEffect(() => {
        if (editingData) setFormData(editingData);
        else setFormData({ product_id: '', username: '', rating: 5, review_text: '' });
    }, [editingData]);

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);
        if (!editingData) setFormData({ product_id: '', username: '', rating: 5, review_text: '' });
    };

    return (
        <form onSubmit={handleSubmit} style={styles.formCard}>
            <h3 style={{ margin: '0 0 15px 0', color: '#1e293b' }}>{editingData ? '✏️ Edit Review' : '📝 Write a Review'}</h3>
            <div style={styles.row}>
                {/* Clean placeholder without brackets */}
                <input 
                    style={styles.input} 
                    placeholder="Product ID" 
                    value={formData.product_id} 
                    onChange={(e)=>setFormData({...formData, product_id: e.target.value})} 
                    required 
                    disabled={!!editingData} 
                />
                <input 
                    style={styles.input} 
                    placeholder="Username" 
                    value={formData.username} 
                    onChange={(e)=>setFormData({...formData, username: e.target.value})} 
                    required 
                    disabled={!!editingData} 
                />
            </div>
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
                {[1,2,3,4,5].map(s => (
                    <span key={s} onClick={()=>setFormData({...formData, rating: s})} style={{ fontSize: '30px', cursor: 'pointer', color: s <= formData.rating ? '#facc15' : '#e2e8f0' }}>★</span>
                ))}
            </div>
            <textarea style={styles.area} placeholder="Write your thoughts..." value={formData.review_text} onChange={(e)=>setFormData({...formData, review_text: e.target.value})} required />
            <button type="submit" style={styles.btn}>{editingData ? 'Update Review' : 'Post Review'}</button>
            {editingData && <button type="button" onClick={onCancel} style={styles.cancel}>Cancel Edit</button>}
        </form>
    );
};

const styles = {
    formCard: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.05)', marginBottom: '20px' },
    row: { display: 'flex', gap: '10px', marginBottom: '10px' },
    input: { flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', outline: 'none' },
    area: { width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #e2e8f0', height: '60px', boxSizing: 'border-box', marginBottom: '15px', outline: 'none' },
    btn: { width: '100%', padding: '12px', background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' },
    cancel: { width: '100%', marginTop: '5px', padding: '8px', background: 'none', border: 'none', color: '#64748b', textDecoration: 'underline', cursor: 'pointer' }
};

export default ReviewForm;