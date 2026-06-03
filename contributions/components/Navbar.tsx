/*Navbar, extracted component from Jimmy's dashboard, used to provide a consistent navigation bar across the application.*/
"use client"

import React from "react";
import { Roboto_Slab } from "next/font/google";
import Image from "next/image";
import { logout } from "../actions/auth";
import { useRouter } from "next/navigation";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});

interface NavbarProps {
  username?: string;
  accountType: boolean;
  pfpIndex: number;
}

/*Username should be grabbed from the database upon succesful navigation to the main dash page.*/
export default function Navbar({
  username,
  accountType,
  pfpIndex,
}: NavbarProps) {
  const [openDropdown, setOpenDropdown] = React.useState(false);
  const [menuOpen, setOpenMenu] = React.useState(false);
  const router = useRouter();

  return (
    <>
      <nav className="w-full flex p-4 bg-white shadow-md sticky top-0 z-20 start-0 border-1">
        <div className="w-full flex relative">
          {/*Voyager logo and text, along with dashboard links separated to the left.*/}
          <div className="flex items-center justify-center mr-auto pr-10" onClick={accountType ? () => router.push("/home/manager") : () => router.push("/home/employee")}>
            <div className="flex items-center rounded-md hover:bg-zinc-100">
              <Image src="/voyagerlogo.png" alt="logo" width={40} height={40} />
              <p className="text-xl font-bold text-black pr-5">Voyager</p>
            </div>
          </div>

          {/*Hamburger button for mobile*/}
          <button
            className="md:hidden flex flex-col justify-center items-center gap-1.5 p-2 rounded hover:bg-zinc-100 ml-auto"
            onClick={() => setOpenMenu(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-5 h-0.5 bg-black transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-black transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block w-5 h-0.5 bg-black transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`}
            />
          </button>

          {/*Mobile dropdown*/}
          {menuOpen && (
            <div className="absolute top-full me-0 w-full bg-white shadow-md flex flex-col border-t border-zinc-100 rounded-md">
              <div className="border-b border-zinc-200 flex justify-between">
                <p className="inline-flex items-center w-full p-2 text-black">
                  {username}
                </p>
                <p className="inline-flex items-center p-2 bg-zinc-100 text-black">
                  {accountType === true ? "Manager" : "Employee"}
                </p>
              </div>
              <a
                href="#"
                className="inline-flex items-center p-2 active:bg-zinc-100 text-black"
              >
                Home
              </a>
              <a
                href="#"
                className="inline-flex items-center p-2 active:bg-zinc-100 text-black"
              >
                Settings
              </a>
              <a
                href="#"
                className="inline-flex items-center p-2 active:bg-red-200 text-black"
              >
                Signout
              </a>
            </div>
          )}

          {/*PFP and settings dropdown*/}
          <div className="hidden md:flex relative ml-auto gap-2">
            <p className="inline-flex items-center p-2 bg-zinc-100 text-black rounded-md">
              {accountType === true ? "Manager" : "Employee"}
            </p>
            <button
              type="button"
              aria-label="Profile"
              className="flex text-sm bg-neutral-100 border-2 border-zinc-300 rounded-full me-0 hover:border-zinc-400"
              onClick={() => setOpenDropdown(!openDropdown)}
            >
              <Image
                src={`/pfps/${pfpIndex}.png`}
                alt="Profile Photo"
                width={36}
                height={36}
                className="rounded-full"
              />
            </button>

            {openDropdown && (
              <div
                className="flex flex-col absolute right-0 mt-12 bg-white border-2 rounded-md shadow-md w-max"
                onMouseLeave={() => setOpenDropdown(false)}
              >
                <p className="inline-flex items-center w-full p-2 text-black border-b border-zinc-200">
                  {username}
                </p>
                <a
                  href="#"
                  className="inline-flex items-center p-2 hover:bg-zinc-100 text-black"
                >
                  Settings
                </a>
                <a
                  className="inline-flex items-center p-2 hover:bg-red-200 text-black"
                  onClick={async () => await logout()}
                >
                  Signout
                </a>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}
