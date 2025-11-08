import { useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './Create.css';

const Create = () => {
    const [product, setProduct] = useState({
        Name: '',
        desc: '',
        AssignDate: '',
        AssignTo: '',
        SubmisionDate: '',
        Image: null,
    });

    const [addedProduct, setAddedProduct] = useState(null);
    const [showDetails, setShowDetails] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({
            ...product,
            [name]: value,
        });
    };

    const handleFileChange = (e) => {
        setProduct((prevProduct) => ({ ...prevProduct, Image: e.target.files[0] }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        for (const key in product) {
            console.log(key, product[key]);
            formData.append(key, product[key]);
        }

        try {
            const response = await axios.post('http://localhost:8080/create', formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
            });

            if (response.status === 201 && response.data.status) {
                toast.success(response.data.msg || 'Product added successfully!', {
                    position: 'top-center',
                    autoClose: 2000,
                });

                setAddedProduct(response.data.data.newProducts[0]);
                setShowDetails(false);

                setProduct({
                    Name: '',
                    desc: '',
                    AssignDate: '',
                    AssignTo: '',
                    SubmisionDate: '',
                    Image: null,
                });
            } else {
                throw new Error(response.data.msg || 'Failed to create product.');
            }
        } catch (error) {
            const errorMessage = error.response
                ? error.response.data.message || 'Server error'
                : 'Network error. Check your connection.';
            toast.error(`❌ ${errorMessage}`, {
                position: 'top-center',
                autoClose: 2000,
            });
            console.error('Error creating product:', errorMessage);
        }
    };

    return (
        <div className="create-container" style={{ maxWidth: '400px' }}>
            <h2>Create Product</h2>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Name:</label>
                    <input
                        type="text"
                        name="Name"
                        required
                        value={product.Name}
                        onChange={handleChange}
                        placeholder="Enter name"
                    />
                </div>
                <div className="form-group">
                    <label>Description:</label>
                    <input
                        required
                        type="text"
                        name="desc"
                        value={product.desc}
                        onChange={handleChange}
                        placeholder="Enter description"
                    />
                </div>
                <div className="form-group">
                    <label>Assign Date:</label>
                    <input
                        required
                        type="date"
                        name="AssignDate"
                        value={product.AssignDate}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Assign To:</label>
                    <input
                        required
                        type="number"
                        name="AssignTo"
                        value={product.AssignTo}
                        onChange={handleChange}
                        placeholder="Enter ID"
                    />
                </div>
                <div className="form-group">
                    <label>Submission Date:</label>
                    <input
                        required
                        type="date"
                        name="SubmisionDate"
                        value={product.SubmisionDate}
                        onChange={handleChange}
                    />
                </div>
                <div className="form-group">
                    <label>Image:</label>
                    <input type="file" name="Image" onChange={handleFileChange} />
                </div>
                <button type="submit">Add Product</button>
            </form>

            {addedProduct && (
                <>
                    <button
                        className="details-btn"
                        onClick={() => setShowDetails((prevState) => !prevState)}
                    >
                        {showDetails ? 'Hide Product Details' : 'View Product Details'}
                    </button>

                    {showDetails && (
                        <div className="product-details">
                            <h3>Product Details:</h3>
                            <p>
                                <strong>Name:</strong> {addedProduct.name}
                            </p>
                            <p>
                                <strong>Description:</strong> {addedProduct.description}
                            </p>
                            <p>
                                <strong>Assign Date:</strong> {addedProduct.assignDate}
                            </p>
                            <p>
                                <strong>Assign To:</strong> {addedProduct.assignTo}
                            </p>
                            <p>
                                <strong>Submission Date:</strong> {addedProduct.submissionDate}
                            </p>
                            {addedProduct.imageUrl && (
                                <div>
                                    <strong>Image:</strong>
                                    <img
                                        src={`http://localhost:8080/uploads/${addedProduct.imageUrl}`}
                                        alt={addedProduct.name}
                                        style={{ width: '200px', height: 'auto' }}
                                    />
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}

            <ToastContainer />
        </div>
    );
};

export default Create;
