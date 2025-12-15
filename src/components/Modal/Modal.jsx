import React from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import styles from './Modal.module.css';

const Modal = ({ isOpen, onClose, serviceName }) => {
    const { user } = useAuth();

    if (!isOpen) return null;

    const isSpecificService = serviceName && serviceName !== 'консультацію';
    const title = isSpecificService ? `Ви бажаєте записатись на послугу "${serviceName}"` : 'Замовити консультацію';
    const subtitle = isSpecificService ? 'Залиште Ваші контактні дані...' : 'Залиште Ваші контактні дані...';

    const handleSubmit = async (e) => {
        e.preventDefault();

        const newOrder = {
            email: user ? user.email : e.target.elements[2].value,
            name: e.target.elements[0].value,
            phone: e.target.elements[1].value,
            service: serviceName || 'Загальна консультація',
            date: new Date().toLocaleDateString(),
            status: "В обробці"
        };

        try {
            await axios.post('http://localhost:3001/consultations', newOrder);
            alert('Заявку успішно відправлено!');
            onClose();
        } catch (error) {
            console.error(error);
            alert('Помилка при відправці');
        }
    };

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <button className={styles.closeButton} onClick={onClose}>
                    X
                </button>
                <h2 className={styles.title}>{title}</h2>
                <p className={styles.subtitle}>{subtitle}</p>

                <form className={styles.form} onSubmit={handleSubmit}>
                    <input type="text" placeholder="Ваше Ім'я та Фамілія" className={styles.input} required />
                    <input type="tel" placeholder="Телефон" className={styles.input} required />
                    <input
                        type="email"
                        placeholder="Email"
                        className={styles.input}
                        defaultValue={user ? user.email : ''}
                        required
                    />
                    <button type="submit" className={styles.submitButton}>Відправити</button>
                </form>
            </div>
        </div>
    );
};

export default Modal;