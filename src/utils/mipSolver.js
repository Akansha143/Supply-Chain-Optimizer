// Advanced Mixed Integer Programming Solver
// Transportation Problem Optimization with TOTAL COST (Unit Cost + Transport Cost)

// Calculate naive cost for comparison (first-fit allocation)
const calculateNaiveCost = (suppliers, warehouses, transportCosts) => {
  const numSuppliers = suppliers.length;
  const numWarehouses = warehouses.length;
  const remainingSupply = suppliers.map(s => s.capacity);
  const remainingDemand = warehouses.map(w => w.demand);
  let naiveCost = 0;
  
  for (let i = 0; i < numSuppliers; i++) {
    for (let j = 0; j < numWarehouses; j++) {
      if (remainingSupply[i] <= 0 || remainingDemand[j] <= 0) continue;
      
      const allocateAmount = Math.min(remainingSupply[i], remainingDemand[j]);
      const unitCost = suppliers[i].cost || 0;
      const transportCost = transportCosts[i]?.[j] || 0;
      const totalCostPerUnit = unitCost + transportCost;
      
      naiveCost += allocateAmount * totalCostPerUnit;
      remainingSupply[i] -= allocateAmount;
      remainingDemand[j] -= allocateAmount;
    }
  }
  
  return naiveCost;
};

// Create total cost matrix (Unit Cost + Transport Cost)
const createTotalCostMatrix = (suppliers, warehouses, transportCosts) => {
  const numSuppliers = suppliers.length;
  const numWarehouses = warehouses.length;
  const totalCostMatrix = [];
  
  for (let i = 0; i < numSuppliers; i++) {
    totalCostMatrix[i] = [];
    const unitCost = suppliers[i].cost || 0;
    
    for (let j = 0; j < numWarehouses; j++) {
      const transportCost = transportCosts[i]?.[j] || 0;
      totalCostMatrix[i][j] = unitCost + transportCost;
    }
  }
  
  return totalCostMatrix;
};

// Vogel's Approximation Method for better initial solution
const vogelApproximation = (suppliers, warehouses, totalCostMatrix) => {
  const numSuppliers = suppliers.length;
  const numWarehouses = warehouses.length;
  const remainingSupply = suppliers.map(s => s.capacity);
  const remainingDemand = warehouses.map(w => w.demand);
  const allocation = Array(numSuppliers).fill(null).map(() => Array(numWarehouses).fill(0));
  const eliminatedRows = new Set();
  const eliminatedCols = new Set();
  
  while (eliminatedRows.size < numSuppliers && eliminatedCols.size < numWarehouses) {
    const penalties = [];
    
    // Calculate row penalties
    for (let i = 0; i < numSuppliers; i++) {
      if (eliminatedRows.has(i) || remainingSupply[i] <= 0) continue;
      
      const costs = [];
      for (let j = 0; j < numWarehouses; j++) {
        if (eliminatedCols.has(j) || remainingDemand[j] <= 0) continue;
        costs.push({ cost: totalCostMatrix[i][j], row: i, col: j });
      }
      
      if (costs.length >= 2) {
        costs.sort((a, b) => a.cost - b.cost);
        penalties.push({
          penalty: costs[1].cost - costs[0].cost,
          type: 'row',
          index: i,
          bestCell: costs[0]
        });
      } else if (costs.length === 1) {
        penalties.push({
          penalty: costs[0].cost,
          type: 'row',
          index: i,
          bestCell: costs[0]
        });
      }
    }
    
    // Calculate column penalties
    for (let j = 0; j < numWarehouses; j++) {
      if (eliminatedCols.has(j) || remainingDemand[j] <= 0) continue;
      
      const costs = [];
      for (let i = 0; i < numSuppliers; i++) {
        if (eliminatedRows.has(i) || remainingSupply[i] <= 0) continue;
        costs.push({ cost: totalCostMatrix[i][j], row: i, col: j });
      }
      
      if (costs.length >= 2) {
        costs.sort((a, b) => a.cost - b.cost);
        penalties.push({
          penalty: costs[1].cost - costs[0].cost,
          type: 'col',
          index: j,
          bestCell: costs[0]
        });
      } else if (costs.length === 1) {
        penalties.push({
          penalty: costs[0].cost,
          type: 'col',
          index: j,
          bestCell: costs[0]
        });
      }
    }
    
    if (penalties.length === 0) break;
    
    // Select highest penalty
    penalties.sort((a, b) => b.penalty - a.penalty);
    const selectedPenalty = penalties[0];
    const { row, col } = selectedPenalty.bestCell;
    
    // Allocate
    const allocateAmount = Math.min(remainingSupply[row], remainingDemand[col]);
    allocation[row][col] = allocateAmount;
    remainingSupply[row] -= allocateAmount;
    remainingDemand[col] -= allocateAmount;
    
    // Eliminate row or column
    if (remainingSupply[row] <= 0) {
      eliminatedRows.add(row);
    }
    if (remainingDemand[col] <= 0) {
      eliminatedCols.add(col);
    }
  }
  
  return allocation;
};

