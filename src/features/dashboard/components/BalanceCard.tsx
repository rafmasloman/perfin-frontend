import { BsSoundwave } from "react-icons/bs";
import { IBalanceCardPropsType } from "../interface";
import { formatToIdr } from "@/app/helpers/currency_formatter";
import { SiVisa } from "react-icons/si";

const BalanceCard = (props: IBalanceCardPropsType) => {
  return (
    <div className="w-full md:w-[300px] rounded-2xl px-5 py-4 gap-10 flex flex-col  bg-linear-65 from-lime-500 to-indigo-500 text-white">
      <div className="flex flex-row justify-between ">
        <SiVisa className=" text-4xl" />
        <BsSoundwave className="text-3xl" />
      </div>

      <div className="flex flex-col gap-3">
        <p className="text-xs">Total Balance : </p>
        <h4 className="text-lg md:text-3xl font-semibold">
          Rp. {formatToIdr(props.balance)}
        </h4>
      </div>
    </div>
  );
};

export default BalanceCard;
