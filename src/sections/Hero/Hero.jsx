import React from "react";
import Button from "../../components/ui/Button/Button";
import HeroImage from "../../assets/Hero.png";
import styles from "./Hero.module.css";

const Hero = ({ onOpenModal }) => {
  return (
    <div className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Юридична допомога для вас</h1>
        <p className={styles.subtitle}>
          Ми допомагаємо у вирішенні юридичних
          <br />
          питань будь-якої складності
        </p>
        <div className={styles.buttonWrapper}>
          <Button onClick={() => onOpenModal()} size="large">
            Записатися
          </Button>
        </div>
      </div>
      <div className={styles.imageWrapper}>
        <img src={HeroImage} alt="Saul Goodman" className={styles.image} />
      </div>
    </div>
  );
};

export default Hero;
