"use client"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"

import Logo from "./Logo";
import Navigation from "./Navigation";
import Sidebar from "./Sidebar";

export default function Header() {
    const [isMobile, setIsMobile] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [isHome, setIsHome] = useState(true);
    const pathname = usePathname();

    useEffect(() => {
        const checkScreen = () => {
            setIsMobile(window.innerWidth < 748)
        };
        checkScreen();

        const handleScroll = () => {
            if (pathname === '/') {
                setScrolled(window.scrollY > 20);
                setIsHome(true)
            } else {
                setScrolled(false);
                setIsHome(false)
            }

        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, { passive: true });
        window.addEventListener("resize", checkScreen)

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", checkScreen);
        };
    }, [pathname]);


    return (
        <header className="w-full">
            <section className="">
                <Logo />
                {!isMobile && <Navigation />}
                {isMobile && <Sidebar />}
            </section>
        </header>
    )
}
