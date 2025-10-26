"use client";

import Link from "next/link";
import { PropsWithChildren, useState } from "react";
import { IconType } from "react-icons";
import { LuChevronDown, LuChevronRight } from "react-icons/lu";

interface INavItemPropsType extends PropsWithChildren {
  text: string;
  url?: string; // buat opsional, karena item dengan children bisa non-link
  icon: IconType;
  hasChildren?: boolean; // tanda kalau dia punya inner nav
}

const NavItem = (props: INavItemPropsType) => {
  const Icon = props.icon;
  const [isOpen, setIsOpen] = useState(false);

  const handleToggle = (e: React.MouseEvent) => {
    if (props.hasChildren) {
      e.preventDefault(); // biar tidak redirect
      setIsOpen(!isOpen);
    }
  };

  return (
    <div>
      <Link
        href={props.url || "#"}
        onClick={handleToggle}
        className="flex items-center justify-between gap-12 p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      >
        <div className="flex items-center gap-3">
          <Icon className="text-lg" />
          <span>{props.text}</span>
        </div>

        {props.hasChildren &&
          (isOpen ? (
            <LuChevronDown className="text-sm" />
          ) : (
            <LuChevronRight className="text-sm" />
          ))}
      </Link>

      {props.hasChildren && isOpen && (
        <div className="ml-8 mt-2 flex flex-col gap-2 border-l border-gray-300 dark:border-gray-700 pl-3">
          {props.children}
        </div>
      )}
    </div>
  );
};

export default NavItem;
