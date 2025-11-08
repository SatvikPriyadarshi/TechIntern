import { useEffect, useState } from 'react';
import './Read.css';

const Read = () => {
    const [products, setProducts] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [error, setError] = useState('');

    const fetchData = async (page = 1) => {
        try {
            const response = await fetch(`http://localhost:8080/read?page=${page}&limit=10`);
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            const result = await response.json();
            setProducts(result.data.products);
            setCurrentPage(result.currentPage);
            setTotalPages(result.totalPages);
        } catch (error) {
            console.error('Error fetching data:', error);
            setError('Error fetching data: ' + error.message);
        }
    };

    useEffect(() => {
        fetchData(currentPage);
    }, [currentPage]);

    const handlePageChange = (newPage) => {
        if (newPage > 0 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    return (
        <div className="read-container">
            {error && <div className="error-message">{error}</div>}
            {Array.isArray(products) && products.length > 0 ? (
                products.map((product, index) => (
                    <div key={index} className="read-item">
                        <p><span className='font-bold' >Name:</span> <span className='font-bold text-red-400'>{product.Name}</span></p>
                        <p><span className='font-bold' >Desc:</span> <span className='font-bold text-green-400'>{product.desc}</span></p>
                        <p><strong>Assign Date:</strong> {product.AssignDate}</p>
                        <p><strong>Assign To:</strong> {product.AssignTo}</p>
                        <p><strong>Submission Date:</strong> {product.SubmisionDate}</p>
                        <p><strong>Created At:</strong> {product.created_at}</p>
                        <p><strong>Updated At:</strong> {product.updated_at}</p>
                        <img src={`http://localhost:8080/uploads/${product.Image}`} alt={product.Name} className="product-image" />
                    </div>
                ))
            ) : (
                <div className="read-item">
                    No data available
                </div>
            )}
            <div className="pagination">
                <button onClick={() => handlePageChange(currentPage - 1)} disabled={currentPage === 1}>
                    Previous
                </button>
                <span>Page {currentPage} of {totalPages}</span>
                <button onClick={() => handlePageChange(currentPage + 1)} disabled={currentPage === totalPages}>
                    Next
                </button>
            </div>
        </div>
    );
};

export default Read;
