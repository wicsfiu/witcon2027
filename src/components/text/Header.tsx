import type { ReactNode } from "react";
import { twMerge } from "tailwind-merge";

interface HeaderProps {
  children?: ReactNode;
  className?: string;
}

export default function Header({ children, className = "" }: HeaderProps) {
  return (
<h1 className={twMerge("text-3xl md:text-5xl lg:text-6xl font-the-seasons text-burgundy text-center pb-6", className)}>{children}</h1>
  );
}