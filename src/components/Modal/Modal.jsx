import React from "react";
import styles from "./Modal.module.css";

const Modal = ({ isOpen, onClose, serviceName }) => {
  if (!isOpen) return null;

  const isSpecificService = serviceName && serviceName !== "консультацію";

  const title = isSpecificService
    ? `Ви бажаєте записатись на послугу "${serviceName}"`
    : "Замовити консультацію";

  const subtitle = isSpecificService
    ? "Залиште Ваші контактні дані і ми зв'яжемось з вами для уточнення деталей."
    : "Залиште Ваші контактні дані і ми зв'яжемось з вами в найближчий час.";

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.closeButton} onClick={onClose}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M18 6L6 18"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6 6L18 18"
              stroke="white"
              strokeWidth="1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{subtitle}</p>

        <form className={styles.form}>
          <input
            type="text"
            placeholder="Ваше Ім'я та Фамілія"
            className={styles.input}
          />
          <input type="tel" placeholder="Телефон" className={styles.input} />
          <input type="email" placeholder="Email" className={styles.input} />
          <button type="submit" className={styles.submitButton}>
            Відправити
          </button>
        </form>
      </div>
    </div>
  );
};

export default Modal;
