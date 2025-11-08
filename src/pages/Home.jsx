import React, { useState } from 'react'
import BookForm from '../components/BookForm/BookForm'
import BookList from '../components/BookList/BookList'
import BookFilter from '../components/BookFilter/BookFilter'
import { useBooks } from '../context/BookContext'

export default function Home(){
  const [filter, setFilter] = useState('')
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const { books } = useBooks()

  return (
    <div className="page">
      <div className="toolbar">
        <div>
          <button className="btn primary" onClick={() => setShowForm(s => !s)}>{showForm ? 'Tutup' : 'Tambah Buku'}</button>
        </div>
        <BookFilter value={filter} onChange={setFilter} search={search} onSearchChange={setSearch} />
      </div>

      {showForm && <BookForm onClose={() => setShowForm(false)} />}

      <BookList filter={filter} search={search} />

      <div className="summary card small">
        <strong>Total buku:</strong> {books.length}
      </div>
    </div>
  )
}
