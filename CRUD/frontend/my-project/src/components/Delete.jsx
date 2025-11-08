import { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Delete.css';

const DeleteProduct = () => {
    const [objectId, setObjectId] = useState('');
    const [deletedProduct, setDeletedProduct] = useState(null);

    const handleDelete = async (e) => {
        e.preventDefault();
        if (!objectId) return toast.error('Please enter a valid Product ID.');

        try {
            console.log('Deleting product with ID:', objectId);
            const response = await axios.delete(`http://localhost:8080/delete/${objectId}`);

            console.log('Delete response:', response);

            if (response.status === 200) {
                setDeletedProduct(response.data.data[0].product);
                toast.success('Product deleted successfully!');
            } else {
                toast.error('Unexpected server response. Please try again.');
            }
        } catch (error) {
            console.error('Error deleting product:', error);
            toast.error('Failed to delete the product. Please try again.');
        }
    };

    return (
        <div className="delete-container">
            <h1>Delete Product</h1>
            <div className="product-id-section">
                <label>Product ID</label>
                <input
                    type="text"
                    placeholder="Enter Product ID"
                    value={objectId}
                    onChange={(e) => setObjectId(e.target.value)}
                />
                <button className='mt-2' onClick={handleDelete}>Delete Product</button>
            </div>

            <ToastContainer />

            {deletedProduct && (
                <div className="deleted-product-details">
                    <h2>Deleted Product Details</h2>
                    <div className="product-card">
                        <p><strong>ID:</strong> {deletedProduct._id}</p>
                        <p><strong>Name:</strong> {deletedProduct.Name}</p>
                        <p><strong>Description:</strong> {deletedProduct.desc}</p>
                        <p><strong>Assign Date:</strong> {deletedProduct.AssignDate}</p>
                        <p><strong>Assign To:</strong> {deletedProduct.AssignTo}</p>
                        <p><strong>Submission Date:</strong> {deletedProduct.SubmisionDate}</p>
                        {deletedProduct.Image && (
                            <img src={`http://localhost:8080/uploads/${deletedProduct.Image}`} alt="Product" className="product-image" />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DeleteProduct;
