import Container from "@/components/layout/Container";
import Sidebar from "@/components/layout/Sidebar";
import BalanceCard from "@/features/dashboard/components/BalanceCard";
import CategoryCard from "@/features/dashboard/components/CategoryCard";
import {
  BsArrowDownRightSquareFill,
  BsArrowUpRightSquareFill,
} from "react-icons/bs";
import { SiMoneygram } from "react-icons/si";

export default function Home() {
  return (
    <Container>
      <h1 className="text-white text-2xl font-semibold">Dashboard</h1>

      <div className="my-10"></div>

      <div>
        <BalanceCard balance={10000000} />
      </div>

      <div className="my-10"></div>

      <div className="grid grid-cols-3 gap-10">
        <CategoryCard balance={8000000} title="Income">
          <BsArrowUpRightSquareFill className="text-2xl text-green-300" />
        </CategoryCard>

        <CategoryCard balance={100000} title="Expense">
          <BsArrowDownRightSquareFill className="text-2xl text-red-400" />
        </CategoryCard>

        <CategoryCard balance={8000000} title="Savings">
          <SiMoneygram className="text-2xl text-orange-300" />
        </CategoryCard>
      </div>
    </Container>
  );
}
