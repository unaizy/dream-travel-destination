import React from 'react'

export default function Goals() {
  const goals = [
    'Visit all 7 continents',
    'Try local cuisine in at least 10 countries',
    'Learn basic phrases in 5 languages'
  ]

  return (
    <section className="goals card">
      <h2>Travel Goals</h2>
      <ol>
        {goals.map((g, i) => (
          <li key={i}>{g}</li>
        ))}
      </ol>
    </section>
  )
}
