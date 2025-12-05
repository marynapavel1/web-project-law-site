import React from 'react';
import { useNavigate } from 'react-router-dom';
import AuthForm from '../../components/AutoForm/AutoForm';
import { useAuth } from '../../context/AuthContext.jsx';

const RegistrationPage = () => {
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const password = e.target.password.value;

        try {
            await register(email, password);

            navigate('/profile');
        } catch (err) {
            console.error(err);
            alert('Помилка реєстрації! Можливо, такий користувач вже існує.');
        }
    };

    return (
        <div>
            <AuthForm onSubmit={handleSubmit} />
        </div>
    );
};

export default RegistrationPage;