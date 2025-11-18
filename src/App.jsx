import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/ui/Header/Header";
import Modal from "./components/Modal/Modal";

import HomePage from "./pages/HomePage/HomePage";
import RegistrationPage from "./pages/Registration/Registration";
import ProfilePage from "./pages/Profile/Profile";
import ContactsPage from "./pages/Contacts/Contacts";
import ServicesPage from "./pages/Services/Services";

import "./App.module.css";

function App() {
  const [selectedService, setSelectedService] = useState(null);

  const openModal = (serviceName = null) => {
    setSelectedService(serviceName || "консультацію");
  };

  const closeModal = () => setSelectedService(null);

  return (
    <div className="app-wrapper">
      <Header onOpenModal={openModal} />

      <main className="content">
        <Routes>
          <Route index element={<HomePage onOpenModal={openModal} />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/contacts" element={<ContactsPage />} />

          <Route
            path="/services"
            element={<ServicesPage onOpenModal={openModal} />}
          />
        </Routes>
      </main>
      <Modal
        isOpen={!!selectedService}
        onClose={closeModal}
        serviceName={selectedService}
      />
    </div>
  );
}

export default App;
