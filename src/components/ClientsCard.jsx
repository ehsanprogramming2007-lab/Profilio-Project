import React from 'react'
import { Star } from "lucide-react"
import clientsCardStyle from "../styles/ClientsCard.module.css"

const ClientsCard = ({picture , children , name}) => {
  return (
    <div className={clientsCardStyle.container}>
        <Star color='#853953' fill='#853953' />

        <p>{children}</p>

        <div className={clientsCardStyle.profileName}>
            <div className={clientsCardStyle.imageCircle}>
              <img src={picture} alt="profile" />
            </div>
            <h3>{name}</h3>
        </div>        
    </div>
  )
}

export default ClientsCard