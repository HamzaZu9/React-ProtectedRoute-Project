import { useUsers } from "../UserContext";

function Users() {
    const { users } = useUsers();

    return (
        <div style={{ padding: "20px" }}>
            <h2>Users List</h2>

            {users.length === 0 ? (
                <p>No users found.</p>
            ) : (
                <table
                    style={{
                        width: "100%",
                        borderCollapse: "collapse",
                        marginTop: "15px",
                    }}
                >
                    <thead>
                        <tr>
                            <th style={{ border: "1px solid #ccc", padding: "8px" }}>ID</th>
                            <th style={{ border: "1px solid #ccc", padding: "8px" }}>Name</th>
                            <th style={{ border: "1px solid #ccc", padding: "8px" }}>
                                Email
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                                    {user.id}
                                </td>
                                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                                    {user.name}
                                </td>
                                <td style={{ border: "1px solid #ccc", padding: "8px" }}>
                                    {user.email}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}

export default Users;
