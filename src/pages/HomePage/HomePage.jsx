import React, { useEffect } from "react";
import Hero from "../../sections/Hero/Hero";
import styles from "./HomePage.module.css";

const HomePage = ({ onOpenModal }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div className={styles.homePage}>
      <Hero onOpenModal={onOpenModal} />
    </div>
  );
};

export default HomePage;
