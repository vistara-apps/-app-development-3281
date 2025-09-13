import React, { useState } from 'react'
import { Check, Star } from 'lucide-react'
import Button from './Button'

const SubscriptionTierSelector = ({ onSelect, selectedTier }) => {
  const [loading, setLoading] = useState(null)

  const tiers = [
    {
      id: 'discovery',
      name: 'Discovery Box',
      price: 30,
      description: 'Perfect for trying local treasures',
      features: [
        '3-4 carefully curated items',
        'Artisan story cards',
        'Monthly delivery',
        'Community newsletter',
        'Support local makers'
      ],
      popular: false
    },
    {
      id: 'artisan',
      name: "Artisan's Choice",
      price: 50,
      description: 'A deeper dive into local craftsmanship',
      features: [
        '5-7 premium curated items',
        'Detailed artisan profiles',
        'Monthly delivery',
        'Exclusive artisan interviews',
        'Priority customer support',
        'Surprise seasonal items'
      ],
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium Collection',
      price: 75,
      description: 'The ultimate local artisan experience',
      features: [
        '8-10 exclusive premium items',
        'Video messages from artisans',
        'Monthly delivery',
        'Early access to new artisans',
        'Concierge customer support',
        'Limited edition items',
        'Annual artisan meet & greet'
      ],
      popular: false
    }
  ]

  const handleSelect = async (tier) => {
    setLoading(tier.id)
    await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
    setLoading(null)
    onSelect(tier)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {tiers.map((tier) => (
        <div
          key={tier.id}
          className={`card relative overflow-hidden ${
            tier.popular ? 'ring-2 ring-primary transform scale-105' : ''
          } ${selectedTier?.id === tier.id ? 'ring-2 ring-accent' : ''}`}
        >
          {tier.popular && (
            <div className="absolute top-0 right-0 bg-primary text-white px-3 py-1 text-sm font-medium rounded-bl-lg">
              <div className="flex items-center space-x-1">
                <Star className="h-4 w-4" />
                <span>Popular</span>
              </div>
            </div>
          )}
          
          <div className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
              <p className="text-gray-600 mb-4">{tier.description}</p>
              <div className="flex items-baseline justify-center">
                <span className="text-4xl font-bold text-gray-900">${tier.price}</span>
                <span className="text-gray-500 ml-2">/month</span>
              </div>
            </div>
            
            <ul className="space-y-4 mb-8">
              {tier.features.map((feature, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-gray-600">{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button
              variant={tier.popular ? 'primary' : 'outline'}
              className="w-full"
              loading={loading === tier.id}
              onClick={() => handleSelect(tier)}
            >
              {selectedTier?.id === tier.id ? 'Selected' : `Choose ${tier.name}`}
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SubscriptionTierSelector