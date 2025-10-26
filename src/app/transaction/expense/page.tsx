import Container from "@/components/layout/Container";
import { FaPlus } from "react-icons/fa";

const ExpenseTransactionPage = () => {
  return (
    <Container>
      <h4 className="text-white text-2xl font-semibold">Expense Transaction</h4>

      <div className="my-10"></div>

      <button className="flex items-center justify-between text-dark gap-5 px-5 py-2 border-0 rounded-md  bg-secondary">
        <p className="font-medium">Add Expense</p>
        <FaPlus className="text-sm" />
      </button>
    </Container>
  );
};

export default ExpenseTransactionPage;
