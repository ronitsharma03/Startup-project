import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      {/* Hero Section */}
      <div className="text-center mb-20 animate-fade-in">
        <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6">
          <span className="gradient-text">Wobble Head Toys</span>
        </h1>
        <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-2xl mx-auto leading-relaxed">
          Premium collectible wobble head toys featuring your favorite anime and cartoon characters
        </p>
        <Link to="/products" className="btn-primary text-lg inline-flex items-center space-x-2">
          <span>Shop Collection</span>
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-8 mb-20">
        <div className="card-hover p-8 text-center animate-slide-up">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-anime-purple rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">Anime Characters</h3>
          <p className="text-gray-600 leading-relaxed">Curated collection of popular anime characters from top series</p>
        </div>
        <div className="card-hover p-8 text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="w-16 h-16 bg-gradient-to-br from-secondary to-anime-pink rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
          </div>
          <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">Cartoon Characters</h3>
          <p className="text-gray-600 leading-relaxed">Classic and modern cartoon favorites for all ages</p>
        </div>
        <div className="card-hover p-8 text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="w-16 h-16 bg-gradient-to-br from-accent to-cartoon-yellow rounded-2xl flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
            </svg>
          </div>
          <h3 className="text-xl font-heading font-semibold text-gray-900 mb-3">Premium Quality</h3>
          <p className="text-gray-600 leading-relaxed">Handcrafted with attention to detail and durability</p>
        </div>
      </div>

      {/* Categories */}
      <div className="grid md:grid-cols-2 gap-8">
        <Link to="/products?category=anime" className="card-hover overflow-hidden group">
          <div className="relative h-80 bg-gradient-to-br from-primary via-anime-purple to-secondary">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl opacity-20 group-hover:opacity-30 transition-opacity">🎌</div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
              <h2 className="text-3xl font-heading font-bold text-white mb-2">Anime Collection</h2>
              <p className="text-lg text-gray-200">Explore premium anime character wobble heads</p>
              <div className="mt-4 inline-flex items-center text-white font-medium group-hover:translate-x-2 transition-transform">
                <span>View Collection</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
        </Link>

        <Link to="/products?category=cartoon" className="card-hover overflow-hidden group">
          <div className="relative h-80 bg-gradient-to-br from-accent via-cartoon-yellow to-anime-orange">
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-6xl opacity-20 group-hover:opacity-30 transition-opacity">🎨</div>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
              <h2 className="text-3xl font-heading font-bold text-white mb-2">Cartoon Collection</h2>
              <p className="text-lg text-gray-200">Discover timeless cartoon character collectibles</p>
              <div className="mt-4 inline-flex items-center text-white font-medium group-hover:translate-x-2 transition-transform">
                <span>View Collection</span>
                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  )
}

export default Home

