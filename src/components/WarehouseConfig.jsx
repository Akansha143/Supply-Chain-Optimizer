import React, { useState } from 'react';
import { Truck, Plus, Trash2, Edit3, MapPin, Package, Save, X, Target } from 'lucide-react';

const WarehouseConfig = ({ warehouses, setWarehouses, transportCosts, setTransportCosts, suppliers }) => {
  const addWarehouse = () => {
    const newId = Math.max(...warehouses.map(w => w.id), 0) + 1;
    const newWarehouse = {
      id: newId,
      name: `Warehouse ${newId}`,
      location: 'New Location',
      demand: 80
    };
    
    setWarehouses([...warehouses, newWarehouse]);
    
    // Extend transport costs matrix
    const newTransportCosts = transportCosts.map(row => [...row, 15]);
    setTransportCosts(newTransportCosts);
  };

  const removeWarehouse = (warehouseId) => {
    const warehouseIndex = warehouses.findIndex(w => w.id === warehouseId);
    if (warehouseIndex === -1) return;

    setWarehouses(warehouses.filter(w => w.id !== warehouseId));
    
    // Remove corresponding column from transport costs
    const newTransportCosts = transportCosts.map(row => 
      row.filter((_, index) => index !== warehouseIndex)
    );
    setTransportCosts(newTransportCosts);
  };

  const updateWarehouse = (warehouseId, field, value) => {
    setWarehouses(warehouses.map(warehouse => 
      warehouse.id === warehouseId 
        ? { ...warehouse, [field]: field === 'demand' ? Number(value) : value }
        : warehouse
    ));
  };

  const EditableField = ({ value, onSave, type = "text", placeholder }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [tempValue, setTempValue] = useState(value);

    const handleSave = () => {
      onSave(tempValue);
      setIsEditing(false);
    };

    const handleCancel = () => {
      setTempValue(value);
      setIsEditing(false);
    };

    if (isEditing) {
      return (
        <div className="flex items-center space-x-2">
          <input
            type={type}
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            className="bg-white/10 text-white px-2 py-1 rounded text-sm border border-white/20 focus:border-blue-400 outline-none"
            placeholder={placeholder}
            autoFocus
          />
          <button onClick={handleSave} className="text-green-400 hover:text-green-300">
            <Save size={14} />
          </button>
          <button onClick={handleCancel} className="text-red-400 hover:text-red-300">
            <X size={14} />
          </button>
        </div>
      );
    }

    return (
      <div className="flex items-center space-x-2 group cursor-pointer" onClick={() => setIsEditing(true)}>
        <span className="text-white">{value}</span>
        <Edit3 size={12} className="text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl">
            <Truck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Warehouse Configuration</h2>
            <p className="text-gray-300">Manage warehouse locations and demand requirements</p>
          </div>
        </div>
        <button
          onClick={addWarehouse}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 shadow-lg"
        >
          <Plus size={18} />
          <span>Add Warehouse</span>
        </button>
      </div>

      {/* Warehouses Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {warehouses.map((warehouse) => (
          <div key={warehouse.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-emerald-500/20 rounded-lg">
                  <Truck className="w-5 h-5 text-emerald-400" />
                </div>
                <EditableField
                  value={warehouse.name}
                  onSave={(value) => updateWarehouse(warehouse.id, 'name', value)}
                  placeholder="Warehouse name"
                />
              </div>
              <button
                onClick={() => removeWarehouse(warehouse.id)}
                className="text-red-400 hover:text-red-300 p-1 hover:bg-red-500/10 rounded-lg transition-all duration-200"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gray-400" />
                <EditableField
                  value={warehouse.location}
                  onSave={(value) => updateWarehouse(warehouse.id, 'location', value)}
                  placeholder="Location"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Target className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300 text-sm">Demand:</span>
                <EditableField
                  value={warehouse.demand}
                  onSave={(value) => updateWarehouse(warehouse.id, 'demand', value)}
                  type="number"
                  placeholder="Demand"
                />
              </div>
            </div>

            {/* Mini transport cost preview */}
            <div className="mt-4 pt-4 border-t border-white/10">
              <h4 className="text-sm font-medium text-gray-300 mb-2">Transport Costs (from suppliers)</h4>
              <div className="grid grid-cols-2 gap-2">
                {suppliers.slice(0, 4).map((supplier, supplierIndex) => {
                  const warehouseIndex = warehouses.findIndex(w => w.id === warehouse.id);
                  const cost = transportCosts[supplierIndex]?.[warehouseIndex] || 0;
                  return (
                    <div key={supplier.id} className="text-xs bg-white/5 rounded px-2 py-1">
                      <span className="text-gray-400">{supplier.name}:</span>
                      <span className="text-white ml-1">₹{cost}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Demand Summary */}
      {warehouses.length > 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <h3 className="text-xl font-semibold text-white mb-4">Demand Analysis</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Package className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 text-sm">Total Demand</span>
              </div>
              <div className="text-2xl font-bold text-white">
                {warehouses.reduce((sum, w) => sum + w.demand, 0)}
              </div>
            </div>
            
            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="w-4 h-4 text-emerald-400" />
                <span className="text-gray-300 text-sm">Average Demand</span>
              </div>
              <div className="text-2xl font-bold text-white">
                {warehouses.length > 0 ? Math.round(warehouses.reduce((sum, w) => sum + w.demand, 0) / warehouses.length) : 0}
              </div>
            </div>

            <div className="bg-white/5 rounded-xl p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Truck className="w-4 h-4 text-purple-400" />
                <span className="text-gray-300 text-sm">Locations</span>
              </div>
              <div className="text-2xl font-bold text-white">
                {warehouses.length}
              </div>
            </div>
          </div>
        </div>
      )}

      {warehouses.length === 0 && (
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 text-center">
          <Truck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Warehouses Added</h3>
          <p className="text-gray-300 mb-6">Add your first warehouse to start configuring distribution points</p>
          <button
            onClick={addWarehouse}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300"
          >
            <Plus size={18} />
            <span>Add First Warehouse</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default WarehouseConfig;