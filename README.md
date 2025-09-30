# Shopify-like Dashboard

A modern, responsive React dashboard built with Vite, Tailwind CSS, and Recharts. This project provides a complete e-commerce dashboard interface similar to Shopify's admin panel, featuring dark mode, interactive charts, and a clean, modern design.

## 🚀 Features

### Core Components
- **Responsive Sidebar** - Collapsible navigation with menu items (Dashboard, Orders, Products, Customers, Analytics, Settings)
- **Top Navigation Bar** - Search functionality, notifications bell, and user profile dropdown
- **Dashboard Overview Cards** - Key metrics with hover effects and icons (Total Sales, Orders, Customers, Revenue)
- **Interactive Charts** - Line chart for sales trends and bar chart for revenue breakdown using Recharts
- **Recent Orders Table** - Comprehensive order management with status indicators
- **Product Performance List** - Top 5 products with sales metrics and trend indicators
- **Dark Mode Toggle** - Seamless theme switching with persistent storage

### Design Features
- **Modern Color Palette** - Blue, teal, and purple gradients
- **Smooth Animations** - Hover effects, transitions, and micro-interactions
- **Fully Responsive** - Optimized for desktop, tablet, and mobile devices
- **Clean UI/UX** - Shopify-inspired but unique design language
- **Accessibility** - Proper contrast ratios and keyboard navigation

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: React Context API

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shopify-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` to view the dashboard.

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Sidebar.jsx      # Navigation sidebar
│   ├── Topbar.jsx       # Top navigation bar
│   ├── DashboardCards.jsx # Overview metrics cards
│   ├── Charts.jsx       # Interactive charts
│   ├── RecentOrders.jsx # Orders table
│   └── ProductPerformance.jsx # Product metrics
├── contexts/            # React contexts
│   └── ThemeContext.jsx # Dark mode theme management
├── pages/               # Page components
│   └── Dashboard.jsx    # Main dashboard page
├── App.jsx              # Root component
├── main.jsx             # Application entry point
└── index.css            # Global styles and Tailwind imports
```

## 🎨 Customization

### Theme Colors
The dashboard uses a custom color palette defined in `tailwind.config.js`:

- **Primary**: Blue shades (#3b82f6 to #1e3a8a)
- **Teal**: Teal shades (#14b8a6 to #134e4a)
- **Purple**: Purple shades (#a855f7 to #581c87)

### Dark Mode
Dark mode is implemented using Tailwind's `dark:` prefix and is managed through the `ThemeContext`. The theme preference is persisted in localStorage.

### Components
All components are modular and can be easily customized:

- **DashboardCards**: Modify metrics, colors, and icons
- **Charts**: Update data sources and chart configurations
- **Sidebar**: Add/remove navigation items
- **Topbar**: Customize search and notification features

## 📱 Responsive Design

The dashboard is fully responsive with breakpoints:

- **Mobile**: `< 640px` - Collapsed sidebar, stacked layout
- **Tablet**: `640px - 1024px` - Partial sidebar, adjusted grid
- **Desktop**: `> 1024px` - Full sidebar, optimal layout

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📊 Data Structure

### Mock Data
The dashboard includes realistic mock data for:

- **Sales Data**: Monthly sales and revenue trends
- **Orders**: Customer orders with status tracking
- **Products**: Product performance metrics
- **Notifications**: System notifications and alerts

### Data Integration
To connect real data:

1. Replace mock data in components with API calls
2. Implement data fetching hooks (useState, useEffect, or React Query)
3. Add loading states and error handling
4. Update the data structure to match your backend API

## 🎯 Key Features Explained

### Sidebar Navigation
- Collapsible on mobile and desktop
- Active state management
- Smooth animations and transitions
- Theme toggle integration

### Dashboard Cards
- Hover effects with scale and shadow
- Gradient backgrounds and icons
- Responsive grid layout
- Trend indicators (positive/negative)

### Charts Integration
- Recharts library for smooth animations
- Custom tooltips and styling
- Responsive design
- Dark mode support

### Order Management
- Status-based color coding
- Mobile-optimized table view
- Action buttons for each order
- Comprehensive order information

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel --prod
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [Recharts](https://recharts.org/) for beautiful chart components
- [Lucide React](https://lucide.dev/) for the icon library
- [Vite](https://vitejs.dev/) for the fast build tool

## 📞 Support

If you have any questions or need help with the project, please:

1. Check the documentation above
2. Search existing issues
3. Create a new issue with detailed information

---

**Happy coding! 🎉**

