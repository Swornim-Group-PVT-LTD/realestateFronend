"use client";

import React, { useState, useEffect } from "react";
import { Line, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  BarController,
  Zoom,
} from "chart.js";
import zoomPlugin from "chartjs-plugin-zoom";
import { Card } from "flowbite-react";
import BASE_URL from "../urlConfig/urlConfig";

ChartJS.register(
  LineElement,
  BarElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
  BarController,
  zoomPlugin
);

const MyChartComponent = () => {
  const [productData, setProductData] = useState([]);
  const [leadData, setLeadData] = useState([]);

  const fetchData = async () => {
    const Productresponse = await fetch(`${BASE_URL}/Product/ProductList`);
    const products = await Productresponse.json();

    const Leadresponse = await fetch(`${BASE_URL}/Lead/leadList`);
    const leads = await Leadresponse.json();

    const mapDataToMonth = (data, dateField) => {
      const monthData = new Array(12).fill(0);
      data.forEach((item) => {
        const date = new Date(item[dateField]);
        const month = date.getMonth();
        monthData[month] += 1;
      });
      return monthData;
    };

    setProductData(mapDataToMonth(products, "createdDate"));
    setLeadData(mapDataToMonth(leads, "createdDate"));
  };

  useEffect(() => {
    fetchData();
  }, []);

  const lineData = {
    labels: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    datasets: [
      {
        label: "Product",
        data: productData, // Data for products, dynamically populated
        backgroundColor: "#05976a",
        borderColor: "#05976a",
        borderWidth: 2,
      },
    ],
  };

  const barData = {
    labels: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    datasets: [
      {
        label: "Customer Leads",
        data: leadData, // Data for leads, dynamically populated
        backgroundColor: "#a16107",
        borderColor: "#914106",
        borderWidth: 2,
      },
    ],
  };

  const optionsProduct = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: "Product",
      },
      zoom: {
        pan: {
          enabled: true,
          mode: "x",
        },
        zoom: {
          wheel: {
            enabled: true,
          },
          pinch: {
            enabled: true,
          },
          mode: "x",
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Months",
        },
      },
      y: {
        title: {
          display: true,
          text: "Count",
        },
      },
    },
  };

  const optionsLead = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: "top",
      },
      title: {
        display: true,
        text: "Customer Leads",
      },
      zoom: {
        pan: {
          enabled: true,
          mode: "x",
        },
        zoom: {
          wheel: {
            enabled: true,
          },
          pinch: {
            enabled: true,
          },
          mode: "x",
        },
      },
    },
    scales: {
      x: {
        title: {
          display: true,
          text: "Months",
        },
      },
      y: {
        title: {
          display: true,
          text: "Count",
        },
      },
    },
  };

  return (
    <div
      style={{ margin: "0 auto" }}
      className="flex justify-around w-full h-96 gap-10 "
    >
      <Card className="w-1/2">
        <h3>Product Chart</h3>
        <Bar data={lineData} options={optionsProduct} />
      </Card>
      <Card className="w-1/2">
        <h3>Customer Leads Chart</h3>
        <Bar data={barData} options={optionsLead} />
      </Card>
    </div>
  );
};

export default MyChartComponent;
