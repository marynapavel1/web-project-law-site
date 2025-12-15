import React from 'react';
import Button from "../ui/Button/Button";
import styles from './AutoForm.module.css';

const AuthForm = ({ onSubmit }) => {
    return (
        <div className={styles.formContainer}>
            <h2 className={styles.title}>Вхід/Реєстрація</h2>

            <form className={styles.form} onSubmit={onSubmit}>
                <div className={styles.inputGroup}>
                    <label htmlFor="email" className={styles.label}>Email</label>
                    <input type="email" id="email" name="email" className={styles.input} required />
                </div>
                <div className={styles.inputGroup}>
                    <label htmlFor="password" className={styles.label}>Пароль</label>
                    <input type="password" id="password" name="password" className={styles.input} required />
                </div>

                <Button type="submit">Увійти / Зареєструватися</Button>
            </form>
        </div>
    );
};

export default AuthForm;