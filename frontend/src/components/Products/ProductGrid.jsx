import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

const ProductGrid = ({ products, loading, onEdit, onDelete, onView }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="card animate-pulse">
            <div className="p-6">
              <div className="h-4 bg-slate-200 dark:bg-dark-700 rounded mb-4"></div>
              <div className="h-3 bg-slate-200 dark:bg-dark-700 rounded mb-2"></div>
              <div className="h-3 bg-slate-200 dark:bg-dark-700 rounded mb-4"></div>
              <div className="flex justify-between items-center mb-4">
                <div className="h-6 w-20 bg-slate-200 dark:bg-dark-700 rounded"></div>
                <div className="h-4 w-16 bg-slate-200 dark:bg-dark-700 rounded"></div>
              </div>
              <div className="h-8 bg-slate-200 dark:bg-dark-700 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center py-12"
      >
        <div className="w-24 h-24 mx-auto mb-6 bg-slate-100 dark:bg-dark-700 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-slate-400 dark:text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2M4 13h2m13-8l-4 4m0 0l-4-4m4 4V3" />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
          No products found
        </h3>
        <p className="text-slate-600 dark:text-slate-300">
          Try adjusting your search or filter criteria.
        </p>
      </motion.div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product, index) => (
        <motion.div
          key={product._id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
        >
          <ProductCard
            product={product}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default ProductGrid;