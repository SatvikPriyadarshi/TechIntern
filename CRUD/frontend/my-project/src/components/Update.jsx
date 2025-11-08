import { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Update.css';

const UpdateProduct = () => {
    const [objectId, setObjectId] = useState('');
    const [formData, setFormData] = useState({
        Name: '',
        desc: '',
        AssignDate: '',
        AssignTo: '',
        SubmisionDate: '',
        Image: null,
    });
    const [updatedProduct, setUpdatedProduct] = useState(null);

    const handleChange = (e) => {
        if (e.target.name === 'Image') {
            setFormData({ ...formData, Image: e.target.files[0] });
        } else {
            setFormData({ ...formData, [e.target.name]: e.target.value });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!objectId) return toast.error('Please enter a valid Product ID.');

        const data = new FormData();
        for (let key in formData) {
            data.append(key, formData[key]);
        }

        try {
            console.log('Submitting update for product ID:', objectId);
            const response = await axios.put(`http://localhost:8080/update/${objectId}`, data, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            console.log('Update response:', response);

            if (response.status === 200) {
                const updated = response.data.data.newProducts[0];
                setUpdatedProduct(updated);
                setFormData({
                    Name: updated.name,
                    desc: updated.description,
                    AssignDate: updated.assignDate,
                    AssignTo: updated.assignTo,
                    SubmisionDate: updated.submissionDate,
                    Image: null, // Reset Image to null after update
                });
                toast.success('Product updated successfully!');
            } else {
                toast.error('Unexpected server response. Please try again.');
            }
        } catch (error) {
            console.error('Error updating product:', error);
            toast.error('Failed to update the product. Please try again.');
        }
    };

    return (
        <div className="update-container">
            <h1>Update Product</h1>
            <div className="product-id-section">
                <label>Product ID</label>
                <input
                    type="text"
                    placeholder="Enter Product ID"
                    value={objectId}
                    onChange={(e) => setObjectId(e.target.value)}
                />
            </div>
            <form onSubmit={handleSubmit} className="update-form">
                <div className="form-group">
                    <label>Name</label>
                    <input type="text" name="Name" value={formData.Name} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Description</label>
                    <textarea name="desc" value={formData.desc} onChange={handleChange}></textarea>
                </div>
                <div className="form-group">
                    <label>Assign Date</label>
                    <input type="text" name="AssignDate" value={formData.AssignDate} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Assign To</label>
                    <input type="text" name="AssignTo" value={formData.AssignTo} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Submission Date</label>
                    <input type="text" name="SubmisionDate" value={formData.SubmisionDate} onChange={handleChange} />
                </div>
                <div className="form-group">
                    <label>Image</label>
                    <input type="file" name="Image" onChange={handleChange} />
                </div>
                <button type="submit" className="submit-btn">Update Product</button>
            </form>

            <ToastContainer />

            {updatedProduct && (
                <div className="updated-product-details">
                    <h2>Updated Product Details</h2>
                    <div className="product-card">
                        <p><strong>ID:</strong> {updatedProduct.id}</p>
                        <p><strong>Name:</strong> {updatedProduct.name}</p>
                        <p><strong>Description:</strong> {updatedProduct.description}</p>
                        <p><strong>Assign Date:</strong> {updatedProduct.assignDate}</p>
                        <p><strong>Assign To:</strong> {updatedProduct.assignTo}</p>
                        <p><strong>Submission Date:</strong> {updatedProduct.submissionDate}</p>
                        {updatedProduct.imageUrl && (
                            <img src={`http://localhost:8080/uploads/${updatedProduct.imageUrl}`} alt="Product" className="product-image" />
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default UpdateProduct;
