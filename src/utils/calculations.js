export const calculateAverage = (reviews) => {
    if (!reviews || reviews.length === 0) return 0;
    const total = reviews.reduce((sum, item) => sum + Number(item.rating), 0);
    return (total / reviews.length).toFixed(1); 
};