import React, { useState } from "react";
import Sidebar from "../../components/Sidebar/Sidebar";
import Navbar from "../../components/Navbar/Navbar";
import "./style.css"
const AddBeneficiary = () => {
    const [formData, setFormData] = useState({
        name: "",
        mobile: "",
        bankName: "",
        accountNumber: "",
        ifsc: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Beneficiary Data:", formData);

        // 🔥 API call here
        // axios.post("/api/beneficiary/add", formData)
    };

    return (
        <div className="transaction">
            <Sidebar />

            <div className="fundTransferContainer">
                <Navbar />

                <div className="formWrapper">
                    <h2 className="title" >Add Beneficiary</h2>

                    <form onSubmit={handleSubmit} className="beneficiaryForm">
                        <div className="formRow">
                            <input
                                type="text"
                                name="name"
                                placeholder="Beneficiary Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="mobile"
                                placeholder="Mobile Number"
                                value={formData.mobile}
                                onChange={handleChange}
                                maxLength={10}
                                required
                            />
                        </div>

                        <div className="formRow">
                            <input
                                type="text"
                                name="bankName"
                                placeholder="Bank Name"
                                value={formData.bankName}
                                onChange={handleChange}
                                required
                            />

                            <input
                                type="text"
                                name="accountNumber"
                                placeholder="Account Number"
                                value={formData.accountNumber}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="formRow">
                            <input
                                type="text"
                                name="ifsc"
                                placeholder="IFSC Code"
                                value={formData.ifsc}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <button type="submit" className="submitBtn">
                            Add Beneficiary
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AddBeneficiary;
