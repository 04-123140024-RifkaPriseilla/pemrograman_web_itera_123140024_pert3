import React from 'react'

export default function BookFilter({ value, onChange, search, onSearchChange }){
  return (
    <div className="filter-row">
      <select value={value} onChange={e => onChange(e.target.value)}>
        <option value="">Semua</option>
        <option value="milik">Milik</option>
        <option value="baca">Sedang dibaca</option>
        <option value="beli">Ingin dibeli</option>
      </select>
      <input placeholder="Cari judul atau penulis..." value={search} onChange={e => onSearchChange(e.target.value)} />
    </div>
  )
}
