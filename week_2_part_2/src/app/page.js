import React from "react";
import Image from "next/image";
import Link from "next/link";

const Page = () => {
  return (
    <div className="bg-red-500 min-h-screen">

      {/* Center container */}
      <div className="w-[70%] mx-auto">

        {/* Banner */}
        <div className="w-full h-25 relative">
          <Image
            src="/image.png"
            alt="Banner"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Navbar */}
        <div className="w-full h-10 bg-black">
          <ul className="flex gap-7 h-full items-center pl-4">
            <li className="list-none">
              <Link href="/" className="text-white no-underline">
                Home
              </Link>
            </li>
            <li className="list-none">
              <Link href="/" className="text-white no-underline">
                About Us
              </Link>
            </li>
            <li className="list-none">
              <Link href="/" className="text-white no-underline">
                Products
              </Link>
            </li>
            <li className="list-none">
              <Link href="/" className="text-white no-underline">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Content */}
        <div className="flex w-full">
          <div className="w-3/10 h-120 bg-green-600 text-white p-2">
            Left
          </div>

          <div className="w-7/10 h-120 bg-orange-400 p-2">
            Right
          </div>
        </div>

        {/* Footer */}
        <div className="w-full h-15 bg-blue-700 text-white flex items-center justify-center">
          Footer Section
        </div>

      </div>
    </div>
  );
};

export default Page;
