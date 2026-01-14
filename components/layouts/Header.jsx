import React from 'react'

export default function Header() {
    return (
        <nav className="navbar px-5 md:px-24 w-screen fixed transition-colors ease duration-500 backdrop-filter backdrop-blur-md inset-0  bg-opacity-50 flex flex-row justify-between items-center h-16 z-50 ">
            <div>
                <h1 className="text-xl font-semibold ml-2 md:ml-0 transition-colors ease duration-500 ">Rahman Al Aziz</h1>
            </div>
        </nav>
    )
}
