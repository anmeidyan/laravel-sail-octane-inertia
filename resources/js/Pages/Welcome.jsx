import React from 'react';

export default function Welcome({ user }) {
    return (
        <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
            <h1>Halo dari React + FrankenPHP!</h1>
            <p>Selamat datang, {user.name}.</p>
            <button onClick={() => alert('React Berjalan!')} style={{ padding: '10px 20px', cursor: 'pointer' }}>
                Klik Saya
            </button>
        </div>
    );
}