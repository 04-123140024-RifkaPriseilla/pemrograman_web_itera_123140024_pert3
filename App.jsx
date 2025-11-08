import React, { useState } from 'react';

export default function App() {
  const [message, setMessage] = useState('');

  const handleClick = () => {
    setMessage('Item berhasil ditambahkan!');
  };

  return (
    <div data-testid="app-root">
      <h1>Aplikasi Manajemen Buku Pribadi</h1>
      <button onClick={handleClick}>Tambah</button>
      {message && <p>{message}</p>}
    </div>
  );
}
