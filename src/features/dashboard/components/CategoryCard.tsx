import { formatToIdr } from "@/app/helpers/currency_formatter";
import { ICategoryCardPropsType } from "../interface";

const CategoryCard = (props: ICategoryCardPropsType) => {
  return (
    <div className="flex flex-col justify-between gap-14 bg-dark text-white p-4 rounded-2xl shadow-xs border border-gray-600">
      <div className="flex flex-row items-center justify-between ">
        <h4 className="text-xl font-medium">{props.title}</h4>
        {props.children}
      </div>
      <p className="md:text-3xl font-semibold">
        Rp. {formatToIdr(props.balance)}
      </p>
    </div>
  );
};

export default CategoryCard;
