import { PropsWithChildren } from "react";

const Container = (props: PropsWithChildren) => {
  return <section className="container m-10">{props.children}</section>;
};

export default Container;
