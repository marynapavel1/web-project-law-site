import React, { createContext, useContext, useState } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    const login = async (email, password) => {
        const response = await axios.get(`http://localhost:3001/users?email=${email}&password=${password}`);
        if (response.data.length > 0) {
            setUser(response.data[0]);
            return true;
        }
        throw new Error('Неправильний логін або пароль');
    };

    const register = async (email, password) => {
        const response = await axios.post('http://localhost:3001/users', { email, password });
        setUser(response.data);
    };

    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};