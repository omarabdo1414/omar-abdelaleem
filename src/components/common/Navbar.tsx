"use client";

import Link from "next/link"
import { List as ListIcon, X as CloseIcon } from "lucide-react";
import { Button } from "../ui/button"

import { useState } from "react"

const Navbar = () => {
    const [open, setOpen] = useState(false);

    const Routes = [
      {
        id: "home",
        title: "Home",
        href: "/",
      },
      {
        id: "projects",
        title: "Projects",
        href: "/projects",
      },
      {
        id: "about",
        title: "About",
        href: "/about",
      },
    ];

    return (
        <>
        {/* Desktop View */}
        <nav className="shadow-lg" id="navbar">
            <div className="content-container flex items-center justify-between py-5 dark:border-b dark:border-[#818183]">
                <Link href="/" className="flex items-center text-lg font-semibold dark:text-white lg:text-2xl">
                    Omar Abdo
                </Link>
                <div className="md:nav-list md:flex md:items-center md:gap-15 hidden">
                    <ul className="flex lg:gap-15 gap-8 items-center">
                        {Routes.map((route) => (
                          <li className="text-lg dark:text-white" key={route.id}>
                            <Link href={route.href}>{route.title}</Link>
                          </li>
                        ))}
                    </ul>
                    <Button asChild className="h-12 rounded-lg px-5 text-base font-bold text-white">
                        <Link href="/contact">Contact</Link>
                    </Button>
                </div>
                <Button className="block md:hidden cursor-pointer" onClick={() => {
                      setOpen(true);
                  }}
                  variant="ghost"
                  >
                    <ListIcon />
                </Button>
            </div>
        </nav>
        {/* Mobile Dropdown Menu */}
      {open && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden">
          <div className="absolute top-0 right-0 w-64 h-full bg-white dark:bg-[#101622] shadow-xl p-6 flex flex-col gap-8 animate-slide-left">
            
            {/* Close button */}
            <div className="flex justify-end">
              <CloseIcon
                className="cursor-pointer dark:text-white"
                onClick={() => setOpen(false)}
              />
            </div>

            {/* Mobile Links */}
            <ul className="flex flex-col gap-6 text-lg items-center z-50">
              {Routes.map((route) => (
                <li className="dark:text-white" key={route.id} >
                  <Link href={route.href} onClick={() => setOpen(false)} >
                      {route.title}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Button */}
            <Button asChild className="h-12 rounded-lg px-5 text-base font-bold text-white">
              <Link href="/contact" onClick={() => setOpen(false)}>
                Contact
              </Link>
            </Button>
          </div>
        </div>
      )}
        </>
    )
}

export default Navbar
