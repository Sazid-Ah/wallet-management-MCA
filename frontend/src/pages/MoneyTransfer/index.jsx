import React, { useState } from 'react'
import Sidebar from '../../components/Sidebar/Sidebar'
import Navbar from '../../components/Navbar/Navbar'
import './FundTransfer.css'
import { useNavigate } from "react-router-dom";
import AddRoundedIcon from '@mui/icons-material/AddRounded'
import EditRoundedIcon from '@mui/icons-material/EditRounded'
import SendRoundedIcon from '@mui/icons-material/SendRounded'
import UploadFileRoundedIcon from '@mui/icons-material/UploadFileRounded'
import EditBeneficiaryModal from './EditBeneficiaryModal';
import Swal from "sweetalert2";

const beneficiaries = [
    { id: 1, name: 'Rahul Sharma', account: 'XXXX4321', bank: 'HDFC Bank', ifsc: 'HDFC0001234', verified: true },
    { id: 2, name: 'Amit Verma', account: 'XXXX8765', bank: 'SBI Bank', ifsc: 'SBIN0005678', verified: true },
    { id: 3, name: 'Priya Singh', account: 'XXXX5634', bank: 'ICICI Bank', ifsc: 'ICIC0009012', verified: false },
    { id: 4, name: 'Rohit Kumar', account: 'XXXX9981', bank: 'Axis Bank', ifsc: 'UTIB0002345', verified: true },
    { id: 5, name: 'Neha Patel', account: 'XXXX4502', bank: 'Kotak Bank', ifsc: 'KKBK0003981', verified: true },
    { id: 6, name: 'Sanjay Rao', account: 'XXXX2219', bank: 'Yes Bank', ifsc: 'YESB0000284', verified: false },
    { id: 7, name: 'Pooja Mehta', account: 'XXXX6743', bank: 'IndusInd Bank', ifsc: 'INDB0000563', verified: true },
    { id: 8, name: 'Aditya Singh', account: 'XXXX8392', bank: 'Canara Bank', ifsc: 'CNRB0007843', verified: true },
    { id: 9, name: 'Manish Gupta', account: 'XXXX6004', bank: 'Union Bank', ifsc: 'UBIN0004632', verified: false },
    { id: 10, name: 'Kiran Joshi', account: 'XXXX7775', bank: 'Bank of Baroda', ifsc: 'BARB0009012', verified: true },

    { id: 11, name: 'Ritika Kapoor', account: 'XXXX9011', bank: 'IDFC First', ifsc: 'IDFB0002374', verified: true },
    { id: 12, name: 'Naveen Reddy', account: 'XXXX8890', bank: 'Andhra Bank', ifsc: 'ANDB0001122', verified: true },
    { id: 13, name: 'Simran Kaur', account: 'XXXX1034', bank: 'Punjab National Bank', ifsc: 'PUNB0004501', verified: false },
    { id: 14, name: 'Vikas Mishra', account: 'XXXX3388', bank: 'Central Bank', ifsc: 'CBIN0006738', verified: true },
    { id: 15, name: 'Anjali Nair', account: 'XXXX5521', bank: 'South Indian Bank', ifsc: 'SIBL0007691', verified: true },
    { id: 16, name: 'Harish Chandra', account: 'XXXX9812', bank: 'UCO Bank', ifsc: 'UCBA0002546', verified: false },
    { id: 17, name: 'Sneha Iyer', account: 'XXXX4407', bank: 'Federal Bank', ifsc: 'FDRL0009321', verified: true },
    { id: 18, name: 'Arjun Malhotra', account: 'XXXX1119', bank: 'RBL Bank', ifsc: 'RATN0006592', verified: true },
    { id: 19, name: 'Kavita Singh', account: 'XXXX5307', bank: 'Bandhan Bank', ifsc: 'BDBL0007712', verified: false },
    { id: 20, name: 'Deepak Yadav', account: 'XXXX6420', bank: 'AU Small Finance Bank', ifsc: 'AUBL0005621', verified: true }
]


