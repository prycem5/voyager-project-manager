/*Modal.tsx, currently being used within splash and createProject.*/

import React from "react";
import { Roboto_Slab } from "next/font/google";

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  variable: "--font-roboto-slab",
});

interface ModalProps {
  children: React.ReactNode;
  handleClick?: () => void;
}

export default function Modal({ children, handleClick }: ModalProps) {
  return (
    <div
      className={`fixed inset-0 bg-black/50 flex items-center justify-center z-50 ${robotoSlab.className}`}
      onClick={handleClick}
    >
      <div
        className="w-[90vw] md:w-max flex flex-col bg-white rounded-xl p-10 shadow-xl justify-center items-center"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}