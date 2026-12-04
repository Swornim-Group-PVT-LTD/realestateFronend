import React from "react";
import { Button } from "flowbite-react";
import { destroyCookie } from "nookies"; // Import destroyCookie from nookies
import { useRouter } from "next/navigation"; // Import useRouter from next/router
import { MdExitToApp } from "react-icons/md"; // Import MdExitToApp from react-icons/md
import styles from "./logout.module.css";

const Logout = () => {
  const router = useRouter();

  const handleLogout = () => {
    destroyCookie(null, "token");
    router.push("/login");
  };

  return (
    <div>
      <form onSubmit={handleLogout}>
        <Button type="submit" className={styles.logout}>
          <MdExitToApp className={styles.icon} /> {/* Use MdExitToApp icon */}
          Logout
        </Button>
      </form>
    </div>
  );
};

export default Logout;
