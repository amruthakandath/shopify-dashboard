import { Eye, MoreHorizontal } from 'lucide-react'

const RecentOrders = () => {
  const orders = [
    {
      id: '#1234',
      customer: 'John Smith',
      email: 'john@example.com',
      status: 'Completed',
      amount: '$299.99',
      date: '2024-01-15',
      statusColor: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
    },
    {
      id: '#1235',
      customer: 'Sarah Johnson',
      email: 'sarah@example.com',
      status: 'Processing',
      amount: '$149.50',
      date: '2024-01-15',
      statusColor: 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-400'
    },
    {
      id: '#1236',
      customer: 'Mike Wilson',
      email: 'mike@example.com',
      status: 'Shipped',
      amount: '$89.99',
      date: '2024-01-14',
      statusColor: 'bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-400'
    },
    {
      id: '#1237',
      customer: 'Emily Davis',
      email: 'emily@example.com',
      status: 'Pending',
      amount: '$199.00',
      date: '2024-01-14',
      statusColor: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400'
    },
    {
      id: '#1238',
      customer: 'David Brown',
      email: 'david@example.com',
      status: 'Cancelled',
      amount: '$75.25',
      date: '2024-01-13',
      statusColor: 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-400'
    },
    {
      id: '#1239',
      customer: 'Lisa Anderson',
      email: 'lisa@example.com',
      status: 'Completed',
      amount: '$324.99',
      date: '2024-01-13',
      statusColor: 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400'
    }
  ]

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return '✓'
      case 'Processing':
        return '⏳'
      case 'Shipped':
        return '🚚'
      case 'Pending':
        return '⏸️'
      case 'Cancelled':
        return '❌'
      default:
        return '•'
    }
  }

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Recent Orders</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Latest customer orders and their status</p>
        </div>
        <button className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium">
          View all orders
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Order ID</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Customer</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Status</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Amount</th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Date</th>
              <th className="text-right py-3 px-4 text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr 
                key={order.id} 
                className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <td className="py-4 px-4">
                  <span className="font-medium text-gray-900 dark:text-gray-100">{order.id}</span>
                </td>
                <td className="py-4 px-4">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-gray-100">{order.customer}</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">{order.email}</div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${order.statusColor}`}>
                    <span>{getStatusIcon(order.status)}</span>
                    <span>{order.status}</span>
                  </span>
                </td>
                <td className="py-4 px-4">
                  <span className="font-semibold text-gray-900 dark:text-gray-100">{order.amount}</span>
                </td>
                <td className="py-4 px-4">
                  <span className="text-sm text-gray-500 dark:text-gray-400">{order.date}</span>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center justify-end space-x-2">
                    <button className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <Eye size={16} />
                    </button>
                    <button className="p-1.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile view for smaller screens */}
      <div className="block sm:hidden mt-4 space-y-3">
        {orders.slice(0, 3).map((order) => (
          <div key={order.id} className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900 dark:text-gray-100">{order.id}</span>
              <span className={`inline-flex items-center space-x-1 px-2 py-1 rounded-full text-xs font-medium ${order.statusColor}`}>
                <span>{getStatusIcon(order.status)}</span>
                <span>{order.status}</span>
              </span>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">{order.customer}</div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">{order.date}</span>
              <span className="font-semibold text-gray-900 dark:text-gray-100">{order.amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default RecentOrders
