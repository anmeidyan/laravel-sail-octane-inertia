import React from 'react';
import { Link, usePage } from '@inertiajs/react';

export default function MainLayout({ children }) {
    const { auth, appName } = usePage().props;
    return (
        <div>
            <nav>Navbar</nav>
            <main>{children}</main> {/* HARUS ADA INI */}
        </div>
    );
}