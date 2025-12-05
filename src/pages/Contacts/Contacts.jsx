import React from 'react';
import styles from './Contacts.module.css';

const ContactsPage = () => {
    return (
        <div className={styles.contactsContainer}>
            <h1 className={styles.title}>Контакти</h1>
            <div className={styles.content}>
                <div className={styles.info}>
                    <h3>Наша адреса:</h3>
                    <p>📍 м. Ужгород, Приклад 4</p>

                    <h3>Телефон:</h3>
                    <p>📞 +3809999999</p>

                    <h3>Email:</h3>
                    <p>📧 info@example.com</p>

                    <h3>Години роботи:</h3>
                    <p>🕒 Пн-Пт: 9:00-18:00</p>
                </div>

                <div className={styles.mapWrapper}>
                    <iframe
                        title="Google Map Uzhhorod"
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d84655.75683439063!2d22.22896564030635!3d48.6223282276947!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x473919b944b6e3d9%3A0xda648fb1df0d651d!2sUzhhorod%2C%20Zakarpattia%20Oblast%2C%2088000!5e0!3m2!1sen!2sua!4v1700000000000!5m2!1sen!2sua"
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default ContactsPage;