import React from 'react'
import { Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div className="min-h-screen w-full flex flex-col">
      <header className="h-24 text-3xl bg-gray-600 text-white flex items-center justify-center font-bold">
        KMD Student DashBoard
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="h-20 text-lg bg-gray-600 text-white flex items-center justify-center">
        &copy; 2025 KMD
      </footer>
    </div>
  )
}

export default Layout