const FundTransfer = () => {

    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const navigate = useNavigate();
    const rowsPerPage = 6
    const [openModal, setOpenModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);


    // Filter
    const filteredBeneficiaries = beneficiaries.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.bank.toLowerCase().includes(search.toLowerCase()) ||
        user.account.includes(search) ||
        user.ifsc.toLowerCase().includes(search.toLowerCase())
    )

    // Pagination
    const indexOfLast = currentPage * rowsPerPage
    const indexOfFirst = indexOfLast - rowsPerPage
    const currentData = filteredBeneficiaries.slice(indexOfFirst, indexOfLast)

    const totalPages = Math.ceil(filteredBeneficiaries.length / rowsPerPage)

    const handlePrev = () => {
        if (currentPage > 1) setCurrentPage(prev => prev - 1)
    }

    const handleNext = () => {
        if (currentPage < totalPages) setCurrentPage(prev => prev + 1)
    }

    return (
        <div className='transaction'>
            <Sidebar />

            <div className='fundTransferContainer'>
                <Navbar />

                {/* HEADER */}
                <div className='fundTransferHeader'>
                    <h1>Send Money</h1>

                    <div style={{ display: 'flex', gap: '10px' }}>

                        <input
                            type="text"
                            placeholder="Search beneficiary..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value)
                                setCurrentPage(1)
                            }}
                            style={{
                                padding: '8px 12px',
                                borderRadius: '8px',
                                border: '1px solid #ccc',
                                outline: 'none'
                            }}
                        />

                        <label className="addBeneficiaryBtn" style={{ background: '#059669' }}>
                            <UploadFileRoundedIcon />
                            Bulk Upload
                            <input type="file" hidden />
                        </label>

                        <button
                            className="addBeneficiaryBtn"
                            onClick={() => navigate("/add-beneficiary")}
                        >
                            <AddRoundedIcon /> Add Beneficiary
                        </button>
                    </div>
                </div>

                {/* TABLE */}
                <div className="beneficiaryTable">
                    <table>
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Bank</th>
                                <th>Account</th>
                                <th>IFSC</th>
                                <th>Verified</th>
                                <th style={{ textAlign: 'center' }}>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {currentData.length > 0 ? (
                                currentData.map((user) => (
                                    <tr key={user.id}>
                                        <td>{user.name}</td>
                                        <td>{user.bank}</td>
                                        <td>{user.account}</td>
                                        <td>{user.ifsc}</td>

                                        <td>
                                            {user.verified ? (
                                                <span className="verifiedBadge">Verified</span>
                                            ) : (
                                                <span className="notVerifiedBadge">Not Verified</span>
                                            )}
                                        </td>

                                        <td className="actionsCol">
                                            <button
                                                className="updateBtn"
                                                onClick={() => {
                                                    setSelectedUser(user);
                                                    setOpenModal(true);
                                                }}
                                            >
                                                <EditRoundedIcon fontSize="small" />
                                            </button>

                                            <button
                                                className="sendBtn"
                                                disabled={!user.verified}
                                                onClick={() => {
                                                    Swal.fire({
                                                        title: "Confirm Transfer",
                                                        html: ` <p>Send money to <b>${user.name}</b>?</p>
                                                         <small>
          ${user.bank}<br/>
          ${user.account}<br/> 
          ${user.ifsc}
        </small>
      `,
                                                        icon: "question",
                                                        showCancelButton: true,
                                                        confirmButtonText: "Yes, Send",
                                                        cancelButtonText: "Cancel",
                                                        confirmButtonColor: "#2563eb",
                                                        cancelButtonColor: "#9ca3af",
                                                        reverseButtons: true,
                                                    }).then((result) => {
                                                        if (result.isConfirmed) {
                                                            console.log("Transfer confirmed:", user);

                                                            // 👉 navigate("/send-money", { state: user })
                                                            // 👉 OR call API

                                                            Swal.fire({
                                                                icon: "success",
                                                                title: "Transfer Initiated",
                                                                text: "Your transaction is being processed.",
                                                                timer: 2000,
                                                                showConfirmButton: false,
                                                            });
                                                        }
                                                    });
                                                }}
                                            >
                                                <SendRoundedIcon fontSize="small" />
                                            </button>


                                        </td>

                                        <EditBeneficiaryModal
                                            open={openModal}
                                            user={selectedUser}
                                            onClose={() => setOpenModal(false)}
                                            onSave={(updatedUser, isFinal) => {
                                                setSelectedUser(updatedUser);

                                                if (isFinal) {
                                                    console.log("Updated Beneficiary:", updatedUser);
                                                    setOpenModal(false);
                                                }
                                            }}
                                        />

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" style={{ textAlign: 'center', padding: '20px' }}>
                                        No Beneficiary Found
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                {/* PAGINATION */}
                {filteredBeneficiaries.length > rowsPerPage && (
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        gap: '15px',
                        marginTop: '20px'
                    }}>
                        <button
                            onClick={handlePrev}
                            disabled={currentPage === 1}
                        >
                            Previous
                        </button>

                        <span>Page {currentPage} of {totalPages}</span>

                        <button
                            onClick={handleNext}
                            disabled={currentPage === totalPages}
                        >
                            Next
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}

export default FundTransfer
