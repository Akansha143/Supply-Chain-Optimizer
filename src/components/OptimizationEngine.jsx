import React, { useState, useEffect } from 'react';
import { Zap, Activity, TrendingUp, DollarSign, Leaf, BarChart3, RefreshCw, CheckCircle, AlertCircle, PieChart } from 'lucide-react';

const OptimizationEngine = ({ suppliers, warehouses, transportCosts, optimizationResult, isOptimizing, onOptimize }) => {
  const [optimizationHistory, setOptimizationHistory] = useState([]);

  // Utility to safely parse numbers or default to 0
  const safeNumber = (val) => (typeof val === 'number' && !isNaN(val) ? val : 0);

  useEffect(() => {
    if (optimizationResult) {
      setOptimizationHistory(prev => [
        {
          timestamp: new Date(),
          result: optimizationResult,
          suppliers: suppliers.length,
          warehouses: warehouses.length
        },
        ...prev.slice(0, 4) // Keep last 5 results max
      ]);
    }
  }, [optimizationResult, suppliers.length, warehouses.length]);

  const AllocationMatrix = () => {
    if (!optimizationResult || !optimizationResult.allocation) return null;

    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
        <h3 className="text-xl font-semibold text-white mb-6">Optimal Allocation Matrix</h3>
        <div className="overflow-x-auto">
          <table className="w-full table-auto">
            <thead>
              <tr>
                <th className="text-left text-gray-300 p-3 border-b border-white/10">Supplier</th>
                {warehouses.map(warehouse => (
                  <th key={warehouse.id} className="text-center text-gray-300 p-3 border-b border-white/10">
                    {warehouse.name}
                  </th>
                ))}
                <th className="text-center text-gray-300 p-3 border-b border-white/10">Total Allocated</th>
              </tr>
            </thead>
            <tbody>
              {suppliers.map((supplier, supplierIndex) => (
                <tr key={supplier.id} className="hover:bg-white/5 transition-colors">
                  <td className="text-white p-3 border-b border-white/5 font-medium">
                    <div>
                      <div className="font-semibold">{supplier.name}</div>
                      <div className="text-xs text-gray-400">Unit Cost: ₹{supplier.cost}</div>
                    </div>
                  </td>
                  {warehouses.map((warehouse, warehouseIndex) => {
                    const allocation = safeNumber(optimizationResult.allocation[supplierIndex]?.[warehouseIndex]);
                    const transportCost = safeNumber(transportCosts[supplierIndex]?.[warehouseIndex]);
                    const unitCost = safeNumber(supplier.cost);
                    const totalCostPerUnit = unitCost + transportCost;
                    const totalCost = allocation * totalCostPerUnit;

                    return (
                      <td key={warehouse.id} className="text-center p-3 border-b border-white/5">
                        <div className="space-y-1">
                          <div className={`font-semibold text-lg ${allocation > 0 ? 'text-emerald-400' : 'text-gray-400'}`}>
                            {allocation}
                          </div>
                          {allocation > 0 && (
                            <div className="text-xs space-y-1">
                              <div className="text-blue-300">₹{totalCostPerUnit}/unit</div>
                              <div className="text-gray-400">Total: ₹{totalCost.toFixed(0)}</div>
                              <div className="text-xs text-gray-500">
                                (₹{unitCost} + ₹{transportCost})
                              </div>
                            </div>
                          )}
                        </div>
                      </td>
                    );
                  })}
                  <td className="text-center p-3 border-b border-white/5">
                    <div className="font-semibold text-blue-400 text-lg">
                      {optimizationResult.allocation[supplierIndex]?.reduce((sum, val) => sum + safeNumber(val), 0) || 0}
                    </div>
                    <div className="text-xs text-gray-400">/ {supplier.capacity}</div>
                    <div className="text-xs text-purple-300 mt-1">
                      {((optimizationResult.allocation[supplierIndex]?.reduce((sum, val) => sum + safeNumber(val), 0) || 0) / supplier.capacity * 100).toFixed(1)}% used
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const CostBreakdownCard = () => {
    if (!optimizationResult || !optimizationResult.costBreakdown) return null;
    
    const { costBreakdown } = optimizationResult;
    const unitPercentage = (costBreakdown.unitCosts / costBreakdown.total) * 100;
    const transportPercentage = (costBreakdown.transportCosts / costBreakdown.total) * 100;
    
    return (
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <PieChart className="w-5 h-5 text-purple-400" />
          <span className="text-xs text-gray-400">COST BREAKDOWN</span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-300">Unit Costs:</span>
            <span className="text-white font-semibold">₹{costBreakdown.unitCosts.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full" 
              style={{ width: `${unitPercentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-300">Transport:</span>
            <span className="text-white font-semibold">₹{costBreakdown.transportCosts.toLocaleString()}</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-emerald-500 h-2 rounded-full" 
              style={{ width: `${transportPercentage}%` }}
            ></div>
          </div>
          <div className="pt-2 border-t border-white/10">
            <div className="flex justify-between items-center">
              <span className="text-sm font-semibold text-white">Total:</span>
              <span className="text-lg font-bold text-white">₹{costBreakdown.total.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const MetricsCards = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <DollarSign className="w-5 h-5 text-green-400" />
          <span className="text-xs text-gray-400">TOTAL COST</span>
        </div>
        <div className="text-2xl font-bold text-white">
          ₹{optimizationResult ? optimizationResult.totalCost.toLocaleString() : '0'}
        </div>
        {optimizationResult && optimizationResult.savings > 0 && (
          <div className="text-sm text-green-400 mt-1">Saved ₹{optimizationResult.savings.toLocaleString()}</div>
        )}
        {optimizationResult && (
          <div className="text-xs text-gray-400 mt-1">
            Unit: ₹{optimizationResult.totalUnitCost?.toLocaleString() || '0'} | 
            Transport: ₹{optimizationResult.totalTransportCost?.toLocaleString() || '0'}
          </div>
        )}
      </div>

      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <TrendingUp className="w-5 h-5 text-blue-400" />
          <span className="text-xs text-gray-400">EFFICIENCY</span>
        </div>
        <div className="text-2xl font-bold text-white">
          {optimizationResult ? `${optimizationResult.efficiency.toFixed(1)}%` : '0%'}
        </div>
        <div className="text-sm text-gray-400 mt-1">Capacity utilization</div>
      </div>

      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <Leaf className="w-5 h-5 text-emerald-400" />
          <span className="text-xs text-gray-400">CARBON FOOTPRINT</span>
        </div>
        <div className="text-2xl font-bold text-white">
          {optimizationResult ? `${optimizationResult.carbonFootprint.toFixed(1)}` : '0'}
        </div>
        <div className="text-sm text-gray-400 mt-1">CO₂ tonnes</div>
      </div>

      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/10">
        <div className="flex items-center justify-between mb-2">
          <Activity className="w-5 h-5 text-purple-400" />
          <span className="text-xs text-gray-400">ROUTES</span>
        </div>
        <div className="text-2xl font-bold text-white">
          {optimizationResult ? optimizationResult.activeRoutes : '0'}
        </div>
        <div className="text-sm text-gray-400 mt-1">Active connections</div>
      </div>
    </div>
  );

  const OptimizationHistory = () => (
    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
      <h3 className="text-xl font-semibold text-white mb-4">Optimization History</h3>
      {optimizationHistory.length === 0 ? (
        <p className="text-gray-400 text-center py-8">No optimization history yet</p>
      ) : (
        <div className="space-y-3">
          {optimizationHistory.map((entry, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
              <div className="flex items-center space-x-3">
                <CheckCircle className="w-5 h-5 text-green-400" />
                <div>
                  <div className="text-white text-sm font-medium">Optimization #{optimizationHistory.length - index}</div>
                  <div className="text-gray-400 text-xs">{entry.timestamp.toLocaleTimeString()}</div>
                  <div className="text-xs text-blue-300">{entry.result.algorithm}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-white font-semibold">₹{entry.result.totalCost.toLocaleString()}</div>
                <div className="text-gray-400 text-xs">{entry.suppliers}S × {entry.warehouses}W</div>
                {entry.result.savings > 0 && (
                  <div className="text-green-400 text-xs">Saved ₹{entry.result.savings.toLocaleString()}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  // Validation and status variables
  const canOptimize = suppliers.length > 0 && warehouses.length > 0;
  const totalSupply = suppliers.reduce((sum, s) => sum + safeNumber(s.capacity), 0);
  const totalDemand = warehouses.reduce((sum, w) => sum + safeNumber(w.demand), 0);
  const isBalanced = totalSupply >= totalDemand;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-orange-500 to-red-500 rounded-xl">
            <Zap className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Optimization Engine</h2>
            <p className="text-gray-300">Mixed Integer Programming solver with total cost optimization</p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOptimize}
            disabled={!canOptimize || isOptimizing}
            className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl hover:from-orange-600 hover:to-red-700 transition-all duration-300 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Zap className={`w-5 h-5 ${isOptimizing ? 'animate-spin' : ''}`} />
            <span>{isOptimizing ? 'Optimizing...' : 'Run Optimization'}</span>
          </button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <Activity className="w-6 h-6 text-blue-400" />
            <div>
              <div className="text-white font-semibold">System Status</div>
              <div className={`text-sm ${canOptimize ? 'text-green-400' : 'text-yellow-400'}`}>
                {canOptimize ? 'Ready to optimize' : 'Add suppliers & warehouses'}
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-6 h-6 text-purple-400" />
            <div>
              <div className="text-white font-semibold">Supply vs Demand</div>
              <div className={`text-sm ${isBalanced ? 'text-green-400' : 'text-red-400'}`}>
                {totalSupply} supply / {totalDemand} demand
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/10">
          <div className="flex items-center space-x-3">
            <RefreshCw className="w-6 h-6 text-emerald-400" />
            <div>
              <div className="text-white font-semibold">Last Optimization</div>
              <div className="text-sm text-gray-400">
                {optimizationResult ? 'Completed successfully' : 'Not run yet'}
              </div>
              {optimizationResult && (
                <div className="text-xs text-blue-300">{optimizationResult.algorithm}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Validation Warning */}
      {!isBalanced && canOptimize && (
        <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <AlertCircle className="w-5 h-5 text-yellow-400" />
            <div>
              <div className="text-yellow-400 font-medium">Supply-Demand Imbalance</div>
              <div className="text-gray-300 text-sm">
                Total demand ({totalDemand}) exceeds total supply ({totalSupply}). Some warehouses may not receive full allocation.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Metrics Grid */}
      {optimizationResult && (
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-4">
            <MetricsCards />
          </div>
          <div>
            <CostBreakdownCard />
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Allocation Matrix */}
        <div className="lg:col-span-2">
          <AllocationMatrix />
        </div>

        {/* Optimization History */}
        <div>
          <OptimizationHistory />
          
          {/* Detailed Cost Analysis */}
          {optimizationResult && optimizationResult.allocations && (
            <div className="mt-6 bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
              <h4 className="text-lg font-semibold text-white mb-4">Detailed Cost Analysis</h4>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {optimizationResult.allocations.map((allocation, index) => (
                  <div key={index} className="p-3 bg-white/5 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div className="text-sm">
                        <div className="text-white font-medium">
                          {allocation.supplierName} → {allocation.warehouseName}
                        </div>
                        <div className="text-gray-400">
                          {allocation.amount} units × ₹{allocation.totalCostPerUnit}
                        </div>
                        <div className="text-xs text-gray-500">
                          (₹{allocation.unitCost} unit + ₹{allocation.transportCost} transport)
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">
                          ₹{allocation.totalCost.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Algorithm Information */}
      {optimizationResult && (
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
          <div className="flex items-center space-x-3">
            <CheckCircle className="w-5 h-5 text-blue-400" />
            <div>
              <div className="text-blue-400 font-medium">Optimization Complete</div>
              <div className="text-gray-300 text-sm">
                Used <strong>{optimizationResult.algorithm}</strong> to minimize total cost (unit cost + transport cost).
                {optimizationResult.improvementPercentage > 0 && (
                  <span className="text-green-400"> Achieved {optimizationResult.improvementPercentage}% improvement over naive allocation.</span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!canOptimize && (
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 text-center">
          <Zap className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">Ready to Optimize</h3>
          <p className="text-gray-300 mb-6">
            Add suppliers and warehouses to start running Mixed Integer Programming optimization
          </p>
          <div className="text-sm text-gray-400 space-y-2">
            <div>The MIP solver will find the optimal allocation that minimizes:</div>
            <div className="font-medium text-white">Total Cost = (Unit Cost + Transport Cost) × Quantity</div>
            <div>while respecting supply and demand constraints.</div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OptimizationEngine;