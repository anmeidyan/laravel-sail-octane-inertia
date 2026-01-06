import React from 'react';
import MainLayout from '../Layouts/MainLayout';

const About = () => {
    return <h1>Isi About</h1>
};

About.layout = page => <MainLayout children={page} />

export default About;