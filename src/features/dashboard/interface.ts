import { PropsWithChildren } from "react";

export interface ICategoryCardPropsType extends PropsWithChildren {
  balance: number;
  title: string;
}

export interface IBalanceCardPropsType {
  balance: number;
}
