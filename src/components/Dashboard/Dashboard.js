import React, { useEffect, useState } from "react";
import { IndianRupee, ShoppingCart, Users, Package } from "lucide-react";
import { ref, onValue } from "firebase/database";
import { database } from "../../firebase";
import { processData } from "../../utils/dataProcessor";
import StatCard from "../StatCard/StatCard";
import SalesChart from "../SalesChart/SalesChart";
import RecentTransactions from "../RecentTransactions/RecentTransactions";
import LowStockAlert from "../LowStockAlert/LowStockAlert";
import "./Dashboard.css";

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const dataRef = ref(database, "/");

    const unsubscribe = onValue(
      dataRef,
      (snapshot) => {
        try {
          const val = snapshot.val();
          // console.log("Firebase data received:", val);

          let rawData = val || {};

          // console.log("Processed rawData:", rawData);
          const processedData = processData(rawData);
          // console.log("Processed data:", processedData);
          setData(processedData);
          setLoading(false);
        } catch (err) {
          // console.error("Dashboard error:", err);
          setError("Failed to process dashboard data from Firebase.");
          setLoading(false);
        }
      },
      (err) => {
        console.error("Firebase error:", err);
        setError(
          "Failed to connect to Firebase Database. Please check your configuration and permissions.",
        );
        setLoading(false);
      },
    );

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="dashboard-error">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1 className="dashboard-title">Canteen Sales Dashboard</h1>
        <p className="dashboard-subtitle">
          Real-time performance and analytics
        </p>
      </div>

      <div className="kpi-grid">
        <StatCard
          title="Total Revenue"
          value={`₹${data.totalRevenue.toLocaleString()}`}
          icon={IndianRupee}
          trend={12.5}
        />
        <StatCard
          title="Items Sold"
          value={data.totalItemsSold.toLocaleString()}
          icon={ShoppingCart}
          trend={8.2}
        />
        <StatCard
          title="Unique Customers"
          value={data.uniqueCustomers.toLocaleString()}
          icon={Users}
          trend={-2.4}
        />
        <StatCard
          title="Low Stock Items"
          value={data.lowStockItems.length}
          icon={Package}
        />
      </div>

      <div className="dashboard-main">
        <div className="chart-section">
          <SalesChart data={data.salesOverTime} />
        </div>

        <div className="alerts-section">
          <LowStockAlert items={data.lowStockItems} />
        </div>
      </div>

      <div className="dashboard-footer">
        <RecentTransactions transactions={data.recentTransactions} />
      </div>
    </div>
  );
};

export default Dashboard;
