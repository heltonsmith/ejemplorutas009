import { createContext, useContext, useState } from "react";

export const UserContext = createContext();

export const useUser = () => useContext(UserContext);

export const UserProvider = ({ children }) => {
    const [user] = useState({ 
        name: "Juan Perez", 
        age: 30 
    });

    return (
        <UserContext.Provider value={user}>
            {children}
        </UserContext.Provider>
    );
}