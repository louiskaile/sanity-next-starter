"use client"

import { useEffect, useState } from "react";

import styles from "./styles/module/header.module.scss";
import { Logo } from "./Icons";

import Link from "next/link";

import { settingsQuery } from "@/sanity/lib/queries";
// import { sanityFetch } from "@/sanity/lib/live";


export default function Header() {

  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 100;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    
    // Call once to set initial state
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [scrolled]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.inner}>
          <div className={styles.logo}>
          <Link href="/">
              <Logo />
              {/* {settings?.title || "StudioSmall"} */}
          </Link>
          </div>

          <nav>
            <ul
              role="list"
              className="flex items-center gap-4 md:gap-6 leading-5 text-xs sm:text-base tracking-tight font-mono"
            >
              <li>
                <Link href="/about" className="hover:underline">
                  About
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
