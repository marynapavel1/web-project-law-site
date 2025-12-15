import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/ui/Button/Button';
import styles from './Profile.module.css';

const ProfilePage = () => {
    const { user, logout } = useAuth();
    const [orders, setOrders] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/register');
        }
    }, [user, navigate]);

    useEffect(() => {
        if (user?.email) {
            const fetchOrders = async () => {
                try {
                    const response = await axios.get(`http://localhost:3001/consultations?email=${user.email}`);
                    setOrders(response.data);
                } catch (error) {
                    console.error("Помилка завантаження:", error);
                }
            };
            fetchOrders();
        }
    }, [user]);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) return null;

    return (
        <div className={styles.profileContainer}>
            <div className={styles.header}>
                <h1 className={styles.title}>Профіль користувача</h1>
                <div style={{ width: '100px' }}>
                    <Button onClick={handleLogout} size="small">Вийти</Button>
                </div>
            </div>

            <div className={styles.infoCard}>
                <p className={styles.label}>Ваш Email:</p>
                <p className={styles.value}>{user.email}</p>
            </div>

            <h2 className={styles.subTitle}>Ваші замовлення</h2>

            {orders.length > 0 ? (
                <div className={styles.orderGrid}>
                    {orders.map((order) => (
                        <div key={order.id} className={styles.orderCard}>
                            <h3 className={styles.orderTitle}>{order.service}</h3>
                            <div className={styles.orderDetails}>
                                <p>📅 {order.date}</p>
                                <p>👤 {order.name}</p>
                                <p>📞 {order.phone}</p>
                            </div>
                            <div className={styles.statusBadge}>{order.status || 'В обробці'}</div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className={styles.emptyState}>
                    <p>У вас поки немає активних замовлень.</p>
                    <p className={styles.hint}>Замовте консультацію на сторінці послуг!</p>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;