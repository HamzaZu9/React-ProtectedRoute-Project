import { useState } from "react";
import { useUsers } from "../UserContext";

function AddUser() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");

    const { addUser, users } = useUsers(); // 🟢 use context

    const handleSubmit = (e) => {
        e.preventDefault();
        addUser(name, email); // call context function
        setName("");
        setEmail("");
    };

    return (
        <div className="add-user-container">
            <h2>Add User</h2>

            <form onSubmit={handleSubmit} className="user-form">
                <div className="form-group">
                    <label>Name: </label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter name"
                    />
                </div>

                <div className="form-group">
                    <label>Email: </label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email"
                    />
                </div>

                <button type="submit" className="submit-btn">Add User</button>
            </form>

            <h3>Preview (Shared Users):</h3>
            <ul className="user-list">
                {users.map((user) => (
                    <li key={user.id}>
                        {user.name} - {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default AddUser;
