import { JSX, Show } from "@solidjs/web";

interface IMjmlConditionalComment {
  condition?: string;
  comment?: string;
}

export function MjmlConditionalComment(
  props: IMjmlConditionalComment
): JSX.Element {
  const { comment, condition = "if gte mso 9" } = props;

  return (
    <Show when={comment && comment.toString().trim().length}>
      <mj-raw innerHTML={`<!--[${condition}]>${comment ?? ""}<![endif]-->`} />
    </Show>
  );
}
