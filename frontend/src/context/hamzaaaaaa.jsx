import { createContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import { login, register } from '../services/authService';

const AuthContext = createContext();

export default AuthContext;

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        const token = localStorage.getItem('authTokens');
        if (token) {
            try { return jwtDecode(JSON.parse(token).access); }
            catch (e) { return null; }
        }
        return null;
    });
    const [authTokens, setAuthTokens] = useState(() => {
        const token = localStorage.getItem('authTokens');
        return token ? JSON.parse(token) : null;
    });
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const loginUser = async (username, password) => {
        try {
            const response = await login(username, password);
            const tokenData = { access: response.data.access };
            setAuthTokens(tokenData);
            setUser(jwtDecode(response.data.access));
            localStorage.setItem('authTokens', JSON.stringify(tokenData));
            navigate('/');
        } catch (error) {
            alert('Identifiants incorrects');
            throw error;
        }
    };

    const registerUser = async (username, password, email, first_name, last_name, phone, address) => {
        try {
            await register({ username, password, email, first_name, last_name, phone, address });
            await loginUser(username, password);
        } catch (error) {
            alert("Erreur lors de l'inscription. L'utilisateur existe peut-être déjà.");
            throw error;
        }
    };

    const logoutUser = () => {
        setAuthTokens(null);
        setUser(null);
        localStorage.removeItem('authTokens');
        navigate('/landing');
    };

    useEffect(() => { setLoading(false); }, []);

    return (
        <AuthContext.Provider value={{ user, authTokens, loginUser, registerUser, logoutUser }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
