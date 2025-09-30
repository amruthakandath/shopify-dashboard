import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

const ProductPerformance = () => {
  const products = [
    {
      id: 1,
      name: 'Wireless Bluetooth Headphones',
      category: 'Electronics',
      sales: 1247,
      revenue: '$18,705',
      change: 12.5,
      changeType: 'up',
      image: '🎧'
    },
    {
      id: 2,
      name: 'Premium Coffee Maker',
      category: 'Home & Kitchen',
      sales: 892,
      revenue: '$13,380',
      change: 8.2,
      changeType: 'up',
      image: '☕'
    },
    {
      id: 3,
      name: 'Smart Fitness Watch',
      category: 'Electronics',
      sales: 654,
      revenue: '$9,810',
      change: -3.1,
      changeType: 'down',
      image: '⌚'
    },
    {
      id: 4,
      name: 'Organic Cotton T-Shirt',
      category: 'Clothing',
      sales: 2156,
      revenue: '$6,468',
      change: 0.0,
      changeType: 'neutral',
      image: '👕'
    },
    {
      id: 5,
      name: 'Wireless Phone Charger',
      category: 'Electronics',
      sales: 743,
      revenue: '$5,201',
      change: 15.7,
      changeType: 'up',
      image: '🔋'
    }
  ]

  const getTrendIcon = (changeType) => {
    switch (changeType) {
      case 'up':
        return <TrendingUp size={16} className="text-green-500" />
      case 'down':
        return <TrendingDown size={16} className="text-red-500" />
      default:
        return <Minus size={16} className="text-gray-500" />
    }
  }

  const getTrendColor = (changeType) => {
    switch (changeType) {
      case 'up':
        return 'text-green-600 dark:text-green-400'
      case 'down':
        return 'text-red-600 dark:text-red-400'
      default:
        return 'text-gray-600 dark:text-gray-400'
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Top Products</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Best performing products this month</p>
        </div>
        <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">
          View all products
        </button>
      </div>

      <div className="space-y-4">
        {products.map((product, index) => (
          <div 
            key={product.id}
            className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors group"
          >
            {/* Rank */}
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-primary-500 to-teal-500 rounded-lg flex items-center justify-center text-white font-bold text-sm">
              {index + 1}
            </div>

            {/* Product Image */}
            <div className="flex-shrink-0 w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center text-2xl">
              {product.image}
            </div>

            {/* Product Info */}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                {product.name}
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">{product.category}</p>
            </div>

            {/* Sales & Revenue */}
            <div className="flex-shrink-0 text-right">
              <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                {product.sales.toLocaleString()} sales
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-400">{product.revenue}</div>
            </div>

            {/* Trend */}
            <div className="flex-shrink-0 flex items-center space-x-1">
              {getTrendIcon(product.changeType)}
              <span className={`text-sm font-medium ${getTrendColor(product.changeType)}`}>
                {product.change > 0 ? '+' : ''}{product.change}%
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Performance Summary */}
      <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">5,692</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Total Sales</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900 dark:text-gray-100">$53,564</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Total Revenue</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductPerformance
