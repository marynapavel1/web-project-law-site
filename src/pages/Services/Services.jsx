import React, { useEffect, useRef } from "react";
import ServiceCard from "../../components/ServiceCard/ServiceCard";
import styles from "./Services.module.css";
import { useFetch } from "../../hooks/useFetch";

const ServicesPage = ({ onOpenModal }) => {
    const { data: services, loading, error } = useFetch('http://localhost:3001/services');

    const sliderRef = useRef(null);

    useEffect(() => {
        const el = sliderRef.current;
        if (!el) return;
        const onWheel = (e) => {
            if (e.deltaY === 0) return;
            e.preventDefault();
            el.scrollBy({ left: e.deltaY * 2, behavior: "auto" });
        };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => {
            el.removeEventListener("wheel", onWheel, { passive: false });
        };
    }, []);

    return (
        <div className={styles.servicesContainer}>
            <h1 className={styles.title}>Послуги</h1>

            <div className={styles.servicesSlider} ref={sliderRef}>

                {loading && <p style={{padding: '20px'}}>Завантаження послуг...</p>}
                {error && <p style={{padding: '20px', color: 'red'}}>Помилка: {error.message}</p>}

                {services && services.map((service) => (
                    <ServiceCard
                        key={service.id}
                        title={service.title}
                        description={service.description}
                        onBook={() => onOpenModal(service.title)}
                    />
                ))}

            </div>
        </div>
    );
};

export default ServicesPage;