function kebabCase(input: string): string {
  return input
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .replace(/_/g, "-")
    .toLowerCase();
}

export function convertPropsToMjmlAttributes<P>(props: {
  [K in keyof P]: unknown;
}) {
  const mjmlProps = Object.entries(props).reduce((mjmlProps, [prop, value]) => {
    const mjmlProp =
      ["innerHTML", "textContent"].indexOf(prop) !== -1
        ? prop
        : kebabCase(prop);
    const mjmlValue =
      ["innerHTML", "textContent"].indexOf(prop) !== -1
        ? value
        : convertPropValueToMjml(mjmlProp, value);

    if (mjmlValue === undefined || prop === "class" || prop === "className") {
      return mjmlProps;
    }
    if (prop === "mjmlClass") {
      mjmlProps["mj-class"] = mjmlValue as any;
    } else {
      mjmlProps[mjmlProp] = mjmlValue as any;
    }
    return mjmlProps;
  }, {} as Record<string, string | object>);

  // className is a special prop used extensively in react in place of the html class attribute.
  // mjml uses a different name (css-class) for the same thing.
  const className = (props as any).class ?? (props as any).className;
  if (typeof className === "string") {
    mjmlProps["css-class"] =
      typeof mjmlProps["css-class"] === "string"
        ? joinClassNames(mjmlProps["css-class"], className)
        : className;
  }

  return mjmlProps;
}

const booleanToString = ["inline", "full-width"];
const numberToPixel = [
  "width",
  "height",
  "border-radius",
  "border-width",
  "background-size",
  "padding",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "font-size",
  "letter-spacing",
  "line-height",
  "icon-padding",
  "inner-padding",
  "inner-padding-top",
  "inner-padding-right",
  "inner-padding-bottom",
  "inner-padding-left",
  "inner-border-radius",
  "icon-width",
  "icon-height",
  "icon-size",
  "max-height",
  "background-width",
  "background-height",
  "tb-border-radius",
  "tb-width",
  "ico-font-size",
  "ico-padding",
  "ico-padding-left",
  "ico-padding-top",
  "ico-padding-right",
  "ico-padding-bottom",
  "ico-line-height",
  "text-padding",
  "gutter",
  "gap",
];

function convertPropValueToMjml(
  name: string,
  value: unknown
): string | object | undefined {
  // This assumes that all numbers will be pixels which might not always be the case
  if (typeof value === "number" && numberToPixel.includes(name)) {
    return `${value}px`;
  }
  if (typeof value === "boolean" && booleanToString.includes(name)) {
    return value ? name : undefined;
  }
  if (typeof value === "boolean" && name === "fluid-on-mobile") {
    return String(value);
  }
  if (typeof value === "object" && value !== null) {
    return value;
  }
  if (typeof value === "string") {
    return value;
  }
  return;
}

function joinClassNames(...classNames: string[]) {
  return classNames.join(" ").trim();
}
