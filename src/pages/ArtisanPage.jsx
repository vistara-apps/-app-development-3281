import React, { useState } from 'react'
import { Search, MapPin, Filter, Heart, ExternalLink } from 'lucide-react'
import ArtisanProfile from '../components/ArtisanProfile'
import ProductCard from '../components/ProductCard'
import Button from '../components/Button'

const ArtisanPage = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'ceramics', name: 'Ceramics' },
    { id: 'textiles', name: 'Textiles' },
    { id: 'food', name: 'Food & Beverage' },
    { id: 'jewelry', name: 'Jewelry' },
    { id: 'woodwork', name: 'Woodwork' },
    { id: 'art', name: 'Art & Prints' }
  ]

  const locations = [
    { id: 'all', name: 'All Locations' },
    { id: 'pacific', name: 'Pacific Northwest' },
    { id: 'southwest', name: 'Southwest' },
    { id: 'midwest', name: 'Midwest' },
    { id: 'northeast', name: 'Northeast' },
    { id: 'southeast', name: 'Southeast' }
  ]

  const artisans = [
    {
      id: 1,
      name: 'Elena Rodriguez',
      bio: 'Master weaver specializing in traditional textile arts with modern designs.',
      story: 'Elena learned the art of weaving from her grandmother and has been creating beautiful textiles for over 15 years. Each piece tells a story of heritage and innovation.',
      location: 'Santa Fe, NM',
      region: 'southwest',
      category: 'textiles',
      imageUrl: null,
      products: ['Hand-woven Rugs', 'Textile Art', 'Blankets', 'Wall Hangings'],
      website: 'https://elenaweaves.com',
      featured: true
    },
    {
      id: 2,
      name: 'Marcus Chen',
      bio: 'Third-generation potter creating contemporary ceramics with traditional techniques.',
      story: 'Marcus combines ancient pottery methods passed down through his family with contemporary design aesthetics, creating pieces that bridge past and present.',
      location: 'Portland, OR',
      region: 'pacific',
      category: 'ceramics',
      imageUrl: null,
      products: ['Dinnerware Sets', 'Vases', 'Planters', 'Serving Bowls'],
      website: 'https://chenpottery.com',
      featured: false
    },
    {
      id: 3,
      name: 'Sarah Mitchell',
      bio: 'Artisan chocolatier crafting small-batch confections with locally sourced ingredients.',
      story: 'After studying in Belgium, Sarah returned home to create chocolates that celebrate local flavors and support regional farmers.',
      location: 'Asheville, NC',
      region: 'southeast',
      category: 'food',
      imageUrl: null,
      products: ['Artisan Chocolates', 'Truffle Collections', 'Seasonal Treats'],
      website: 'https://mountainchocolates.com',
      featured: true
    },
    {
      id: 4,
      name: 'David Thompson',
      bio: 'Sustainable furniture maker specializing in reclaimed wood pieces.',
      story: 'David transforms discarded wood into beautiful, functional furniture, giving new life to materials while creating heirloom pieces.',
      location: 'Burlington, VT',
      region: 'northeast',
      category: 'woodwork',
      imageUrl: null,
      products: ['Custom Furniture', 'Cutting Boards', 'Home Decor'],
      website: 'https://reclaimedcrafts.com',
      featured: false
    },
    {
      id: 5,
      name: 'Amelia Foster',
      bio: 'Jewelry designer creating nature-inspired pieces with ethically sourced materials.',
      story: 'Inspired by the natural beauty around her Michigan studio, Amelia creates jewelry that celebrates the connection between humanity and nature.',
      location: 'Ann Arbor, MI',
      region: 'midwest',
      category: 'jewelry',
      imageUrl: null,
      products: ['Handcrafted Rings', 'Necklaces', 'Earrings', 'Bracelets'],
      website: 'https://naturesjewelry.com',
      featured: false
    },
    {
      id: 6,
      name: 'Robert Kim',
      bio: 'Contemporary artist specializing in mixed media and printmaking.',
      story: 'Robert\'s art explores themes of identity and community, using traditional printmaking techniques to create contemporary visual narratives.',
      location: 'Oakland, CA',
      region: 'pacific',
      category: 'art',
      imageUrl: null,
      products: ['Limited Edition Prints', 'Original Artwork', 'Art Books'],
      website: 'https://robertkimart.com',
      featured: true
    }
  ]

  const featuredProducts = [
    {
      id: 1,
      name: 'Southwestern Tapestry',
      description: 'Hand-woven tapestry featuring traditional patterns in vibrant colors.',
      price: 245,
      category: 'Textiles',
      imageUrl: null,
      artisan: artisans.find(a => a.id === 1)
    },
    {
      id: 2,
      name: 'Ceramic Dinner Set',
      description: 'Beautiful stoneware dinner set, perfect for everyday dining or special occasions.',
      price: 185,
      category: 'Ceramics',
      imageUrl: null,
      artisan: artisans.find(a => a.id === 2)
    },
    {
      id: 3,
      name: 'Artisan Chocolate Collection',
      description: 'Curated selection of handcrafted chocolates featuring local flavors.',
      price: 45,
      category: 'Food',
      imageUrl: null,
      artisan: artisans.find(a => a.id === 3)
    }
  ]

  const filteredArtisans = artisans.filter(artisan => {
    const matchesSearch = artisan.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artisan.bio.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artisan.products.some(product => product.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || artisan.category === selectedCategory
    const matchesLocation = selectedLocation === 'all' || artisan.region === selectedLocation

    return matchesSearch && matchesCategory && matchesLocation
  })

  const featuredArtisans = filteredArtisans.filter(artisan => artisan.featured)

  return (
    <div className="min-h-screen bg-bg py-8 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Meet Our Artisans
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the talented creators behind the beautiful handcrafted items in your LocalBox. 
            Each artisan brings their unique story and passion to every piece.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card p-6 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search artisans or products..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Location Filter */}
            <div>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                {locations.map(location => (
                  <option key={location.id} value={location.id}>
                    {location.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-gray-600">
              Showing {filteredArtisans.length} of {artisans.length} artisans
            </p>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              More Filters
            </Button>
          </div>
        </div>

        {/* Featured Artisans */}
        {featuredArtisans.length > 0 && (
          <section className="mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Artisans</h2>
            <div className="space-y-8">
              {featuredArtisans.map(artisan => (
                <ArtisanProfile key={artisan.id} artisan={artisan} variant="detailed" />
              ))}
            </div>
          </section>
        )}

        {/* Featured Products */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} variant="featured" />
            ))}
          </div>
        </section>

        {/* All Artisans */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">All Artisans</h2>
          
          {filteredArtisans.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 mb-4">
                <Search className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">No artisans found</h3>
              <p className="text-gray-600">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredArtisans.map(artisan => (
                <ArtisanProfile key={artisan.id} artisan={artisan} variant="summary" />
              ))}
            </div>
          )}
        </section>

        {/* CTA Section */}
        <section className="mt-16 text-center">
          <div className="bg-primary bg-opacity-10 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Support Local Artisans
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Every LocalBox subscription directly supports local artisans and helps preserve traditional crafts. 
              Join our community and make a difference in your local economy.
            </p>
            <Button size="lg">
              Start Your Subscription
            </Button>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ArtisanPage