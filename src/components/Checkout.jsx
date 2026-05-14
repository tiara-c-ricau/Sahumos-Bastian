// src/components/Checkout.jsx
import React, { useState, useContext } from "react";
import { CartContext } from "../context/CartContext";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const { cart, getTotalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [buyer, setBuyer] = useState({ name: "", phone: "", email: "", emailConfirm: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setBuyer({ ...buyer, [e.target.name]: e.target.value });
    setError("");
  };

  const generateOrder = async (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      setError("El carrito está vacío. Agregá productos antes de finalizar.");
      return;
    }

    if (buyer.name.trim().length < 3) {
      setError("El nombre debe tener al menos 3 caracteres.");
      return;
    }

    if (!/^\d+$/.test(buyer.phone)) {
      setError("El teléfono debe contener solo números.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyer.email)) {
      setError("El email no tiene formato válido.");
      return;
    }

    if (buyer.email !== buyer.emailConfirm) {
      setError("Los correos no coinciden.");
      return;
    }

    try {
      const db = getFirestore();
      const ordersCollection = collection(db, "orders");
      const order = { buyer, items: cart, total: getTotalPrice(), date: new Date() };
      const docRef = await addDoc(ordersCollection, order);

      clearCart();
      navigate(`/gracias/${docRef.id}`);
    } catch (err) {
      console.error("Error generando orden:", err);
      setError("Ocurrió un error generando la orden. Intentá de nuevo.");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Datos del comprador</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={generateOrder} className="d-flex flex-column gap-3 mt-4">
        <input className="form-control" type="text" name="name" placeholder="Nombre" onChange={handleChange} required />
        <input className="form-control" type="text" name="phone" placeholder="Teléfono" onChange={handleChange} required />
        <input className="form-control" type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input className="form-control" type="email" name="emailConfirm" placeholder="Confirmar email" onChange={handleChange} required />
        <button className="btn btn-dark" type="submit">Finalizar compra</button>
      </form>
    </div>
  );
}

export default Checkout;