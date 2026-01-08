<<<<<<< HEAD
# 🚛 Advanced Supply Chain Optimizer

A modern, interactive supply chain optimization tool built with React and powered by Mixed Integer Programming (MIP) algorithms. Features real-time optimization, advanced analytics, and a beautiful glassmorphic UI.

## ✨ Features

- **🔧 Mixed Integer Programming Solver**
  - Vogel's Approximation Method for smaller problems
  - Greedy Cost Minimization for larger datasets
  - Real-time optimization with auto-refresh

- **📊 Advanced Analytics**
  - Cost optimization and savings calculation
  - Capacity utilization efficiency
  - Carbon footprint tracking
  - Route optimization analysis

- **🎨 Modern UI/UX**
  - Glassmorphic design with Tailwind CSS v4
  - Responsive design for all devices
  - Interactive data visualization
  - Real-time updates and animations

- **⚡ Smart Configuration**
  - Dynamic supplier and warehouse management
  - Inline editing capabilities
  - Transportation cost matrix management
  - Validation and error handling

## 🏗️ Project Structure

```
supply-chain-optimizer/
├── public/
├── src/
│   ├── components/
│   │   ├── SupplierConfig.jsx
│   │   ├── WarehouseConfig.jsx
│   │   └── OptimizationEngine.jsx
│   ├── utils/
│   │   └── mipSolver.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── package.json
├── vite.config.js
└── index.html
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Create the project**
```bash
npm create vite@latest supply-chain-optimizer
cd supply-chain-optimizer
```

2. **Install dependencies**
```bash
npm install tailwindcss @tailwindcss/vite lucide-react
```

3. **Replace the default files with the provided code**
   - Copy all the artifact files to their respective locations
   - Make sure to create the `components/` and `utils/` folders

4. **Start development server**
```bash
npm run dev
```

5. **Open in browser**
   Navigate to `http://localhost:3000`

## 📋 Usage Guide

### 1. Overview Tab
- View key performance metrics
- Monitor total costs and savings
- Check efficiency and carbon footprint
- Use quick actions for rapid configuration

### 2. Suppliers Tab
- Add/remove suppliers
- Edit supplier details inline
- Configure transportation costs
- View capacity utilization

### 3. Warehouses Tab
- Manage warehouse locations
- Set demand requirements
- Monitor distribution analysis
- View transport cost previews

### 4. Optimization Tab
- Run MIP optimization algorithms
- View allocation matrices
- Analyze optimization history
- Monitor system status

## 🔧 Key Technologies

- **React 18** - Modern UI library with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS v4** - Utility-first styling with new plugin system
- **Lucide React** - Beautiful, customizable icons
- **Mixed Integer Programming** - Advanced optimization algorithms

## 🎯 Optimization Algorithms

### Vogel's Approximation Method (VAM)
- Used for smaller problems (≤10 suppliers/warehouses)
- Provides near-optimal solutions quickly
- Considers opportunity costs in allocation

### Greedy Cost Minimization
- Used for larger problems
- Minimizes transportation costs step by step
- Efficient for real-time optimization

## 📊 Analytics & Metrics

- **Total Cost**: Minimized transportation expenses
- **Efficiency**: Capacity utilization percentage
- **Carbon Footprint**: Environmental impact tracking
- **Active Routes**: Number of supplier-warehouse connections
- **Savings**: Improvement over naive allocation
- **Balance Score**: Supply-demand equilibrium

## 🎨 UI Features

- **Glassmorphic Design**: Modern glass-like effects with backdrop blur
- **Gradient Animations**: Smooth color transitions and floating elements
- **Interactive Tables**: Inline editing with validation
- **Real-time Updates**: Auto-optimization on data changes
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Dark Theme**: Optimized for professional use

## 🔄 Real-time Optimization

The system automatically re-optimizes when:
- Suppliers are added/removed/modified
- Warehouses are updated
- Transportation costs change
- Capacity or demand values are adjusted

## 🛠️ Customization

### Adding New Metrics
```javascript
// In utils/mipSolver.js
export const calculateCustomMetric = (allocation, costs) => {
  // Your custom calculation logic
  return customValue;
};
```

### Styling Modifications
```css
/* In src/index.css */
.custom-gradient {
  background: linear-gradient(your-gradient);
}
```

### New Optimization Algorithms
```javascript
// Add to utils/mipSolver.js
const newAlgorithm = (supply, demand, costs) => {
  // Implementation
  return allocation;
};
```

## 🚨 Troubleshooting

### Common Issues

1. **Tailwind styles not working**
   - Ensure `@import "tailwindcss";` is in index.css
   - Check Vite plugin configuration

2. **Optimization not running**
   - Verify suppliers and warehouses are added
   - Check console for error messages
   - Ensure transport costs matrix is properly sized

3. **Performance issues**
   - Large datasets (>50 suppliers/warehouses) may be slow
   - Consider implementing Web Workers for heavy calculations

## 📈 Performance Tips

- Keep supplier/warehouse counts reasonable (< 20 each for best performance)
- Use auto-optimization sparingly for very large datasets
- Monitor browser console for optimization timing

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Vite team for the amazing build tool
- Tailwind CSS for the utility-first approach
- Lucide for beautiful icons
- React team for the excellent framework

---

**Built with ❤️ for supply chain optimization**
=======
# Supply-Chain-Optimizer
>>>>>>> e6aa085e232f5ca1bdbc914ae5b31c9e71739923
