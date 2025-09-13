import React from 'react'
import { Heart, MapPin } from 'lucide-react'

const ProductCard = ({ product, variant = 'default' }) => {
  const { name, description, imageUrl, price, artisan, category } = product

  return (
    <div className={`card p-6 group cursor-pointer ${variant === 'featured' ? 'ring-2 ring-primary' : ''}`}>
      <div className="aspect-square bg-gray-100 rounded-lg mb-4 overflow-hidden">
        {imageUrl ? (
          <img 
            src={imageUrl} 
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-2"></div>
              <span className="text-sm">Product Image</span>
            </div>
          </div>
        )}
      </div>
      
      <div className="space-y-2">
        <div className="flex items-start justify-between">
          <h3 className="font-semibold text-gray-900 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <button className="text-gray-400 hover:text-red-500 transition-colors">
            <Heart className="h-5 w-5" />
          </button>
        </div>
        
        <p className="text-gray-600 text-sm line-clamp-2">
          {description}
        </p>
        
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <MapPin className="h-4 w-4" />
          <span>{artisan?.name || 'Local Artisan'}</span>
        </div>
        
        <div className="flex items-center justify-between pt-2">
          <span className="text-lg font-semibold text-gray-900">
            ${price}
          </span>
          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
            {category}
          </span>
        </div>
      </div>
    </div>
  )
}

export default ProductCard