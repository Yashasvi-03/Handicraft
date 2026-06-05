import React, { useState, useEffect } from 'react';

const FlyToCartAnimation = () => {
  const [animatingImage, setAnimatingImage] = useState(null);

  useEffect(() => {
    const handleFlyEvent = (e) => {
      const { imageSrc, startRect } = e.detail;
      const cartIcon = document.getElementById('cart-icon');
      
      if (cartIcon && startRect) {
        const endRect = cartIcon.getBoundingClientRect();

        setAnimatingImage({
          src: imageSrc,
          style: {
            position: 'fixed',
            top: startRect.top,
            left: startRect.left,
            width: startRect.width,
            height: startRect.height,
            opacity: 1,
            zIndex: 9999,
            transition: 'all 0.8s ease-in-out',
            borderRadius: '50%',
            pointerEvents: 'none'
          },
          target: {
             top: endRect.top + endRect.height / 2, // Aim for center
             left: endRect.left + endRect.width / 2,
             width: 20,
             height: 20,
             opacity: 0.5
          }
        });
      }
    };

    window.addEventListener('triggerFlyToCart', handleFlyEvent);
    return () => window.removeEventListener('triggerFlyToCart', handleFlyEvent);
  }, []);

  useEffect(() => {
    if (animatingImage) {
      // Trigger the transition after a slight delay to ensure the initial render happens
      requestAnimationFrame(() => {
          setAnimatingImage(prev => ({
              ...prev,
              style: {
                  ...prev.style,
                  top: prev.target.top,
                  left: prev.target.left,
                  width: prev.target.width,
                  height: prev.target.height,
                  opacity: prev.target.opacity
              }
          }));
      });
      
      const timer = setTimeout(() => {
        setAnimatingImage(null);
      }, 800); // clear after animation duration
      return () => clearTimeout(timer);
    }
  }, [animatingImage?.src]); // Only run when a new image is set

  if (!animatingImage) return null;

  return (
    <img 
      src={animatingImage.src} 
      alt="flying-product" 
      style={animatingImage.style} 
    />
  );
};

export default FlyToCartAnimation;
