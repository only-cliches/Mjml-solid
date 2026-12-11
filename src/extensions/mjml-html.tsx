import { JSX } from "@solidjs/web";

interface IMjmlHtml {
  html: string;
}

export function MjmlHtml(props: IMjmlHtml): JSX.Element {
  const { html } = props;
  return <mj-raw innerHTML={html} />;
}
