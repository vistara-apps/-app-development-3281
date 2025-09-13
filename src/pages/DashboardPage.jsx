import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Package, Truck, Calendar, Heart, Settings, CreditCard, MapPin, Star } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'
import ProductCard from '../components/ProductCard'
import Modal from '../components/Modal'

const DashboardPage = () => {
  const navigate = useNavigate()
  const { user, subscription, logout } = useApp()
  const [showSettingsModal, setShowSettingsModal] = useState(false)

  // Redirect if not logged in
  if (!user) {
    navigate('/')
    return null
  }

  const upcomingBox = {
    id: 'box_001',
    shipmentDate: new Date(Date.now() + 10 * 24 * 60 * 60 * 1000).toISOString(),
    theme: 'Autumn Harvest Collection',
    artisanCount: 4,
    itemCount: subscription?.tier === 'discovery' ? 4 : subscription?.tier === 'artisan' ? 6 : 9,
    estimatedValue: subscription?.tier === 'discovery' ? 65 : subscription?.tier === 'artisan' ? 95 : 135
  }

  const previousBoxes = [
    {
      id: 'box_002',
      shipmentDate: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
      theme: 'Summer Artisan Showcase',
      rating: 5,
      items: [
        {
          id: 1,
          name: 'Handwoven Basket',
          artisan: 'Willow Creek Crafts',
          rating: 5
        },
        {
          id: 2,
          name: 'Lavender Soap Set',
          artisan: 'Mountain Meadow Farm',
          rating: 5
        },
        {
          id: 3,
          name: 'Ceramic Wine Glasses',
          artisan: 'Potter\'s Wheel Studio',
          rating: 4
        }
      ]
    },
    {
      id: 'box_003',
      shipmentDate: new Date(Date.now() - 50 * 24 * 60 * 60 * 1000).toISOString(),
      theme: 'Spring Renewal Collection',
      rating: 5,
      items: [
        {
          id: 4,
          name: 'Hand-knitted Throw',
          artisan: 'Cozy Corner Textiles',
          rating: 5
        },
        {
          id: 5,
          name: 'Artisan Coffee Blend',
          artisan: 'Roasted Right Roastery',
          rating: 5
        }
      ]
    }
  ]

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const getTierDisplayName = (tier) => {
    const tierNames = {
      discovery: 'Discovery Box',
      artisan: "Artisan's Choice",
      premium: 'Premium Collection'
    }
    return tierNames[tier] || tier
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-bg py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
            Welcome back, {user.firstName}!
          </h1>
          <p className="text-gray-600">
            Manage your subscription and discover your artisan journey
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Next Box */}
            <div className="card p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-gray-900">Your Next Box</h2>
                <div className="flex items-center text-primary">
                  <Truck className="h-5 w-5 mr-2" />
                  <span className="text-sm font-medium">Ships {formatDate(upcomingBox.shipmentDate)}</span>
                </div>
              </div>

              <div className="bg-gradient-to-r from-primary to-primary-dark rounded-lg p-6 text-white mb-6">
                <h3 className="text-xl font-semibold mb-2">{upcomingBox.theme}</h3>
                <p className="text-gray-100 mb-4">
                  Featuring handcrafted items from {upcomingBox.artisanCount} local artisans
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="block text-gray-200">Items</span>
                    <span className="font-semibold">{upcomingBox.itemCount} pieces</span>
                  </div>
                  <div>
                    <span className="block text-gray-200">Est. Value</span>
                    <span className="font-semibold">${upcomingBox.estimatedValue}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-sm text-gray-600">
                <span>Tracking information will be available when your box ships</span>
                <Button variant="outline" size="sm">
                  <Calendar className="h-4 w-4 mr-2" />
                  Skip This Month
                </Button>
              </div>
            </div>

            {/* Previous Boxes */}
            <div className="card p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">Previous Boxes</h2>
              
              <div className="space-y-6">
                {previousBoxes.map((box) => (
                  <div key={box.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">{box.theme}</h3>
                        <p className="text-gray-600">Delivered {formatDate(box.shipmentDate)}</p>
                      </div>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-5 w-5 ${
                              i < box.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'
                            }`} 
                          />
                        ))}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {box.items.slice(0, 3).map((item) => (
                        <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                          <div className="w-12 h-12 bg-gray-200 rounded-lg flex-shrink-0"></div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-gray-900 truncate">{item.name}</p>
                            <p className="text-sm text-gray-600 truncate">{item.artisan}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-4 flex justify-end">
                      <Button variant="outline" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Subscription Info */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Subscription Details</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Plan</span>
                  <span className="font-medium text-primary">
                    {getTierDisplayName(subscription?.tier)}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Status</span>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    Active
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Next Billing</span>
                  <span className="font-medium">
                    {formatDate(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000))}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Monthly Cost</span>
                  <span className="font-medium">
                    ${subscription?.tier === 'discovery' ? '30' : subscription?.tier === 'artisan' ? '50' : '75'}
                  </span>
                </div>
              </div>
              
              <div className="mt-6 space-y-3">
                <Button variant="outline" size="sm" className="w-full">
                  <CreditCard className="h-4 w-4 mr-2" />
                  Update Payment
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="w-full"
                  onClick={() => setShowSettingsModal(true)}
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Manage Subscription
                </Button>
              </div>
            </div>

            {/* Delivery Address */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Delivery Address</h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex items-start space-x-2">
                  <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                  <div>
                    <p>{user.firstName} {user.lastName}</p>
                    <p>{user.address}</p>
                    <p>{user.city}, {user.state} {user.zipCode}</p>
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm" className="w-full mt-4">
                Update Address
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Heart className="h-4 w-4 mr-2" />
                  Favorite Artisans
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Package className="h-4 w-4 mr-2" />
                  Gift a Box
                </Button>
                <Button variant="outline" size="sm" className="w-full justify-start">
                  <Star className="h-4 w-4 mr-2" />
                  Leave Reviews
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Settings Modal */}
        <Modal
          isOpen={showSettingsModal}
          onClose={() => setShowSettingsModal(false)}
          title="Subscription Settings"
          maxWidth="max-w-lg"
        >
          <div className="space-y-6">
            <div>
              <h4 className="font-semibold text-gray-900 mb-4">Manage Your Subscription</h4>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  Change Plan
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Pause Subscription
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Update Preferences
                </Button>
                <Button variant="outline" className="w-full justify-start text-red-600 hover:text-red-700">
                  Cancel Subscription
                </Button>
              </div>
            </div>
            
            <div className="border-t pt-6">
              <h4 className="font-semibold text-gray-900 mb-4">Account Settings</h4>
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start">
                  Update Profile
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  Privacy Settings
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start text-red-600 hover:text-red-700"
                  onClick={handleLogout}
                >
                  Sign Out
                </Button>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  )
}

export default DashboardPage