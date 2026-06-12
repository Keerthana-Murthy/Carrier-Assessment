declare module "react-digital-clock" {
  import { ComponentType } from "react";

  interface ClockProps {
    locale?: string;
    hour12?: boolean;
    format?: "hh" | "hh-mm" | "hh-mm-ss";
  }

  const Clock: ComponentType<ClockProps>;
  export default Clock;
}
