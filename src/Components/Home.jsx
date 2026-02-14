import React from 'react'

export default function Home() {
  
  const containerStyle = {
    textAlign: 'center',
    marginTop: '50px',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#fceabb',  // light warm background
    minHeight: '100vh',          // full screen height
    padding: '50px'
  };

  const headingStyle = {
    color: '#d35400',            // heading color
    fontSize: '32px',
    marginBottom: '20px'
  };

  const paragraphStyle = {
    color: '#555',               // paragraph color
    fontSize: '18px',
    lineHeight: '1.6'
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Welcome to Delicious Bites</h2>
      <p style={paragraphStyle}>
        We serve the freshest ingredients and most flavorful dishes to make your dining experience unforgettable.
        Join us for a cozy meal, celebrate special moments, or simply enjoy great food with friends and family!
      </p>
    </div>
  );
}
