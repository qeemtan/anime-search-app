import React from 'react'
import { Link, useLocation } from 'react-router-dom'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation()

  return (
    <div className="layout">
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">
            🎌 Anime Search
          </Link>
          {location.pathname !== '/' && (
            <Link to="/" className="back-button">
              ← Back to Search
            </Link>
          )}
        </div>
      </header>
      <main className="main">
        {children}
      </main>
    </div>
  )
}

export default Layout