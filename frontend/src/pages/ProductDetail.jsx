import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Edit, 
  Trash2, 
  IndianRupee, 
  Package, 
  Tag, 
  User, 
  Calendar,
  Eye,
  Heart
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import LoadingSpinner from '../components/UI/LoadingSpinner';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`/products/${id}`);
      setProduct(response.data.data.product);
    } catch (error) {
      console.error('Fetch product error:', error);
      setError('Product not found');
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    navigate(`/products/${product._id}/edit`);
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?\n\nThis action cannot be undone.`
    );
    
    if (confirmed) {
      try {
        await axios.delete(`/products/${product._id}`);
        toast.success('Product deleted successfully');
        navigate('/products');
      } catch (error) {
        console.error('Delete product error:', error);
        if (error.response?.data?.message) {
          toast.error(error.response.data.message);
        } else {
          toast.error('Failed to delete product');
        }
      }
    }
  };

  const canEdit = user && (
    user._id === product?.createdBy._id || 
    user.id === product?.createdBy._id || 
    user._id === product?.createdBy.id ||
    user.id === product?.createdBy.id ||
    user.role === 'admin'
  );

  const categoryColors = {
    electronics: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    clothing: 'bg-pink-100 text-pink-800 dark:bg-pink-900/30 dark:text-pink-300',
    books: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
    home: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
    sports: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
    toys: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300',
    other: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300',
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">😞</div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
            Product Not Found
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/products"
            className="btn-primary"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Products
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-6"
        >
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-slate-600 dark:text-slate-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="aspect-square bg-slate-100 dark:bg-dark-800 rounded-xl overflow-hidden">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Package className="w-24 h-24 text-slate-400" />
                </div>
              )}
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            {/* Header */}
            <div>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
                    {product.name}
                  </h1>
                  <div className="flex items-center space-x-3 mb-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${categoryColors[product.category] || categoryColors.other}`}>
                      <Tag className="w-4 h-4 inline mr-1" />
                      {product.category.charAt(0).toUpperCase() + product.category.slice(1)}
                    </span>
                  </div>
                </div>
                
                {/* Action Buttons */}
                {canEdit && (
                  <div className="flex items-center space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleEdit}
                      className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 hover:bg-primary-200 dark:hover:bg-primary-900/50 rounded-lg transition-colors duration-200"
                    >
                      <Edit className="w-5 h-5" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleDelete}
                      className="p-2 bg-danger-100 dark:bg-danger-900/30 text-danger-600 dark:text-danger-400 hover:bg-danger-200 dark:hover:bg-danger-900/50 rounded-lg transition-colors duration-200"
                    >
                      <Trash2 className="w-5 h-5" />
                    </motion.button>
                  </div>
                )}
              </div>

              {/* Price */}
              <div className="flex items-center space-x-2 mb-6">
                <IndianRupee className="w-6 h-6 text-success-600" />
                <span className="text-3xl font-bold text-success-600 dark:text-success-400">
                  ₹{product.price.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">
                Description
              </h3>
              <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Product Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Stock */}
              <div className="card p-4">
                <div className="flex items-center space-x-3">
                  <Package className="w-5 h-5 text-slate-500" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Stock</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      {product.stock} available
                    </p>
                  </div>
                </div>
              </div>

              {/* Created Date */}
              <div className="card p-4">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-5 h-5 text-slate-500" />
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">Created</p>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">
                      {new Date(product.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Creator Info */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                Product Creator
              </h3>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">
                    {product.createdBy.name}
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {product.createdBy.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors duration-200"
              >
                <Heart className="w-5 h-5" />
                <span>Add to Wishlist</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-slate-100 dark:bg-dark-700 hover:bg-slate-200 dark:hover:bg-dark-600 text-slate-700 dark:text-slate-200 rounded-lg transition-colors duration-200"
              >
                <Eye className="w-5 h-5" />
                <span>Share Product</span>
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
