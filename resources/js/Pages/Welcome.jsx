import React from 'react';
import MainLayout from '../Layouts/MainLayout';

const Welcome = () => {
    return <h1>Isi Konten</h1>
};

Welcome.layout = page => <MainLayout children={page} />

export default Welcome;