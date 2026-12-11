import { JSX, Show } from "@solidjs/web";

export function MjmlComment(props: { comment?: string }): JSX.Element {
  return (
    <Show when={props.comment && props.comment.toString().trim().length}>
      <mj-raw innerHTML={`<!--${props.comment ?? ""}-->`} />
    </Show>
  );
}
