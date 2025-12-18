import React from "react";
import "./EditBeneficiaryModal.css";

const EditBeneficiaryModal = ({ open, user, onClose, onSave }) => {
    if (!open || !user) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        onSave({ ...user, [name]: value }, false);
    };

    return (
        <div className="modalOverlay">
            <div className="modalBox">
                <h3>Edit Beneficiary</h3>

                <div className="modalRow">
                    <input
                        type="text"
                        name="name"
                        value={user.name}
                        onChange={handleChange}
                        placeholder="Beneficiary Name"
                    />

                    <input
                        type="text"
                        name="bank"
                        value={user.bank}
                        onChange={handleChange}
                        placeholder="Bank Name"
                    />
                </div>

                <div className="modalRow">
                    <input
                        type="text"
                        name="account"
                        value={user.account}
                        onChange={handleChange}
                        placeholder="Account Number"
                    />

                    <input
                        type="text"
                        name="ifsc"
                        value={user.ifsc}
                        onChange={handleChange}
                        placeholder="IFSC Code"
                    />
                </div>

                <div className="modalActions">
                    <button className="cancelBtn" onClick={onClose}>
                        Cancel
                    </button>

                    <button
                        className="saveBtn"
                        onClick={() => onSave(user, true)}
                    >
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditBeneficiaryModal;
