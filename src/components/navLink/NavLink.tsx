import Link from "next/link";
import React, { FC } from "react";

interface NavLinkProps {
  children: React.ReactNode;
  href: string;
  prefetch?: boolean | "auto" | null;
  borderRadius?: "square" | "rounded";
  fontSize?: "xs" | "s" | "m" | "l" | "xl";
}

const NavLink: FC<NavLinkProps> = ({
  children,
  href,
  prefetch = false,
  borderRadius = "square",
  fontSize = "m",
}) => {
  return <Link href={href}>{children}</Link>;
};

export default NavLink;
