import React from 'react'

export default function Card({ fighter }) {
  return (
    <div className="card">
        <img 
        src={fighter.figtImg} 
        alt={fighter.Name} 
        className="card-img"
        />

        <div className="card-body">
            <h2>{fighter.Name}</h2>
            <p>{fighter.desc}</p>
        </div>
    </div>
  )
}