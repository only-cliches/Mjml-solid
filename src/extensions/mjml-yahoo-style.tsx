import { JSX, Show } from "@solidjs/web";

import { MjmlRaw } from "..";

export function MjmlYahooStyle(props: any): JSX.Element {
  const { children, ...rest } = props;

  return (
    <Show when={children && children.toString().trim().length}>
      <MjmlRaw {...rest}>
        <style>{`@media screen yahoo {${children}}`}</style>
      </MjmlRaw>
    </Show>
  );
}
