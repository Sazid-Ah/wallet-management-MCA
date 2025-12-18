import React, { useEffect } from 'react'
import DescriptionRoundedIcon from '@mui/icons-material/DescriptionRounded'
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded'
import TrendingDownRoundedIcon from '@mui/icons-material/TrendingDownRounded'
import BarChartRoundedIcon from '@mui/icons-material/BarChartRounded'
import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import Paper from '@mui/material/Paper'
import './AdminReports.css'

// Sample Data - Replace with API calls
const recentTransactions = [
    { id: 'TXN001', user: 'John Doe', type: 'Credit', amount: '₹2,000', status: 'Success', date: '2025-11-28' },
    { id: 'TXN002', user: 'Jane Smith', type: 'Debit', amount: '₹1,200', status: 'Failed', date: '2025-11-27' },
    { id: 'TXN003', user: 'Alice Brown', type: 'Credit', amount: '₹4,500', status: 'Success', date: '2025-11-27' },
    { id: 'TXN004', user: 'Bob Martin', type: 'Debit', amount: '₹3,000', status: 'Success', date: '2025-11-26' },
]

export default function AdminReports() {
    return (
        <div className="reportsContainer">

            <h1 className="reportsTitle">Reports</h1>

            {/* Summary Cards */}
            <div className="reportsCards">

                <div className="reportsCard blue">
                    <div className="iconWrapper">
                        <DescriptionRoundedIcon fontSize="large" />
                    </div>
                    <div className="cardContent">
                        <p className="cardLabel">Total Reports</p>
                        <p className="cardValue">512</p>
                    </div>
                </div>

                <div className="reportsCard green">
                    <div className="iconWrapper">
                        <TrendingUpRoundedIcon fontSize="large" />
                    </div>
                    <div className="cardContent">
                        <p className="cardLabel">Successful Transactions</p>
                        <p className="cardValue">2,694</p>
                    </div>
                </div>

                <div className="reportsCard red">
                    <div className="iconWrapper">
                        <TrendingDownRoundedIcon fontSize="large" />
                    </div>
                    <div className="cardContent">
                        <p className="cardLabel">Failed Transactions</p>
                        <p className="cardValue">124</p>
                    </div>
                </div>

                <div className="reportsCard purple">
                    <div className="iconWrapper">
                        <BarChartRoundedIcon fontSize="large" />
                    </div>
                    <div className="cardContent">
                        <p className="cardLabel">Monthly Revenue</p>
                        <p className="cardValue">₹4,52,000</p>
                    </div>
                </div>

            </div>

            {/* Detailed Transactions Table */}
            <div className="reportsTableContainer">
                <h2 className="tableTitle">Recent Transactions Reports</h2>
                <TableContainer component={Paper} className="transactionsTable">
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>User</TableCell>
                                <TableCell>Type</TableCell>
                                <TableCell>Amount</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell>Date</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {recentTransactions.map((txn) => (
                                <TableRow key={txn.id} className="tableRow">
                                    <TableCell>{txn.id}</TableCell>
                                    <TableCell>{txn.user}</TableCell>
                                    <TableCell>{txn.type}</TableCell>
                                    <TableCell>{txn.amount}</TableCell>
                                    <TableCell className={txn.status === 'Success' ? 'statusSuccess' : 'statusFailed'}>
                                        {txn.status}
                                    </TableCell>
                                    <TableCell>{txn.date}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>

        </div>
    )
}
