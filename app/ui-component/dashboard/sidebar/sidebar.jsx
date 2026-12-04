"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import MenuLink from "./menulink/menuLink";
import styles from "./sidebar.module.css";
import Logout from "../../logout/logout";
import {
  MdDashboard,
  MdSupervisedUserCircle,
  MdShoppingBag,
  MdAttachMoney,
  MdWork,
  MdCategory,
  MdPeople,
  MdOutlineSettings,
  MdHelpCenter,
  MdAddPhotoAlternate,
  MdProductionQuantityLimits,
  MdOutlineStroller,
  MdPlaylistAddCircle,
  MdShoppingCart,
  MdSupportAgent,
  MdContacts,
  MdLogout,
} from "react-icons/md";
import { FaWpforms } from "react-icons/fa";
import { parseCookies, destroyCookie } from "nookies"; // Import parseCookies from nookies
import SERVER_URL from "../../../urlConfig/serverUrl";

const menuItems = [
  {
    title: "Pages",
    list: [
      {
        title: "Dashboard",
        path: "/dashboard",
        icon: <MdDashboard />,
      },
      {
        title: "Add Carousel Image",
        path: "/dashboard/carouselimage",
        icon: <MdAddPhotoAlternate />,
      },
    ],
  },
  {
    title: "Product",
    list: [
      {
        title: "Add Product Category",
        path: "/dashboard/category",
        icon: <MdCategory />,
      },
      {
        title: "Manage Product",
        path: "",
        icon: <MdShoppingCart />,
        submenu: [
          {
            title: "Add Product",
            path: "/dashboard/products",
            icon: <MdShoppingCart />,
          },
          {
            title: "Product List",
            path: "/dashboard/products/productList",
            icon: <MdPlaylistAddCircle />,
          },
        ],
      },
      {
        title: "Order Details",
        path: "/dashboard/orderlist",
        icon: <MdOutlineStroller />,
      },
      {
        title: "Customer Leads",
        path: "/dashboard/customerLead",
        icon: <MdPeople />,
      },
      {
        title: "Application",
        path: "/dashboard/application",
        icon: <FaWpforms />,
      },
    ],
  },
  {
    title: "Other Info",
    list: [
      {
        title: "Manage Agent",
        path: "",
        icon: <MdSupportAgent />,
        submenu: [
          {
            title: "Add Agent",
            path: "/dashboard/agent",
            icon: <MdSupportAgent />,
          },
          {
            title: "Agent List",
            path: "/dashboard/agent/agentList",
            icon: <MdPlaylistAddCircle />,
          },
        ],
      },
      // {
      //   title: "Contact Details",
      //   path: "/dashboard/contactDetails",
      //   icon: <MdContacts />,
      // },
      {
        title: "About Information",
        path: "/dashboard/aboutInformation",
        icon: <MdWork />,
      },
    ],
  },
  {
    title: "User",
    list: [
      {
        title: "Users Profile",
        path: "/dashboard/userprofile",
        icon: <MdSupervisedUserCircle />,
      },
      {
        title: "Settings",
        path: "/dashboard/settings",
        icon: <MdOutlineSettings />,
      },
      {
        title: "Help",
        path: "/dashboard/help",
        icon: <MdHelpCenter />,
      },
    ],
  },
];

const Sidebar = () => {
  const [userDetails, setUserDetails] = useState({
    firstName: "",
    email: "",
    profileImagePath: "",
  });

  const [openSubmenus, setOpenSubmenus] = useState({});

  useEffect(() => {
    const cookies = parseCookies();

    setUserDetails({
      firstName: cookies.firstName || "User",
      email: cookies.email || "No Email",
      profileImagePath: cookies.profileImagePath.replace("~", "") || "No image",
    });
  }, []);

  const toggleSubmenu = (title) => {
    setOpenSubmenus((prevState) => ({
      ...prevState,
      [title]: !prevState[title],
    }));
  };

  return (
    <div className={styles.container}>
      <div className={styles.user}>
        <Image
          className="rounded-full "
          src={`${SERVER_URL}${userDetails.profileImagePath}`}
          alt="Profile Image"
          width="50"
          height="50"
        />
        <div className={styles.userDetail}>
          <span className={styles.username}>{userDetails.firstName}</span>
          <span className={styles.userEmail}>{userDetails.email}</span>
          <span className={styles.userTitle}>Administrator </span>
        </div>
      </div>
      <ul className={styles.list}>
        {menuItems.map((cat) => (
          <li key={cat.title}>
            <span className={styles.cat}>{cat.title}</span>
            {cat.list.map((item) => (
              <React.Fragment key={item.title}>
                <div onClick={() => item.submenu && toggleSubmenu(item.title)}>
                  <MenuLink item={item} />
                </div>
                {item.submenu && openSubmenus[item.title] && (
                  <ul className={styles.submenu}>
                    {item.submenu.map((subItem) => (
                      <li key={subItem.title}>
                        <MenuLink item={subItem} />
                      </li>
                    ))}
                  </ul>
                )}
              </React.Fragment>
            ))}
          </li>
        ))}
      </ul>
      <Logout />
    </div>
  );
};

export default Sidebar;
