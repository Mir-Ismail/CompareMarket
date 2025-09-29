import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Checkout from '../components/Checkout';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const { items, getCartTotal, clearCart } = useCart();
  const [isOpen, setIsOpen] = useState(true);

  // Adapt CartContext items to the structure expected by components/Checkout
  const adaptedCart = useMemo(() => {
    const subtotal = getCartTotal();
    const adaptedItems = items.map((item) => ({
      // Keep original fields used by Checkout component
      price: item.price,
      quantity: item.quantity,
      // Provide a product object with fields used in Checkout UI and payload
      product: {
        _id: item.id,
        name: item.name,
        // components/Checkout expects images array; ensure it's an array of urls
        images: [item.image].filter(Boolean)
      }
    }));

    return {
      items: adaptedItems,
      subtotal
    };
  }, [items, getCartTotal]);

  const handleClose = () => {
    setIsOpen(false);
    navigate('/cart');
  };

  const handleOrderComplete = (order) => {
    // Clear local cart and go to a simple confirmation view (home for now)
    clearCart();
    setIsOpen(false);
    navigate('/', { state: { orderId: order?._id } });
  };

  if (!isOpen) return null;

  return (
    <Checkout
      cart={adaptedCart}
      onClose={handleClose}
      onOrderComplete={handleOrderComplete}
    />
  );
};

export default CheckoutPage;



