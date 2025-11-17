import React from 'react'

const destinations = [
  {
    id: 1,
    place: 'Paris, France',
    region: 'Europe',
    attraction: 'Eiffel Tower',
    why: 'I want to see the architecture, wander the museums, and enjoy the café culture.'
  },
  {
    id: 2,
    place: 'Kyoto, Japan',
    region: 'Asia',
    attraction: 'Historic temples & gardens',
    why: 'The peaceful temples, cherry blossoms, and traditional culture attract me.'
  },
  {
    id: 3,
    place: 'Iceland',
    region: 'Europe',
    attraction: 'Northern Lights',
    why: 'I want to witness the aurora and explore unique volcanic landscapes.'
  },
  {
    id: 4,
    place: 'Machu Picchu, Peru',
    region: 'South America',
    attraction: 'Incan Citadel',
    why: 'The history, mountains, and adventure trails make it a dream destination.'
  }
]

export default function Destinations() {
  return (
    <section className="destinations card">
      <h2>Dream Destinations</h2>
      <div className="grid">
        {destinations.map((d) => (
          <article key={d.id} className="destination">
            <h3>{d.place}</h3>
            <p className="meta">
              {d.region} — <strong>{d.attraction}</strong>
            </p>
            <p>{d.why}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
