import React from 'react'

const transactions = [
    { id: 1, user: "Rahul", amount: 3000, status: "Success" },
    { id: 2, user: "Rita", amount: 1200, status: "Pending" },
    { id: 3, user: "Amit", amount: 5800, status: "Failed" },
]

export default function AdminTransactions() {
    return (
        <div className="p-6">

            <h1 className="text-2xl font-semibold mb-6">Transactions</h1>

            <div className="overflow-x-auto bg-white rounded-xl shadow">
                <table className="min-w-full text-left">

                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4">User</th>
                            <th className="p-4">Amount</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {transactions.map((tx) => (
                            <tr key={tx.id} className="border-t">
                                <td className="p-4">{tx.user}</td>
                                <td className="p-4">₹{tx.amount}</td>
                                <td className={`p-4 font-medium
                  ${tx.status === 'Success' && 'text-green-600'}
                  ${tx.status === 'Pending' && 'text-yellow-600'}
                  ${tx.status === 'Failed' && 'text-red-600'}
                `}>
                                    {tx.status}
                                </td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    )
}
