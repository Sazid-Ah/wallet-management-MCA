import React from 'react'

const users = [
    { id: 1, name: "Rahul", email: "rahul@mail.com", role: "user" },
    { id: 2, name: "Amit", email: "amit@mail.com", role: "admin" },
    { id: 3, name: "Rita", email: "rita@mail.com", role: "user" },
]

export default function AdminUsers() {
    return (
        <div className="p-6">

            <h1 className="text-2xl font-semibold mb-6">All Users</h1>

            <div className="overflow-x-auto bg-white rounded-xl shadow">
                <table className="min-w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-4">Name</th>
                            <th className="p-4">Email</th>
                            <th className="p-4">Role</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id} className="border-t">
                                <td className="p-4">{user.name}</td>
                                <td className="p-4">{user.email}</td>
                                <td className="p-4 capitalize">{user.role}</td>
                            </tr>
                        ))}
                    </tbody>

                </table>
            </div>
        </div>
    )
}
