import { createContext, useContext, useState } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
    const [users, setUsers] = useState([
        { id: 1, name: "Alice", email: "alice@example.com" },
        { id: 2, name: "Bob", email: "bob@example.com" },
    ]);

    const addUser = (name, email) => {
        const newUser = {
            id: users.length + 1,
            name,
            email,
        };
        setUsers([...users, newUser]);
    };

    return (
        <UserContext.Provider value={{ users, addUser }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUsers() {
    return useContext(UserContext);
}
