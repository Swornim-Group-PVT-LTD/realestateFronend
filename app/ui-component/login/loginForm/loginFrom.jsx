"use client";
import Image from "next/image";
import logo from "../../../../public/noavatar.png";
import { Label, Button, TextInput } from "flowbite-react";
import { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";
import BASE_URL from "../../../urlConfig/urlConfig";
import { setCookie } from "nookies"; // Import setCookie from nookies
import Link from "next/link";

const LoginForm = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const router = useRouter();

  const handleInputChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(`${BASE_URL}/Login/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const response_data = await response.json();

        // Destructure and set cookies
        const {
          id,
          profileImagePath,
          userName,
          firstName,
          lastName,
          occupation,
          address,
          contactNumber,
          email,
          expiration,
          post,
          role,
          token,
        } = response_data;

        // Set cookies with user data
        setCookie(null, "id", id, {
          maxAge: 30 * 24 * 60 * 60, // 30 days
          path: "/",
        });
        setCookie(null, "profileImagePath", profileImagePath, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "userName", userName, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "firstName", firstName, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "lastName", lastName, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "occupation", occupation, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "address", address, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "contactNumber", contactNumber, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "email", email, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "expiration", expiration, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "post", post, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "role", role, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });
        setCookie(null, "token", token, {
          maxAge: 30 * 24 * 60 * 60,
          path: "/",
        });

        toast.success("Successfully Logged In!");
        router.push("/dashboard"); // Redirect after successful login
      } else {
        const errorMessage = await response.text();
        console.error(`Failed to submit form data: ${errorMessage}`);
        toast.warning("Validation Error!", {
          position: "top-left",
        });
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Server Error!", {
        position: "top-right",
      });
    }
  };

  return (
    <>
      <div className="max-auto rounded overflow-hidden shadow-lg bg-slate-50">
        <div className="flex min-h-full flex-1 flex-col justify-center px-6 py-12 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-sm">
            <Image
              className="mx-auto w-44 h-44"
              src={logo}
              alt="Your Company"
              width={200}
              height={200}
            />
            <h2 className="mt-10 text-center text-2xl font-bold leading-9 tracking-tight text-gray-900">
              Log in to your account
            </h2>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <Label
                  htmlFor="email"
                  className="block text-sm font-medium leading-6 text-gray-900"
                >
                  Email address
                </Label>
                <div className="mt-2">
                  <TextInput
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <Label
                    htmlFor="password"
                    className="block text-sm font-medium leading-6 text-gray-900"
                  >
                    Password
                  </Label>
                  <div className="text-sm">
                    <a
                      href="#"
                      className="font-semibold text-cyan-600 hover:text-cyan-950"
                    >
                      Forgot password?
                    </a>
                  </div>
                </div>
                <div className="mt-2">
                  <TextInput
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div>
                <Button type="submit">Sign in</Button>
              </div>
            </form>

            <p className="mt-10 text-center text-sm text-gray-500">
              Not a member?{" "}
              <Link
                href="/register"
                className="font-semibold leading-6 text-rose-600 hover:text-indigo-500"
              >
                Register Now
              </Link>
            </p>
          </div>
        </div>
      </div>
      <ToastContainer />
    </>
  );
};

export default LoginForm;
