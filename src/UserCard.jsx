import React from 'react'

const UesrCard = ({ name, email }) => {
  return (
     <div style={{
      border: "1px solid #ccc",
      padding: "20px",
      marginBottom: "20px",
      borderRadius: "4px"
    }}>
      <h3>{name}</h3>
      <p>Email: {email}</p>
    </div>
  )
}

export default UesrCard