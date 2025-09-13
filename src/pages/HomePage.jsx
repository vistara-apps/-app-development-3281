import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Package, Heart, Users, Truck, Star, Play } from 'lucide-react'
import Button from '../components/Button'
import ProductCard from '../components/ProductCard'
import ArtisanProfile from '../components/ArtisanProfile'
import Modal from '../components/Modal'

const HomePage = () => {
  const [showVideoModal, setShowVideoModal] = useState(false)

  const featuredProducts = [
    {
      id: 1,
      name: 'Handcrafted Ceramic Mug',
      description: 'Beautiful handmade ceramic mug with unique glaze patterns, perfect for your morning coffee.',
      price: 28,
      category: 'Ceramics',
      imageUrl: null,
      artisan: { name: 'Sarah Chen Pottery' }
    },
    {
      id: 2,
      name: 'Artisan Honey Set',
      description: 'Raw wildflower honey from local beekeepers, includes three unique flavor profiles.',
      price: 35,
      category: 'Food',
      imageUrl: null,
      artisan: { name: 'Golden Hive Farm' }
    },
    {
      id: 3,
      name: 'Hand-Knitted Scarf',
      description: 'Luxuriously soft merino wool scarf, hand-knitted with traditional patterns.',
      price: 65,
      category: 'Textiles',
      imageUrl: null,
      artisan: { name: 'Mountain Wool Co.' }
    }
  ]

  const featuredArtisan = {
    name: 'Elena Rodriguez',
    bio: 'Master weaver specializing in traditional textile arts with modern designs.',
    story: 'Elena learned the art of weaving from her grandmother and has been creating beautiful textiles for over 15 years. Each piece tells a story of heritage and innovation.',
    location: 'Santa Fe, NM',
    imageUrl: null,
    products: ['Hand-woven Rugs', 'Textile Art', 'Blankets', 'Wall Hangings']
  }

  const stats = [
    { label: 'Local Artisans', value: '150+' },
    { label: 'Happy Subscribers', value: '2,500+' },
    { label: 'Boxes Delivered', value: '15,000+' },
    { label: 'Communities Supported', value: '25+' }
  ]

  const testimonials = [
    {
      name: 'Jessica Thompson',
      location: 'Portland, OR',
      text: "Every box is like Christmas morning! I've discovered so many talented local artists through LocalBox Curator.",
      rating: 5
    },
    {
      name: 'Michael Chen',
      location: 'Austin, TX',
      text: "The quality is amazing and I love reading about each artisan's story. It feels great supporting local creators.",
      rating: 5
    },
    {
      name: 'Sarah Williams',
      location: 'Denver, CO',
      text: "Perfect gifts for friends and family. Everyone asks where I find such unique, beautiful items!",
      rating: 5
    }
  ]

  return (
    <div className="space-y-16 sm:space-y-24">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary to-primary-dark">
        <div className="absolute inset-0 bg-black bg-opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Discover Local
                <span className="block text-accent-light">Artisan Treasures</span>
              </h1>
              <p className="text-xl text-gray-100 max-w-lg">
                Curated monthly boxes featuring handcrafted goods from talented local artisans. 
                Support your community while discovering unique treasures.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/subscribe">
                  <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="w-full sm:w-auto bg-transparent border-white text-white hover:bg-white hover:text-primary"
                  onClick={() => setShowVideoModal(true)}
                >
                  <Play className="mr-2 h-5 w-5" />
                  Watch Story
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square bg-white bg-opacity-20 rounded-2xl p-8 backdrop-blur-sm">
                <div className="w-full h-full bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <Package className="h-24 w-24 mx-auto mb-4" />
                    <p className="text-lg font-medium">LocalBox Plus</p>
                    <p className="text-sm">Curated with Love</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            How LocalBox Works
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Simple steps to start your journey of discovering local artisan treasures
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          <div className="text-center group">
            <div className="w-20 h-20 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <Package className="h-10 w-10 text-primary group-hover:text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Choose Your Box</h3>
            <p className="text-gray-600">
              Select from three subscription tiers, each carefully curated to match your preferences and budget.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <Heart className="h-10 w-10 text-primary group-hover:text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">We Curate</h3>
            <p className="text-gray-600">
              Our team carefully selects unique items from local artisans, complete with their inspiring stories.
            </p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 bg-primary bg-opacity-10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <Truck className="h-10 w-10 text-primary group-hover:text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4">Delivered Monthly</h3>
            <p className="text-gray-600">
              Receive your curated box at your doorstep every month, filled with local treasures and stories.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-gray-50 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              Featured This Month
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover some of the amazing artisan products featured in our recent boxes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} variant="default" />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/subscribe">
              <Button size="lg">
                Start Your Subscription
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Artisan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Artisan Spotlight
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the talented creators behind the beautiful handcrafted items in your boxes
          </p>
        </div>

        <ArtisanProfile artisan={featuredArtisan} variant="detailed" />

        <div className="text-center mt-12">
          <Link to="/artisans">
            <Button variant="outline" size="lg">
              <Users className="mr-2 h-5 w-5" />
              Meet All Artisans
            </Button>
          </Link>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-primary py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              What Our Subscribers Say
            </h2>
            <p className="text-xl text-gray-100 max-w-3xl mx-auto">
              Join thousands of happy customers who love discovering local artisan treasures
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-8 text-white">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-100 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold">{testimonial.name}</p>
                  <p className="text-gray-200 text-sm">{testimonial.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gray-50 rounded-2xl p-12 sm:p-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Ready to Discover Local Treasures?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Join our community of local product lovers and support artisans in your area. 
            Start your subscription today and get your first box delivered next month.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/subscribe">
              <Button size="lg" className="w-full sm:w-auto">
                Choose Your Box
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/artisans">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Meet the Artisans
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Video Modal */}
      <Modal
        isOpen={showVideoModal}
        onClose={() => setShowVideoModal(false)}
        title="Our Story"
        maxWidth="max-w-4xl"
      >
        <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center">
          <div className="text-center text-gray-500">
            <Play className="h-16 w-16 mx-auto mb-4" />
            <p className="text-lg">Video: The LocalBox Curator Story</p>
            <p className="text-sm">How we connect communities through artisan crafts</p>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default HomePage