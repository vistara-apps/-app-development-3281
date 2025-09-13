import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [subscription, setSubscription] = useState(null)
  const [cart, setCart] = useState([])

  const login = (userData) => {
    setUser(userData)
  }

  const logout = () => {
    setUser(null)
    setSubscription(null)
  }

  const subscribe = (tier) => {
    const subscriptionData = {
      id: 'sub_' + Date.now(),
      tier,
      startDate: new Date().toISOString(),
      status: 'active',
      nextDelivery: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
    setSubscription(subscriptionData)
  }

  const value = {
    user,
    subscription,
    cart,
    login,
    logout,
    subscribe,
    setCart
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}