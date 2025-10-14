import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../redux/cartSlice';

const plants = [
  { id: 1, name: 'Aloe Vera', price: 10, category: 'Succulent', image: '/images/plant1.jpg' },
  { id: 2, name: 'Peace Lily', price: 15, category: 'Flowering', image: '/images/plant2.jpg' },
  { id: 3, name: 'Snake Plant', price: 12, category: 'Air Purifying', image: '/images/plant3.jpg' },
  { id: 4, name: 'Spider Plant', price: 8, category: 'Air Purifying', image: '/images/plant4.jpg' },
  { id: 5, name: 'Cactus', price: 9, category: 'Succulent', image: '/images/plant5.jpg' },
  { id: 6, name: 'Orchid', price: 20, category: 'Flowering', image: '/images/plant6.jpg' },
];

export default function Products() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  return (
    <div className="products">
      <h2>Our Plants</h2>
      {['Succulent', 'Flowering', 'Air Purifying'].map(cat => (
        <div key={cat}>
          <h3>{cat}</h3>
          <div className="plant-group">
            {plants.filter(p => p.category === cat).map(plant => {
              const inCart = cartItems.find(item => item.id === plant.id);
              return (
                <div key={plant.id} className="plant-card">
                  <img src={plant.image} alt={plant.name} />
                  <h4>{plant.name}</h4>
                  <p>${plant.price}</p>
                  <button disabled={!!inCart} onClick={() => dispatch(addToCart(plant))}>
                    {inCart ? 'Added' : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}