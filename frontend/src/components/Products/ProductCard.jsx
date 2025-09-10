import { motion } from 'framer-motion';
import { Edit, Trash2, Eye, IndianRupee, Package, Tag } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const ProductCard = ({ product, onEdit, onDelete, onView }) => {
  const { user } = useAuth();
  // Fix: Use user._id instead of user.id, and also check both possibilities
  const canEdit = user && (
    user._id === product.createdBy._id || 
    user.id === product.createdBy._id || 
    user._id === product.createdBy.id ||
    user.id === product.createdBy.id ||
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="card-hover group"
    >
      {/* Header */}
      <div className="p-6">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
            {product.name}
          </h3>
          <div className="flex items-center space-x-2 mb-3">
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${categoryColors[product.category]}`}>
              <Tag className="w-3 h-3 mr-1" />
              {product.category}
            </span>
            {canEdit && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                Your Product
              </span>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-slate-600 dark:text-slate-300 text-sm mb-4 line-clamp-2">
          {product.description}
        </p>

        {/* Price and Stock */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <IndianRupee className="w-4 h-4 text-success-600" />
            <span className="text-xl font-bold text-success-600 dark:text-success-400">
              ₹{product.price.toFixed(2)}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-slate-500 dark:text-slate-400">
            <Package className="w-4 h-4" />
            <span>{product.stock} in stock</span>
          </div>
        </div>

        {/* Creator */}
        <div className="text-xs text-slate-500 dark:text-slate-400 mb-4">
          Created by {product.createdBy.name}
        </div>

        {/* Actions */}
        <div className="space-y-3">
          {/* View Details Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onView(product)}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-slate-100 dark:bg-dark-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-dark-600 rounded-lg transition-all duration-200 font-medium"
          >
            <Eye className="w-4 h-4" />
            <span>View Details</span>
          </motion.button>
          
          {/* Edit and Delete Buttons */}
          {canEdit && (
            <div className="grid grid-cols-2 gap-2">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onEdit(product)}
                className="flex items-center justify-center space-x-2 px-3 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 hover:bg-primary-200 dark:hover:bg-primary-900/50 rounded-lg transition-all duration-200 font-medium"
                title="Edit Product"
              >
                <Edit className="w-4 h-4" />
                <span className="text-sm">Edit</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onDelete(product)}
                className="flex items-center justify-center space-x-2 px-3 py-2 bg-danger-100 dark:bg-danger-900/30 text-danger-600 dark:text-danger-400 hover:bg-danger-200 dark:hover:bg-danger-900/50 rounded-lg transition-all duration-200 font-medium"
                title="Delete Product"
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-sm">Delete</span>
              </motion.button>
            </div>
          )}
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600/5 to-secondary-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none" />
    </motion.div>
  );
};

export default ProductCard;