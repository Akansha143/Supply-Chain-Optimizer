import React, { useState } from 'react';
import { Factory, Plus, Trash2, Edit3, MapPin, Package, DollarSign, Save, X } from 'lucide-react';

const SupplierConfig = ({ suppliers, setSuppliers, transportCosts, setTransportCosts, warehouses }) => {
  const [editingSupplier, setEditingSupplier] = useState(null);
  const [editingTransport, setEditingTransport] = useState({ supplier: null, warehouse: null });

  const addSupplier = () => {
    const newId = Math.max(...suppliers.map(s => s.id), 0) + 1;
    const newSupplier = {
      id: newId,
      name: `Supplier ${String.fromCharCode(64 + newId)}`,
      location: 'New Location',
      capacity: 100,
      cost: 50
    };
    
    setSuppliers([...suppliers, newSupplier]);
    
    // Extend transport costs matrix
    const newTransportCosts = transportCosts.map(row => [...row, 15]);
    if (suppliers.length === 0) {
      newTransportCosts.push(new Array(warehouses.length).fill(15));
    } else {
      newTransportCosts.push(new Array(warehouses.length).fill(15));
    }
    setTransportCosts(newTransportCosts);
  };

  const removeSupplier = (supplierId) => {
    const supplierIndex = suppliers.findIndex(s => s.id === supplierId);
    if (supplierIndex === -1) return;

    setSuppliers(suppliers.filter(s => s.id !== supplierId));
    
    // Remove corresponding row from transport costs
    const newTransportCosts = transportCosts.filter((_, index) => index !== supplierIndex);
    setTransportCosts(newTransportCosts);
  };

  const updateSupplier = (supplierId, field, value) => {
    setSuppliers(suppliers.map(supplier => 
      supplier.id === supplierId 
        ? { ...supplier, [field]: field === 'capacity' || field === 'cost' ? Number(value) : value }
        : supplier
    ));
  };

  const updateTransportCost = (supplierIndex, warehouseIndex, value) => {
    const newTransportCosts = [...transportCosts];
    newTransportCosts[supplierIndex][warehouseIndex] = Number(value);
    setTransportCosts(newTransportCosts);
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
          <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
            <Factory className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Supplier Configuration</h2>
            <p className="text-gray-300">Manage suppliers and transportation costs</p>
          </div>
        </div>
        <button
          onClick={addSupplier}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg"
        >
          <Plus size={18} />
          <span>Add Supplier</span>
        </button>
      </div>

      {/* Suppliers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {suppliers.map((supplier, index) => (
          <div key={supplier.id} className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-500/20 rounded-lg">
                  <Factory className="w-5 h-5 text-purple-400" />
                </div>
                <EditableField
                  value={supplier.name}
                  onSave={(value) => updateSupplier(supplier.id, 'name', value)}
                  placeholder="Supplier name"
                />
              </div>
              <button
                onClick={() => removeSupplier(supplier.id)}
                className="text-red-400 hover:text-red-300 p-1 hover:bg-red-500/10 rounded-lg transition-all duration-200"
              >
                <Trash2 size={16} />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-4 h-4 text-gray-400" />
                <EditableField
                  value={supplier.location}
                  onSave={(value) => updateSupplier(supplier.id, 'location', value)}
                  placeholder="Location"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Package className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300 text-sm">Capacity:</span>
                <EditableField
                  value={supplier.capacity}
                  onSave={(value) => updateSupplier(supplier.id, 'capacity', value)}
                  type="number"
                  placeholder="Capacity"
                />
              </div>

              <div className="flex items-center space-x-3">
                <DollarSign className="w-4 h-4 text-gray-400" />
                <span className="text-gray-300 text-sm">Unit Cost:</span>
                <EditableField
                  value={`₹${supplier.cost}`}
                  onSave={(value) => updateSupplier(supplier.id, 'cost', value.replace('₹', ''))}
                  placeholder="Unit cost"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Transport Cost Matrix */}
      {suppliers.length > 0 && warehouses.length > 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/10">
          <h3 className="text-xl font-semibold text-white mb-6">Transportation Cost Matrix</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr>
                  <th className="text-left text-gray-300 p-3 border-b border-white/10">Supplier</th>
                  {warehouses.map((warehouse) => (
                    <th key={warehouse.id} className="text-center text-gray-300 p-3 border-b border-white/10">
                      {warehouse.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {suppliers.map((supplier, supplierIndex) => (
                  <tr key={supplier.id} className="hover:bg-white/5 transition-colors">
                    <td className="text-white p-3 border-b border-white/5 font-medium">
                      {supplier.name}
                    </td>
                    {warehouses.map((warehouse, warehouseIndex) => (
                      <td key={warehouse.id} className="text-center p-3 border-b border-white/5">
                        <input
                          type="number"
                          value={transportCosts[supplierIndex]?.[warehouseIndex] || 0}
                          onChange={(e) => updateTransportCost(supplierIndex, warehouseIndex, e.target.value)}
                          className="w-16 bg-white/10 text-white text-center px-2 py-1 rounded border border-white/20 focus:border-blue-400 outline-none"
                          min="0"
                          step="0.1"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-400 text-sm mt-4">
            * Transportation costs are per unit from supplier to warehouse
          </p>
        </div>
      )}

      {suppliers.length === 0 && (
        <div className="bg-white/5 backdrop-blur-lg rounded-2xl p-12 border border-white/10 text-center">
          <Factory className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Suppliers Added</h3>
          <p className="text-gray-300 mb-6">Add your first supplier to start optimizing your supply chain</p>
          <button
            onClick={addSupplier}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-300"
          >
            <Plus size={18} />
            <span>Add First Supplier</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default SupplierConfig;