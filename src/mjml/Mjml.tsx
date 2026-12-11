/*
 * This file is generated. Don't edit it directly.
 * Modify `scripts/generate-mjml-react.ts` to make changes to these files
 */
import { JSX } from "@solidjs/web";

import { convertPropsToMjmlAttributes } from "../utils";

export interface IMjmlProps {
  children?: JSX.Element;
  owa?: string;
  lang?: string;
  dir?: "ltr" | "rtl" | "auto";
}

export function Mjml({ children, ...props }: IMjmlProps): JSX.Element {
  const useProps = convertPropsToMjmlAttributes(props);

  return <mjml {...useProps} children={children} />;
}
