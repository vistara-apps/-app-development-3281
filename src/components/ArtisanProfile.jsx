import React from 'react'
import { MapPin, ExternalLink, Heart } from 'lucide-react'

const ArtisanProfile = ({ artisan, variant = 'summary' }) => {
  const { name, bio, story, contactInfo, website, imageUrl, location, products } = artisan

  if (variant === 'summary') {
    return (
      <div className="card p-6">
        <div className="flex items-start space-x-4">
          <div className="w-16 h-16 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden">
            {imageUrl ? (
              <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <span className="text-xs text-center">Photo</span>
              </div>
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">{name}</h3>
            <div className="flex items-center space-x-1 text-sm text-gray-500 mb-2">
              <MapPin className="h-4 w-4" />
              <span>{location || 'Local Area'}</span>
            </div>
            <p className="text-gray-600 text-sm line-clamp-2">{bio}</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card p-8">
      <div className="flex flex-col md:flex-row md:items-start md:space-x-6">
        <div className="w-32 h-32 bg-gray-100 rounded-lg flex-shrink-0 overflow-hidden mb-6 md:mb-0">
          {imageUrl ? (
            <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <span className="text-sm text-center">Artisan Photo</span>
            </div>
          )}
        </div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{name}</h2>
              <div className="flex items-center space-x-1 text-gray-500 mb-4">
                <MapPin className="h-5 w-5" />
                <span>{location || 'Local Area'}</span>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                <Heart className="h-6 w-6" />
              </button>
              {website && (
                <a
                  href={website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-gray-400 hover:text-primary transition-colors"
                >
                  <ExternalLink className="h-6 w-6" />
                </a>
              )}
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">About</h3>
              <p className="text-gray-600">{bio}</p>
            </div>
            
            {story && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Their Story</h3>
                <p className="text-gray-600">{story}</p>
              </div>
            )}
            
            {products && products.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Featured Products</h3>
                <div className="flex flex-wrap gap-2">
                  {products.slice(0, 3).map((product, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-primary bg-opacity-10 text-primary text-sm rounded-full"
                    >
                      {product}
                    </span>
                  ))}
                  {products.length > 3 && (
                    <span className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-full">
                      +{products.length - 3} more
                    </span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ArtisanProfile