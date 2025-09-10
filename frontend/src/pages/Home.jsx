import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  ShoppingBag, 
  Users, 
  Star, 
  Zap,
  Shield,
  Smartphone,
  Headphones,
  Camera,
  Watch,
  TrendingUp,
  Award,
  Globe,
  Heart,
  Lock,
  Eye,
  Plus,
  IndianRupee
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useState, useEffect } from 'react';
import axios from 'axios';


const Home = () => {
  const { isAuthenticated, user } = useAuth();
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalCategories: 7,
    successRate: '99.9%'
  });

  useEffect(() => {
    fetchFeaturedProducts();
    fetchStats();
  }, []);

  const fetchFeaturedProducts = async () => {
    try {
      const response = await axios.get('/products?limit=6&sort=-createdAt');
      setFeaturedProducts(response.data.data.products);
    } catch (error) {
      console.error('Error fetching featured products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/products?limit=1');
      setStats(prev => ({
        ...prev,
        totalProducts: response.data.data.pagination.totalItems
      }));
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const features = [
    {
      icon: ShoppingBag,
      title: 'Easy Product Management',
      description: 'Add, edit, and manage your products with our intuitive interface.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Users,
      title: 'User-Friendly',
      description: 'Designed with user experience in mind for seamless navigation.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Your data is protected with enterprise-grade security measures.',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Optimized performance for quick loading and smooth interactions.',
      color: 'from-yellow-500 to-yellow-600'
    }
  ];

  const categories = [
    { icon: Smartphone, name: 'Electronics', count: '1.2k+', color: 'bg-blue-500' },
    { icon: Headphones, name: 'Audio', count: '800+', color: 'bg-purple-500' },
    { icon: Camera, name: 'Photography', count: '600+', color: 'bg-green-500' },
    { icon: Watch, name: 'Accessories', count: '900+', color: 'bg-orange-500' },
  ];

  const statsData = [
    { label: 'Products Listed', value: `${stats.totalProducts}+`, icon: ShoppingBag },
    { label: 'Happy Users', value: '1,000+', icon: Users },
    { label: 'Categories', value: `${stats.totalCategories}+`, icon: Star },
    { label: 'Success Rate', value: stats.successRate, icon: Zap },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900 py-20 lg:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6">
                Welcome to{' '}
                <span className="gradient-text">ProductHub</span>
              </h1>
              <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-3xl mx-auto">
                Discover, manage, and showcase amazing products with our modern, 
                intuitive platform designed for the digital age.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              {isAuthenticated ? (
                <>
                  <Link
                    to="/products"
                    className="btn-primary text-lg px-8 py-4 group"
                  >
                    <Eye className="mr-2 h-5 w-5" />
                    View Products
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                  <Link
                    to="/add-product"
                    className="btn-outline text-lg px-8 py-4 group"
                  >
                    <Plus className="mr-2 h-5 w-5" />
                    Add Product
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="btn-primary text-lg px-8 py-4 group"
                  >
                    <Lock className="mr-2 h-5 w-5" />
                    Login to View Products
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                  </Link>
                  <Link
                    to="/register"
                    className="btn-outline text-lg px-8 py-4"
                  >
                    Get Started
                  </Link>
                </>
              )}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
            >
              {statsData.map((stat, index) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="text-center">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-lg mb-3">
                      <Icon className="h-6 w-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-1">
                      {stat.value}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-300">
                      {stat.label}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-secondary-200 dark:bg-secondary-800 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-20 left-20 w-12 h-12 bg-accent-200 dark:bg-accent-800 rounded-full opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Why Choose ProductHub?
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Experience the perfect blend of functionality and design with our cutting-edge features.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10, scale: 1.05 }}
                  className="card text-center group"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${feature.color} rounded-xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300">
                    {feature.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {isAuthenticated && (
        <section className="py-20 bg-white dark:bg-dark-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
                Featured Products
              </h2>
              <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
                Discover the latest and most popular products from our community.
              </p>
            </motion.div>

            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, index) => (
                  <div key={index} className="card animate-pulse">
                    <div className="h-48 bg-slate-200 dark:bg-dark-700 rounded-lg mb-4"></div>
                    <div className="h-4 bg-slate-200 dark:bg-dark-700 rounded mb-2"></div>
                    <div className="h-4 bg-slate-200 dark:bg-dark-700 rounded w-3/4"></div>
                  </div>
                ))}
              </div>
            ) : featuredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredProducts.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -8, scale: 1.03 }}
                    className="bg-white dark:bg-dark-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer overflow-hidden border border-slate-200 dark:border-dark-700"
                  >
                    {/* Product Image */}
                    
                    
                    {/* Product Info */}
                    <div className="p-6">
                      {/* Product Name and Price */}
                      <div className="mb-4">
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200 line-clamp-1">
                          {product.name}
                        </h3>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <IndianRupee className="w-5 h-5 text-success-600" />
                            <span className="text-2xl font-bold text-success-600 dark:text-success-400">
                              {product.price.toFixed(2)}
                            </span>
                          </div>
                          <div className="flex items-center space-x-1 text-sm text-slate-500 dark:text-slate-400">
                            {/* <Package className="w-4 h-4" /> */}
                            <span>{product.stock}</span>
                          </div>
                        </div>
                      </div>
                      
                      {/* Description */}
                      <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                      
                      {/* Creator and Action */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-dark-700">
                        <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                          by {product.createdBy.name}
                        </span>
                        <Link
                          to={`/products/${product._id}`}
                          className="inline-flex items-center space-x-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium rounded-lg transition-colors duration-200 group/link"
                        >
                          <span>View Details</span>
                          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200" />
                        </Link>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <ShoppingBag className="w-16 h-16 text-slate-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                  No Products Yet
                </h3>
                <p className="text-slate-600 dark:text-slate-300 mb-6">
                  Be the first to add a product to our platform!
                </p>
                <Link
                  to="/add-product"
                  className="btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Link>
              </div>
            )}

            {featuredProducts.length > 0 && (
              <div className="text-center mt-12">
                <Link
                  to="/products"
                  className="btn-outline text-lg px-8 py-4 group"
                >
                  View All Products
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Categories Section */}
      <section className="py-20 bg-slate-50 dark:bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">
              Popular Categories
            </h2>
            <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Explore our diverse range of product categories and find exactly what you're looking for.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                  className="card text-center group cursor-pointer"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${category.color} rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {category.count} products
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-secondary-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of users who trust ProductHub for their product management needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {!isAuthenticated ? (
                <>
                  <Link
                    to="/register"
                    className="btn bg-white text-primary-600 hover:bg-slate-100 text-lg px-8 py-4"
                  >
                    <Users className="w-5 h-5 mr-2" />
                    Sign Up Now
                  </Link>
                  <Link
                    to="/login"
                    className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
                  >
                    <Lock className="w-5 h-5 mr-2" />
                    Login to View Products
                  </Link>
                </>
              ) : (
                <>
                  <Link
                    to="/products"
                    className="btn bg-white text-primary-600 hover:bg-slate-100 text-lg px-8 py-4"
                  >
                    <Eye className="w-5 h-5 mr-2" />
                    View All Products
                  </Link>
                  <Link
                    to="/add-product"
                    className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600 text-lg px-8 py-4"
                  >
                    <Plus className="w-5 h-5 mr-2" />
                    Add New Product
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;