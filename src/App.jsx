import React, { useState, useEffect } from 'react';
import { Truck, Factory, BarChart3, Zap, Plus, Calculator, TrendingUp, Leaf } from 'lucide-react';
import SupplierConfig from './components/SupplierConfig';
import WarehouseConfig from './components/WarehouseConfig';
import OptimizationEngine from './components/OptimizationEngine';
import { solveMIP } from './utils/mipSolver';

const App = () => {
  const [suppliers, setSuppliers] = useState([
    { id: 1, name: 'Supplier A', location: 'Mumbai', capacity: 100, cost: 50 },
    { id: 2, name: 'Supplier B', location: 'Delhi', capacity: 150, cost: 45 },
    { id: 3, name: 'Supplier C', location: 'Bangalore', capacity: 120, cost: 55 }
  ]);

  const [warehouses, setWarehouses] = useState([
    { id: 1, name: 'Warehouse 1', location: 'Chennai', demand: 80 },
    { id: 2, name: 'Warehouse 2', location: 'Kolkata', demand: 90 },
    { id: 3, name: 'Warehouse 3', location: 'Pune', demand: 70 }
  ]);

  const [transportCosts, setTransportCosts] = useState([
    [12, 15, 18],
    [10, 14, 16],
    [16, 12, 13]
  ]);

  const [optimizationResult, setOptimizationResult] = useState(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    // Auto-optimize when data changes
    const timer = setTimeout(() => {
      if (suppliers.length > 0 && warehouses.length > 0) {
        handleOptimize();
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [suppliers, warehouses, transportCosts]);

  const handleOptimize = async () => {
    setIsOptimizing(true);
    try {
      // Simulate processing time for better UX
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Pass the full supplier and warehouse objects to the solver
      const result = solveMIP(suppliers, warehouses, transportCosts);
      setOptimizationResult(result);
    } catch (error) {
      console.error('Optimization failed:', error);
      setOptimizationResult({
        error: 'Optimization failed. Please check your data.',
        totalCost: 0,
        efficiency: 0,
        carbonFootprint: 0,
        activeRoutes: 0,
        savings: 0
      });
    }
    setIsOptimizing(false);
  };

  const addSupplier = () => {
    const newId = Math.max(...suppliers.map(s => s.id), 0) + 1;
    setSuppliers([...suppliers, {
      id: newId,
      name: `Supplier ${String.fromCharCode(64 + newId)}`,
      location: 'New Location',
      capacity: 100,
      cost: 50
    }]);
    
    // Extend transport costs matrix
    const newTransportCosts = transportCosts.map(row => [...row, 15]);
    newTransportCosts.push(new Array(warehouses.length).fill(15));
    setTransportCosts(newTransportCosts);
  };

  const addWarehouse = () => {
    const newId = Math.max(...warehouses.map(w => w.id), 0) + 1;
    setWarehouses([...warehouses, {
      id: newId,
      name: `Warehouse ${newId}`,
      location: 'New Location',
      demand: 80
    }]);
    
    // Extend transport costs matrix
    const newTransportCosts = transportCosts.map(row => [...row, 15]);
    setTransportCosts(newTransportCosts);
  };

  const TabButton = ({ id, label, icon: Icon, isActive, onClick }) => (
    <button
      onClick={() => onClick(id)}
      className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 ${
        isActive 
          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
          : 'bg-white/10 text-gray-300 hover:bg-white/20 hover:text-white'
      }`}
    >
      <Icon size={18} />
      <span className="font-medium">{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Floating Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl animate-pulse-slow animation-delay-4000"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl shadow-lg animate-float">
              <Truck className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Advanced Supply Chain Optimizer
            </h1>
          </div>
          <p className="text-gray-300 text-lg">
            Mixed Integer Programming • Real-time Optimization • Advanced Analytics
          </p>
        </header>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <TabButton
            id="overview"
            label="Overview"
            icon={BarChart3}
            isActive={activeTab === 'overview'}
            onClick={setActiveTab}
          />
          <TabButton
            id="suppliers"
            label="Suppliers"
            icon={Factory}
            isActive={activeTab === 'suppliers'}
            onClick={setActiveTab}
          />
          <TabButton
            id="warehouses"
            label="Warehouses"
            icon={Truck}
            isActive={activeTab === 'warehouses'}
            onClick={setActiveTab}
          />
          <TabButton
            id="optimization"
            label="Optimization"
            icon={Zap}
            isActive={activeTab === 'optimization'}
            onClick={setActiveTab}
          />
        </div>

        {/* Tab Content */}
        <div className="max-w-7xl mx-auto">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Key Metrics */}
              <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 card-hover">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white">Total Cost</h3>
                    <Calculator className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">
                    ₹{optimizationResult ? optimizationResult.totalCost.toLocaleString() : '0'}
                  </div>
                  <p className="text-gray-300 text-sm mt-2">
                    {optimizationResult && optimizationResult.savings > 0 
                      ? `Savings: ₹${optimizationResult.savings.toLocaleString()}` 
                      : 'Optimizing for best cost...'}
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 card-hover">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white">Efficiency</h3>
                    <TrendingUp className="w-6 h-6 text-emerald-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">
                    {optimizationResult ? `${optimizationResult.efficiency.toFixed(1)}%` : '0%'}
                  </div>
                  <p className="text-gray-300 text-sm mt-2">Capacity Utilization</p>
                </div>

                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 card-hover">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white">Suppliers</h3>
                    <Factory className="w-6 h-6 text-purple-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">{suppliers.length}</div>
                  <p className="text-gray-300 text-sm mt-2">
                    Total Capacity: {suppliers.reduce((sum, s) => sum + s.capacity, 0)}
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 card-hover">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-white">Warehouses</h3>
                    <Truck className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="text-3xl font-bold text-white">{warehouses.length}</div>
                  <p className="text-gray-300 text-sm mt-2">
                    Total Demand: {warehouses.reduce((sum, w) => sum + w.demand, 0)}
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-semibold text-white mb-6">Quick Actions</h3>
                <div className="space-y-4">
                  <button
                    onClick={addSupplier}
                    className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl hover:from-blue-500/30 hover:to-purple-500/30 transition-all duration-300 border border-blue-500/20 btn-ripple"
                  >
                    <Plus className="w-5 h-5 text-blue-400" />
                    <span className="text-white font-medium">Add Supplier</span>
                  </button>
                  
                  <button
                    onClick={addWarehouse}
                    className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-xl hover:from-emerald-500/30 hover:to-teal-500/30 transition-all duration-300 border border-emerald-500/20 btn-ripple"
                  >
                    <Plus className="w-5 h-5 text-emerald-400" />
                    <span className="text-white font-medium">Add Warehouse</span>
                  </button>

                  <button
                    onClick={handleOptimize}
                    disabled={isOptimizing}
                    className="w-full flex items-center space-x-3 p-4 bg-gradient-to-r from-orange-500/20 to-red-500/20 rounded-xl hover:from-orange-500/30 hover:to-red-500/30 transition-all duration-300 border border-orange-500/20 disabled:opacity-50 disabled:cursor-not-allowed btn-ripple"
                  >
                    {isOptimizing ? (
                      <div className="spinner"></div>
                    ) : (
                      <Zap className="w-5 h-5 text-orange-400" />
                    )}
                    <span className="text-white font-medium">
                      {isOptimizing ? 'Optimizing...' : 'Optimize Now'}
                    </span>
                  </button>
                </div>

                {/* Optimization Status */}
                {optimizationResult && (
                  <div className="mt-6 p-4 bg-white/5 rounded-xl">
                    <h4 className="text-white font-medium mb-2">Last Optimization</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Algorithm:</span>
                        <span className="text-white">{optimizationResult.algorithm}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Improvement:</span>
                        <span className="text-emerald-400">
                          {optimizationResult.improvementPercentage}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Carbon:</span>
                        <span className="text-white flex items-center">
                          <Leaf className="w-3 h-3 mr-1 text-emerald-400" />
                          {optimizationResult.carbonFootprint.toFixed(1)}t CO₂
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'suppliers' && (
            <SupplierConfig
              suppliers={suppliers}
              setSuppliers={setSuppliers}
              transportCosts={transportCosts}
              setTransportCosts={setTransportCosts}
              warehouses={warehouses}
            />
          )}

          {activeTab === 'warehouses' && (
            <WarehouseConfig
              warehouses={warehouses}
              setWarehouses={setWarehouses}
              transportCosts={transportCosts}
              setTransportCosts={setTransportCosts}
              suppliers={suppliers}
            />
          )}

          {activeTab === 'optimization' && (
            <OptimizationEngine
              suppliers={suppliers}
              warehouses={warehouses}
              transportCosts={transportCosts}
              optimizationResult={optimizationResult}
              isOptimizing={isOptimizing}
              onOptimize={handleOptimize}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;