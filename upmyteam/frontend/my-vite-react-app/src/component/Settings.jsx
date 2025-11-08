import { FaEdit } from "react-icons/fa";
import { useState } from "react";
import "./Settings.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const businessFields = [
    { id: "businessName", label: "Business Name:" },
    { id: "businessLogo", label: "Business Logo:", type: "file" },
    { id: "businessType", label: "Business Type:" },
    { id: "businessAddress", label: "Business Address:" },
];

const Settings = function () {
    const [form, setForm] = useState({});

    const getFormData = (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        // Convert FormData to an object
        const formObj = {};
        formData.forEach((value, key) => {
            formObj[key] = value;
        });

        // Update state with form data
        setForm(formObj);

        // For demonstration purposes, log the form data
        console.log(formObj);
    };

    // Handle sending the form data to the backend
    const handleCreate = async () => {
        try {
            const response = await fetch('http://localhost:3002/createBusiness', {
                method: 'POST',
                body: new FormData(document.querySelector('form')), // Send the form data as FormData
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const result = await response.json();
            toast.success('Form created successfully!');
            console.log('Form created successfully:', result);
        } catch (error) {
            toast.error(error.message);
            console.error('There was a problem with the fetch operation:', error);
        }
    };

    const handleUpdate = async () => {
        try {
            const response = await fetch('http://localhost:3002/updateBusiness', {
                method: 'PUT',
                body: new FormData(document.querySelector('form')), // Send the form data as FormData
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const result = await response.json();
            toast.success('Form updated successfully!');
            console.log('Form updated successfully:', result);
        } catch (error) {
            toast.error('There was a problem with the fetch operation.');
            console.error('There was a problem with the fetch operation:', error);
        }
    };

    return (
        <div className="settingsContainer">
            <ToastContainer />
            <h2>Business Settings</h2>
            <form onSubmit={getFormData}>
                {businessFields.map(field => (
                    <div className="form-group" key={field.id}>
                        <input className="form-element" type={field.type || "text"} id={field.id} name={field.id} required />
                        <label className="form-label" htmlFor={field.id}>{field.label}</label>
                        <button className="edit-button" type="button"><FaEdit /></button>
                    </div>
                ))}
                <button type="button" onClick={handleCreate}>Create</button>
                <button type="button" onClick={handleUpdate}>Update</button>
            </form>
        </div>
    );
}

export default Settings;
