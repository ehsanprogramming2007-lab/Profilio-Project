import React from 'react'
import cardStyle from "../styles/ServiceCard.module.css"

const ServiceCard = ({icon, title, children}) => {
  return (
    <div className={cardStyle.container}>
        <div>{icon}</div>
        <h3>{title}</h3>
        <p>{children}</p>
    </div>
  )
}

export default ServiceCard