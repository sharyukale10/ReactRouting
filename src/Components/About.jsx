import React from 'react'

export default function About() {
  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    padding: '50px 20px',
    background: 'linear-gradient(135deg, #fceabb, #f8b500)', // warm gradient
    minHeight: '100vh',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif"
  };

  const cardStyle = {
    background: '#fff',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
    maxWidth: '700px',
    textAlign: 'center'
  };

  const headingStyle = {
    fontSize: '36px',
    marginBottom: '20px',
    color: '#d35400'
  };

  const paragraphStyle = {
    color: '#555',
    fontSize: '18px',
    lineHeight: '1.8',
    marginBottom: '20px'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>About Us</h2>
        <p style={paragraphStyle}>
          Welcome to <strong>Delicious Bites</strong>! We are passionate about bringing you the 
          freshest ingredients and the most flavorful dishes. Our chefs craft every meal with love 
          to make your dining experience unforgettable.
        </p>
        <p style={paragraphStyle}>
          From classic favorites to innovative creations, our menu has something for everyone. 
          Join us for a cozy meal, celebrate special moments, or simply enjoy great food with friends and family.
        </p>
        <p style={paragraphStyle}>
          We are committed to quality, taste, and excellent service. Come taste the difference at 
          <strong> Delicious Bites</strong> today!
        </p>
      </div>
    </div>
  )
  
}
