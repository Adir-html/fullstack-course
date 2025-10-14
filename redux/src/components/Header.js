import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function Header() {
  const totalItems = useSelector(state => state.cart.totalItems);

  return (
    <nav className="header">
      <Link to="/">Home</Link>
      <Link to="/products">Shop</Link>
      <Link to="/cart">Cart 🛒 ({totalItems})</Link>
    </nav>
  );
}