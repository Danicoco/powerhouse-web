/* eslint-disable @next/next/no-img-element */
import Image from "next/image";
import Link from "next/link";
import React from "react";

const Navbar = () => {
  return (
    <header className="bg-[var(--primary)] text-white">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href={"/"}>
        <img 
        width={50}
        height={50}
        src={"https://uploadthingy.s3.us-west-1.amazonaws.com/7PhhF5n42qvpwp1TQSmfPp/phouse_logo_nobg.png"} alt="PH9" />
        {/* <h1 className="text-xl font-bold">PH9</h1> */}
        </Link>
        
        <nav className="space-x-6 text-sm">
          <Link href="/#about" className="hover:text-[var(--gold)]">
            About Us
          </Link>
          <Link href="/faq" className="hover:text-[var(--gold)]">
            FAQ
          </Link>
          <Link href="#contact" className="hover:text-[var(--gold)]">
            Contact Us
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
