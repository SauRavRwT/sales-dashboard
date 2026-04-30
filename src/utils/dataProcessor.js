export const processData = (rawData) => {
  try {
    if (!rawData || typeof rawData !== 'object') {
      return {
        totalRevenue: 0,
        totalItemsSold: 0,
        uniqueCustomers: 0,
        lowStockItems: [],
        salesOverTime: [],
        recentTransactions: [],
        rawData: {}
      };
    }

    const products = rawData.products || {};
    const sales = rawData.sales || {};

    let totalRevenue = 0;
    let totalItemsSold = 0;
    const uniqueCustomersSet = new Set();
    const lowStockItems = [];
    const salesByDateMap = new Map();
    const allTransactions = [];

    // 1. Process Products for Low Stock Alerts (quantity <= 15)
    Object.values(products).forEach(product => {
      if (product.quantity <= 15) {
        lowStockItems.push({
          itemId: product.name || product.id || 'Unknown Item',
          stock: product.quantity || 0,
          price: product.price || 0
        });
      }
    });

    // 2. Process Sales
    Object.entries(sales).forEach(([dateStr, dateSales]) => {
      let dailyRevenue = 0;
      let dailyItemsSold = 0;

      Object.values(dateSales).forEach(transaction => {
        const txTotal = transaction.total || 0;
        totalRevenue += txTotal;
        dailyRevenue += txTotal;

        if (transaction.userId) {
          uniqueCustomersSet.add(transaction.userId);
        }

        let txQuantity = 0;
        let txItemNames = [];
        
        if (Array.isArray(transaction.items)) {
          transaction.items.forEach(item => {
            const itemQty = item.quantity || 0;
            txQuantity += itemQty;
            const productName = products[item.id]?.name || `Item ${item.id}`;
            txItemNames.push(`${productName} (x${itemQty})`);
          });
        }
        
        totalItemsSold += txQuantity;
        dailyItemsSold += txQuantity;

        let email = transaction.userEmail || 'N/A';
        let username = transaction.userEmail ? transaction.userEmail.split('@')[0] : 'Guest';
        const rawTimestamp = transaction.timestamp || transaction.date || transaction.time || '';
        const transactionTimestamp = typeof rawTimestamp === 'number'
          ? rawTimestamp
          : rawTimestamp
            ? Date.parse(rawTimestamp)
            : Date.now();
        const saleId = transaction.sale_id || transaction.id || transactionTimestamp || Date.now();

        allTransactions.push({
          sale_id: saleId,
          timestamp: transactionTimestamp,
          username,
          email,
          item_id: txItemNames.join(', '),
          quantity_sold: txQuantity,
          line_total: txTotal
        });
      });

      salesByDateMap.set(dateStr, { date: dateStr, revenue: dailyRevenue, itemsSold: dailyItemsSold });
    });

    const uniqueCustomers = uniqueCustomersSet.size;
    const salesOverTime = Array.from(salesByDateMap.values()).sort((a, b) => a.date.localeCompare(b.date));
    
    const sortedTransactions = [...allTransactions].sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    const recentTransactions = sortedTransactions.slice(0, 10);

    return {
      totalRevenue,
      totalItemsSold,
      uniqueCustomers,
      lowStockItems,
      salesOverTime,
      recentTransactions,
      rawData
    };

  } catch (error) {
    console.error("Error processing data:", error);
    throw error;
  }
};
