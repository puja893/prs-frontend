import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ReviewList from './components/ReviewList';
import ReviewForm from './components/ReviewForm';

function App() {
    const [reviews, setReviews] = useState([]);
    const [editingReview, setEditingReview] = useState(null);

    const fetchReviews = async () => {
        try {
            const res = await axios.get('http://localhost:5000/reviews');
            setReviews(res.data);
        } catch (err) {
            toast.error("Backend connection failed.");
        }
    };

    useEffect(() => {
        fetchReviews();
    }, []);

    const handleSave = async (formData) => {
        try {
            if (editingReview) {
                await axios.put(`http://localhost:5000/reviews/${editingReview.review_id}`, formData);
                toast.success("Review Updated!");
                setEditingReview(null); 
            } else {
                // Fixed "Error saving": ensuring correct data structure
                await axios.post('http://localhost:5000/reviews', formData);
                toast.success("Review Added!");
            }
            fetchReviews();
        } catch (err) {
            toast.error("Error saving review. Check if backend is running.");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this review?")) {
            try {
                await axios.delete(`http://localhost:5000/reviews/${id}`);
                toast.warn("Review Deleted");
                fetchReviews();
            } catch (err) {
                toast.error("Delete failed");
            }
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.container}>
                <h1 style={styles.title}>Product Review System</h1>
                
                <div style={styles.section}>
                    <ReviewForm 
                        onSubmit={handleSave} 
                        editingData={editingReview} 
                        onCancel={() => setEditingReview(null)} 
                    />
                </div>

                <div style={styles.section}>
                    <ReviewList 
                        reviews={reviews} 
                        onDelete={handleDelete} 
                        onEdit={setEditingReview} 
                    />
                </div>
            </div>
            <ToastContainer position="top-right" autoClose={2000} />
        </div>
    );
}

const styles = {
    page: { background: '#f1f5f9', minHeight: '100vh', padding: '20px', fontFamily: 'sans-serif' },
    container: { maxWidth: '850px', margin: '0 auto' },
    title: { textAlign: 'center', color: '#1e293b', marginBottom: '30px' },
    section: { marginBottom: '30px' }
};

export default App;