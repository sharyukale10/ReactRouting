import React from 'react'

export default function Contact() {

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent successfully!');
  };

  const containerStyle = {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #fceabb, #f8b500)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    padding: '20px'
  };

  const cardStyle = {
    background: '#fff',
    padding: '40px',
    borderRadius: '20px',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
    maxWidth: '500px',
    width: '100%',
    textAlign: 'center'
  };

  const headingStyle = {
    fontSize: '32px',
    marginBottom: '20px',
    color: '#d35400'
  };

  const inputStyle = {
    padding: '12px',
    width: '100%',
    border: '1px solid #ccc',
    borderRadius: '10px',
    fontFamily: 'inherit',
    fontSize: '14px',
    marginBottom: '15px'
  };

  const buttonStyle = {
    padding: '12px 25px',
    backgroundColor: '#d35400',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '10px',
    fontSize: '16px'
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <h2 style={headingStyle}>Contact Us</h2>
        <form style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }} onSubmit={handleSubmit}>
          <input type="text" placeholder="Enter your name" required style={inputStyle} />
          <input type="email" placeholder="Enter your email" required style={inputStyle} />
          <textarea placeholder="Enter your message" rows="4" required style={inputStyle}></textarea>
          <button type="submit" style={buttonStyle}>Submit</button>
        </form>
      </div>
    </div>
  )
}