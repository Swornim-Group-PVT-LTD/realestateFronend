"use client";
import { usePathname } from "next/navigation";
import { useContext } from "react";
import { SearchContext } from "../../../dashboard/SearchContext";
import styles from "./navbar.module.css";
import {
  MdNotifications,
  MdOutlineChat,
  MdPublic,
  MdSearch,
} from "react-icons/md";
import { Popover, Button, Card } from "flowbite-react";

const Navbar = () => {
  const pathname = usePathname();

  const { searchQuery, setSearchQuery } = useContext(SearchContext);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const content = (
    <Card className="w-full text-sm text-gray-500 dark:text-gray-400 rounded-lg">
      <div className="border-b  px-3 py-2 border-blue-950 bg-blue-950 text-white">
        <h3 className="font-semibold ">Notifications</h3>
      </div>
      <div className="px-3 py-5">
        <Card className="border border-green-500">
          <div className="px-1 py-2 font-bold ">
            <p>And here some amazing content. It very engaging. Right?</p>
          </div>
        </Card>
        <Card className="mt-3 border border-yellow-500">
          <div className="px-1 py-2  ">
            <p>And here some amazing content. It very engaging. Right?</p>
          </div>
        </Card>
      </div>
    </Card>
  );

  return (
    <div className={styles.container}>
      <div className={styles.title}>{pathname.split("/").pop()}</div>
      <div className={styles.menu}>
        <div className={styles.search}>
          <MdSearch />
          {/* <input type="text" placeholder="Search..." className={styles.input}  /> */}
          <input
            type="text"
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearchChange}
            className={styles.input}
          />
        </div>
        <div className={styles.icons}>
          <MdOutlineChat size={20} />
          <Popover
            content={content}
            placement="bottom"
            className="mt-5 bg-white z-50  rounded-lg"
          >
            <div>
              <MdNotifications size={20} />
            </div>
          </Popover>
          <MdPublic size={20} />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
