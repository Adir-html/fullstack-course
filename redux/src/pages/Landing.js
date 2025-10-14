import React from 'react';
import { Link } from 'react-router-dom';

export default function Landing() {
  return (
    <div className="landing">
      <h1>Paradise Nursery</h1>
      <p>Discover beautiful houseplants to brighten your home and boost your mood.</p>
      <Link to="/products"><button>Get Started</button></Link>
    </div>
  );
}