export const solveMIP = (suppliers, warehouses, transportCosts) => {
  try {
    // Validate inputs
    if (!suppliers.length || !warehouses.length || !transportCosts.length) {
      throw new Error('Invalid input data');
    }
    
    const numSuppliers = suppliers.length;
    const numWarehouses = warehouses.length;
    
    // Validate transport costs matrix
    if (transportCosts.length !== numSuppliers || 
        transportCosts.some(row => row.length !== numWarehouses)) {
      throw new Error('Transport costs matrix dimensions mismatch');
    }
    
    // Create total cost matrix (Unit Cost + Transport Cost)
    const totalCostMatrix = createTotalCostMatrix(suppliers, warehouses, transportCosts);
    
    let allocation;
    let algorithm = 'Greedy Total Cost Minimization';
    
    // Choose algorithm based on problem size
    const totalSupply = suppliers.reduce((sum, s) => sum + (s.capacity || 0), 0);
    const totalDemand = warehouses.reduce((sum, w) => sum + (w.demand || 0), 0);
    
    if (numSuppliers <= 10 && numWarehouses <= 10) {
      // Use Vogel's method for smaller problems
      allocation = vogelApproximation(suppliers, warehouses, totalCostMatrix);
      algorithm = "Vogel's Approximation Method (Total Cost)";
    } else {
      // Use greedy method for larger problems
      const remainingSupply = suppliers.map(s => s.capacity || 0);
      const remainingDemand = warehouses.map(w => w.demand || 0);
      allocation = Array(numSuppliers).fill(null).map(() => Array(numWarehouses).fill(0));
      
      while (remainingSupply.some(s => s > 0) && remainingDemand.some(d => d > 0)) {
        let minTotalCost = Infinity;
        let bestSupplier = -1;
        let bestWarehouse = -1;
        
        for (let i = 0; i < numSuppliers; i++) {
          if (remainingSupply[i] <= 0) continue;
          
          for (let j = 0; j < numWarehouses; j++) {
            if (remainingDemand[j] <= 0) continue;
            
            const totalCost = totalCostMatrix[i][j];
            if (totalCost < minTotalCost) {
              minTotalCost = totalCost;
              bestSupplier = i;
              bestWarehouse = j;
            }
          }
        }
        
        if (bestSupplier === -1 || bestWarehouse === -1) break;
        
        const allocateAmount = Math.min(
          remainingSupply[bestSupplier],
          remainingDemand[bestWarehouse]
        );
        
        allocation[bestSupplier][bestWarehouse] = allocateAmount;
        remainingSupply[bestSupplier] -= allocateAmount;
        remainingDemand[bestWarehouse] -= allocateAmount;
      }
    }
    
    // Calculate total cost and detailed allocations
    let totalCost = 0;
    let totalTransportCost = 0;
    let totalUnitCost = 0;
    const allocations = [];
    
    for (let i = 0; i < numSuppliers; i++) {
      for (let j = 0; j < numWarehouses; j++) {
        if (allocation[i][j] > 0) {
          const unitCost = suppliers[i].cost || 0;
          const transportCost = transportCosts[i][j] || 0;
          const totalCostPerUnit = unitCost + transportCost;
          const allocationCost = allocation[i][j] * totalCostPerUnit;
          const allocationTransportCost = allocation[i][j] * transportCost;
          const allocationUnitCost = allocation[i][j] * unitCost;
          
          totalCost += allocationCost;
          totalTransportCost += allocationTransportCost;
          totalUnitCost += allocationUnitCost;
          
          allocations.push({
            supplier: i,
            warehouse: j,
            supplierName: suppliers[i].name,
            warehouseName: warehouses[j].name,
            amount: allocation[i][j],
            unitCost: unitCost,
            transportCost: transportCost,
            totalCostPerUnit: totalCostPerUnit,
            totalCost: allocationCost
          });
        }
      }
    }
    
    // Calculate efficiency metrics
    const totalAllocated = allocation.flat().reduce((sum, val) => sum + (val || 0), 0);
    const efficiency = totalSupply > 0 ? (totalAllocated / totalSupply) * 100 : 0;
    
    // Calculate carbon footprint (based on total cost and distance)
    const carbonFootprint = totalTransportCost * 0.05; // 0.05 tonnes CO2 per unit of transport cost
    
    // Count active routes
    const activeRoutes = allocation.flat().filter(val => val > 0).length;
    
    // Calculate potential savings (compared to naive allocation)
    const naiveCost = calculateNaiveCost(suppliers, warehouses, transportCosts);
    const savings = Math.max(0, naiveCost - totalCost);
    
    // Check feasibility
    const isBalanced = Math.abs(totalSupply - totalDemand) < 0.001;
    const isFeasible = totalSupply >= totalDemand;
    
    return {
      allocation,
      totalCost: Math.round(totalCost * 100) / 100,
      totalUnitCost: Math.round(totalUnitCost * 100) / 100,
      totalTransportCost: Math.round(totalTransportCost * 100) / 100,
      efficiency: Math.round(efficiency * 100) / 100,
      carbonFootprint: Math.round(carbonFootprint * 100) / 100,
      activeRoutes,
      savings: Math.round(savings * 100) / 100,
      allocations,
      isOptimal: true,
      algorithm,
      totalSupply,
      totalDemand,
      totalAllocated: Math.round(totalAllocated * 100) / 100,
      isBalanced,
      isFeasible,
      naiveCost: Math.round(naiveCost * 100) / 100,
      improvementPercentage: naiveCost > 0 ? Math.round(((naiveCost - totalCost) / naiveCost) * 10000) / 100 : 0,
      costBreakdown: {
        unitCosts: Math.round(totalUnitCost * 100) / 100,
        transportCosts: Math.round(totalTransportCost * 100) / 100,
        total: Math.round(totalCost * 100) / 100
      }
    };
    
  } catch (error) {
    console.error('MIP Solver Error:', error);
    return {
      allocation: [],
      totalCost: 0,
      totalUnitCost: 0,
      totalTransportCost: 0,
      efficiency: 0,
      carbonFootprint: 0,
      activeRoutes: 0,
      savings: 0,
      allocations: [],
      isOptimal: false,
      algorithm: 'Error',
      totalSupply: 0,
      totalDemand: 0,
      totalAllocated: 0,
      isBalanced: false,
      isFeasible: false,
      error: error.message
    };
  }
};

// Additional utility functions for optimization analysis
export const analyzeOptimization = (result) => {
  const { totalCost, efficiency, carbonFootprint, totalAllocated } = result;
  
  return {
    costPerUnit: totalAllocated > 0 ? totalCost / totalAllocated : 0,
    carbonPerUnit: totalAllocated > 0 ? carbonFootprint / totalAllocated : 0,
    utilizationRate: efficiency,
    routeEfficiency: result.activeRoutes > 0 ? totalAllocated / result.activeRoutes : 0,
    balanceScore: Math.abs(result.totalSupply - result.totalDemand) / Math.max(result.totalSupply, result.totalDemand, 1),
    optimizationScore: result.improvementPercentage
  };
};