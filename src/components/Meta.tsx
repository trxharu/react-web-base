import { useLayoutEffect } from "react";
import { head } from "../main";

export function Meta({ children }: React.PropsWithChildren) {
  useLayoutEffect(() => {
    head.render(children);
  });
  return null;
}