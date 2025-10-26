"use client";

import {
  LuCircleArrowOutDownRight,
  LuCircleArrowOutUpRight,
  LuLayoutDashboard,
} from "react-icons/lu";
import NavItem from "./NavItem";
import { BiMoneyWithdraw } from "react-icons/bi";
import { TbTargetArrow } from "react-icons/tb";

const Navbar = () => {
  return (
    <nav className="flex flex-col gap-8">
      <NavItem url="/" text="Dashboard" icon={LuLayoutDashboard}></NavItem>

      <NavItem
        url="/transaction"
        text="Transaction"
        icon={BiMoneyWithdraw}
        hasChildren
      >
        <NavItem
          url="/transaction/income"
          text="Income"
          icon={LuCircleArrowOutUpRight}
        ></NavItem>

        <NavItem
          url="/transaction/expense"
          text="Expense"
          icon={LuCircleArrowOutDownRight}
        ></NavItem>
      </NavItem>

      <NavItem url="/goals" text="Goals" icon={TbTargetArrow}></NavItem>
    </nav>
  );
};

export default Navbar;
