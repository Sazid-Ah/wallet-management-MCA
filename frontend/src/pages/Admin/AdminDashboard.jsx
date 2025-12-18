import React from 'react'
import PeopleRoundedIcon from '@mui/icons-material/PeopleRounded'
import CompareArrowsRoundedIcon from '@mui/icons-material/CompareArrowsRounded'
import AccountBalanceWalletRoundedIcon from '@mui/icons-material/AccountBalanceWalletRounded'
import MonetizationOnRoundedIcon from '@mui/icons-material/MonetizationOnRounded'
import './AdminDashboard.css'

export default function AdminDashboard() {
    return (
        <div className="dashboardContainer">

            {/* Page Title */}
            <h1 className="dashboardTitle">Admin Dashboard</h1>

            {/* Summary Cards */}
            <div className="dashboardCards">

                {/* Total Users */}
                <div className="dashboardCard blue">
                    <div className="iconWrapper">
                        <PeopleRoundedIcon fontSize="large" />
                    </div>
                    <div className="cardContent">
                        <p className="cardLabel">Total Users</p>
                        <p className="cardValue">1,254</p>
                    </div>
                </div>

                {/* Total Transactions */}
                <div className="dashboardCard green">
                    <div className="iconWrapper">
                        <CompareArrowsRoundedIcon fontSize="large" />
                    </div>
                    <div className="cardContent">
                        <p className="cardLabel">Transactions</p>
                        <p className="cardValue">2,694</p>
                    </div>
                </div>

                {/* Total Revenue */}
                <div className="dashboardCard yellow">
                    <div className="iconWrapper">
                        <MonetizationOnRoundedIcon fontSize="large" />
                    </div>
                    <div className="cardContent">
                        <p className="cardLabel">Revenue</p>
                        <p className="cardValue">₹4,52,000</p>
                    </div>
                </div>

                {/* Wallet Balance */}
                <div className="dashboardCard purple">
                    <div className="iconWrapper">
                        <AccountBalanceWalletRoundedIcon fontSize="large" />
                    </div>
                    <div className="cardContent">
                        <p className="cardLabel">Total Balance</p>
                        <p className="cardValue">₹1,20,000</p>
                    </div>
                </div>

            </div>

            {/* Charts Section */}
            <div className="chartsSection">

                <div className="chartCard">
                    <h2 className="chartTitle">Transactions Overview</h2>
                    <div className="chartPlaceholder">Chart Placeholder (Use Chart.js or Recharts)</div>
                </div>

                <div className="chartCard">
                    <h2 className="chartTitle">Revenue Overview</h2>
                    <div className="chartPlaceholder">Chart Placeholder (Use Chart.js or Recharts)</div>
                </div>

            </div>

        </div>
    )
}
