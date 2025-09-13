import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Check, ArrowLeft, CreditCard, Shield } from 'lucide-react'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'
import SubscriptionTierSelector from '../components/SubscriptionTierSelector'
import Modal from '../components/Modal'

const SubscriptionPage = () => {
  const navigate = useNavigate()
  const { subscribe, login } = useApp()
  const [selectedTier, setSelectedTier] = useState(null)
  const [showCheckout, setShowCheckout] = useState(false)
  const [checkoutStep, setCheckoutStep] = useState('info') // info, payment, confirmation
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: ''
  })
  const [loading, setLoading] = useState(false)

  const handleTierSelect = (tier) => {
    setSelectedTier(tier)
  }

  const handleSubscribe = () => {
    if (!selectedTier) return
    setShowCheckout(true)
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNextStep = () => {
    if (checkoutStep === 'info') {
      setCheckoutStep('payment')
    } else if (checkoutStep === 'payment') {
      handleCompleteSubscription()
    }
  }

  const handleCompleteSubscription = async () => {
    setLoading(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    // Create user and subscription
    const userData = {
      email: formData.email,
      firstName: formData.firstName,
      lastName: formData.lastName,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode
    }
    
    login(userData)
    subscribe(selectedTier.id)
    
    setCheckoutStep('confirmation')
    setLoading(false)
  }

  const handleCloseCheckout = () => {
    setShowCheckout(false)
    setCheckoutStep('info')
  }

  const benefits = [
    'Carefully curated local products',
    'Detailed artisan stories and profiles',
    'Monthly delivery to your door',
    'Support local communities',
    'Cancel anytime',
    'Satisfaction guarantee'
  ]

  return (
    <div className="min-h-screen bg-bg py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-8 transition-colors"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            Back to Home
          </button>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Choose Your LocalBox
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select the perfect subscription to start discovering amazing local artisan products
          </p>
        </div>

        {/* Subscription Tiers */}
        <div className="mb-16">
          <SubscriptionTierSelector 
            onSelect={handleTierSelect}
            selectedTier={selectedTier}
          />
        </div>

        {/* Benefits */}
        <div className="bg-surface rounded-lg p-8 mb-8">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
            What's Included in Every Box
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Check className="h-5 w-5 text-primary flex-shrink-0" />
                <span className="text-gray-600">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Subscribe Button */}
        <div className="text-center">
          <Button
            size="lg"
            onClick={handleSubscribe}
            disabled={!selectedTier}
            className="px-12"
          >
            {selectedTier 
              ? `Subscribe to ${selectedTier.name} - $${selectedTier.price}/month`
              : 'Select a plan to continue'
            }
          </Button>
          
          {selectedTier && (
            <p className="text-gray-500 mt-4">
              Cancel anytime. No commitments. First box ships within 5-7 business days.
            </p>
          )}
        </div>
      </div>

      {/* Checkout Modal */}
      <Modal
        isOpen={showCheckout}
        onClose={handleCloseCheckout}
        title={
          checkoutStep === 'info' ? 'Shipping Information' :
          checkoutStep === 'payment' ? 'Payment Details' :
          'Subscription Confirmed!'
        }
        maxWidth="max-w-2xl"
      >
        {checkoutStep === 'info' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="input"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Street Address
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  State
                </label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ZIP Code
                </label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  className="input"
                  required
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <Button variant="outline" onClick={handleCloseCheckout}>
                Cancel
              </Button>
              <Button onClick={handleNextStep}>
                Continue to Payment
              </Button>
            </div>
          </div>
        )}

        {checkoutStep === 'payment' && (
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-2">Order Summary</h4>
              <div className="flex justify-between">
                <span>{selectedTier?.name}</span>
                <span>${selectedTier?.price}/month</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Name on Card
              </label>
              <input
                type="text"
                name="nameOnCard"
                value={formData.nameOnCard}
                onChange={handleInputChange}
                className="input"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Card Number
              </label>
              <input
                type="text"
                name="cardNumber"
                value={formData.cardNumber}
                onChange={handleInputChange}
                placeholder="1234 5678 9012 3456"
                className="input"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Expiry Date
                </label>
                <input
                  type="text"
                  name="expiryDate"
                  value={formData.expiryDate}
                  onChange={handleInputChange}
                  placeholder="MM/YY"
                  className="input"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  CVV
                </label>
                <input
                  type="text"
                  name="cvv"
                  value={formData.cvv}
                  onChange={handleInputChange}
                  placeholder="123"
                  className="input"
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Shield className="h-4 w-4" />
              <span>Your payment information is secure and encrypted</span>
            </div>

            <div className="flex justify-end space-x-4">
              <Button variant="outline" onClick={() => setCheckoutStep('info')}>
                Back
              </Button>
              <Button onClick={handleNextStep} loading={loading}>
                <CreditCard className="mr-2 h-4 w-4" />
                Complete Subscription
              </Button>
            </div>
          </div>
        )}

        {checkoutStep === 'confirmation' && (
          <div className="text-center space-y-6">
            <div className="w-16 h-16 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto">
              <Check className="h-8 w-8 text-primary" />
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Welcome to LocalBox!
              </h3>
              <p className="text-gray-600 mb-6">
                Your subscription to <strong>{selectedTier?.name}</strong> has been confirmed. 
                Your first box will arrive within 5-7 business days.
              </p>
            </div>

            <div className="bg-gray-50 p-4 rounded-lg text-left">
              <h4 className="font-semibold text-gray-900 mb-2">What's Next?</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• You'll receive a confirmation email shortly</li>
                <li>• Your first box will ship within 5-7 business days</li>
                <li>• Track your subscription in your dashboard</li>
                <li>• Discover amazing local artisan stories</li>
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => navigate('/dashboard')} className="flex-1">
                Go to Dashboard
              </Button>
              <Button variant="outline" onClick={() => navigate('/')} className="flex-1">
                Back to Home
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default SubscriptionPage