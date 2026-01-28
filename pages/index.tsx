import React from 'react';
import Link from 'next/link';

export default function HomePage() {
    return (
        <div>
            <h1>Welcome to SongBox!</h1>
            <Link href="/login">
                <button>login</button>
            </Link>
        </div>
    );
};