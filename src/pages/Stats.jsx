import React from 'react'
import { useBooks } from '../context/BookContext'
import useBookStats from '../hooks/useBookStats'

export default function Stats(){
  const { books } = useBooks()
  const stats = useBookStats(books)
  return (
    <div className="page">
      <h2>Statistik</h2>
      <p>Total buku: {stats.total}</p>
      <ul>
        <li>Milik: {stats.byStatus.milik || 0}</li>
        <li>Sedang dibaca: {stats.byStatus.baca || 0}</li>
        <li>Ingin dibeli: {stats.byStatus.beli || 0}</li>
      </ul>
    </div>
  )
}
