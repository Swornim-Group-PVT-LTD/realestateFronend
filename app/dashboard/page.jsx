"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import Card from "../ui-component/dashboard/card/card";
import styles from "../ui-component/dashboard/dashboard.module.css";
import BASE_URL from "../urlConfig/urlConfig";

const UserDetailsPage = dynamic(() => import("./userdetails/page"), { ssr: false });
const MyChartComponent = dynamic(() => import("./chart"), { ssr: false });

const TARGET_COUNT = 500;

const Dashboard = () => {
  const [productData, setProductData] = useState({ count: 0 });
  const [userData, setUserData] = useState({ count: 0 });
  const [agentData, setAgentData] = useState({ count: 0 });
  const [leadData, setLeadData] = useState({ count: 0 });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const Productresponse = await fetch(`${BASE_URL}/Product/ProductList`);
      const products = await Productresponse.json();

      const Userresponse = await fetch(`${BASE_URL}/User`);
      const users = await Userresponse.json();

      const Agentresponse = await fetch(`${BASE_URL}/Agent/AgentsList`);
      const agents = await Agentresponse.json();

      const Leadresponse = await fetch(`${BASE_URL}/Lead/leadList`);
      const leads = await Leadresponse.json();

      setProductData({ count: products.length });
      setUserData({ count: users.length });
      setAgentData({ count: agents.length });
      setLeadData({ count: leads.length });
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  const calculateChange = (current) => {
    return (current / TARGET_COUNT) * 100;
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.main}>
        <div className={styles.cards}>
          <Card
            productCount={productData.count}
            userCount={userData.count}
            agentCount={agentData.count}
            leadCount={leadData.count}
            productChange={calculateChange(productData.count)}
            userChange={calculateChange(userData.count)}
            agentChange={calculateChange(agentData.count)}
            leadChange={calculateChange(leadData.count)}
          />
        </div>
        <UserDetailsPage />

        <div className="mt-10">
          <MyChartComponent />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
