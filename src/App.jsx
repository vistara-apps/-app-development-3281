import React from 'react'
import { Routes, Route } from 'react-router-dom'
import AppShell from './components/AppShell'
import HomePage from './pages/HomePage'
import SubscriptionPage from './pages/SubscriptionPage'
import DashboardPage from './pages/DashboardPage'
import ArtisanPage from './pages/ArtisanPage'
import { AppProvider } from './context/AppContext'

function App() {
  return (
    <AppProvider>
      <AppShell>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/subscribe" element={<SubscriptionPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/artisans" element={<ArtisanPage />} />
        </Routes>
      </AppShell>
    </AppProvider>
  )
}

export default App