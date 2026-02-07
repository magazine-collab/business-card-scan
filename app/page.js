import { useState } from 'react'

export default function App() {
  const [cards, setCards] = useState([])
  const [query, setQuery] = useState('')

  const addCard = () => {
    const name = prompt('Имя')
    const company = prompt('Компания')
    const email = prompt('Email')
    if (!name) return
    setCards([...cards, { name, company, email }])
  }

  const filtered = cards
    .filter(c =>
      [c.name, c.company, c.email].join(' ').toLowerCase().includes(query.toLowerCase())
    )
    .sort((a, b) => a.name.localeCompare(b.name))

  const grouped = filtered.reduce((acc, c) => {
    acc[c.company] = acc[c.company] || []
    acc[c.company].push(c)
    return acc
  }, {})

  return (
    <div className="p-6 max-w-3xl mx-auto font-sans">
      <h1 className="text-2xl font-bold mb-4">📇 Визитки</h1>
      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 flex-1"
          placeholder="Поиск по имени, компании, email"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <button className="border px-4" onClick={addCard}>＋ Добавить</button>
      </div>

      {Object.keys(grouped).map(company => (
        <div key={company} className="mb-4">
          <h2 className="font-semibold text-lg">🏢 {company || 'Без компании'}</h2>
          <ul className="ml-4">
            {grouped[company].map((c, i) => (
              <li key={i}>• {c.name} — {c.email}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
        }
