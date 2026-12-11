# mjml-solid &middot; [![GitHub license](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/only-cliches/Mjml-solid/blob/master/LICENSE) <a href="https://www.npmjs.com/package/mjml-solid"><img src="https://img.shields.io/npm/v/mjml-solid" alt="npm version"></a> [![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](https://github.com/only-cliches/Mjml-solid/)

<img src="https://cdn.worldvectorlogo.com/logos/mjml-by-mailjet.svg" height="64"/>

There is an awesome library [mjml](https://mjml.io/) with github repo here [https://github.com/mjmlio/mjml](https://github.com/mjmlio/mjml).

`MJML` is a markup language created by [Mailjet](https://www.mailjet.com/).
So in order to create emails on the fly we created a library with `Solid` components.

> This library uses Solid's server renderer and is intended to run in Node.js.
> Browser use is unsupported. The package is ESM-only. Use `import` or dynamic `import()` to load it in Node.js.
>
> **`mjml-solid` 2.0+ is compatible with Solid 2** and requires Node.js 22.12 or newer.

Development and test runs require Node.js 22.12 or newer for Vitest 5.

## Migrating from 1.4.0

Install `solid-js@^2.0.5` and `@solidjs/web@^2.0.5`. Set TypeScript’s `jsxImportSource` to `"@solidjs/web"` and import JSX types from `@solidjs/web`.

Keep awaiting `render()` and `renderToMjml()` as in 1.4.0.

```tsx
const { html, errors } = await render(email, options);
const mjmlSource = await renderToMjml(email);
```

## Getting Started

```bash
npm install mjml-solid mjml solid-js @solidjs/web
```

1. Wire up your render function

```tsx
import mjml2html from "mjml";
import type { MJMLParseResults, MJMLParsingOptions } from "mjml-core";
import { renderToMjml } from "mjml-solid";
import type { JSX } from "@solidjs/web";

export const renderSolidEmail = async (email: JSX.Element, options?: MJMLParsingOptions): Promise<MJMLParseResults> => {
    const mjmlSrc = await renderToMjml(email);
    return mjml2html(mjmlSrc, options);
}

```

2. And afterwards write a code like a pro:

```tsx
import {
  Mjml,
  MjmlHead,
  MjmlTitle,
  MjmlPreview,
  MjmlBody,
  MjmlSection,
  MjmlColumn,
  MjmlButton,
  MjmlImage,
} from "mjml-solid";

import { renderSolidEmail } from "./renderSolidEmail";


const { html, errors } = await renderSolidEmail(
    <Mjml>
        <MjmlHead>
            <MjmlTitle>Last Minute Offer</MjmlTitle>
            <MjmlPreview>Last Minute Offer...</MjmlPreview>
        </MjmlHead>
        <MjmlBody width={500}>
            <MjmlSection fullWidth backgroundColor="#efefef">
                <MjmlColumn>
                    <MjmlImage src="https://static.wixstatic.com/media/5cb24728abef45dabebe7edc1d97ddd2.jpg" />
                </MjmlColumn>
            </MjmlSection>
            <MjmlSection>
                <MjmlColumn>
                    <MjmlButton
                        padding="20px"
                        backgroundColor="#346DB7"
                        href="https://www.wix.com/"
                    >
                        I like it!
                    </MjmlButton>
                </MjmlColumn>
            </MjmlSection>
        </MjmlBody>
    </Mjml>,
    { validationLevel: "soft" }
);
```

And as the result you will get a nice looking email HTML (works in mobile too!)

![preview](https://user-images.githubusercontent.com/10008149/41058394-59b8ce9e-69d2-11e8-9eb9-c294f35bae9f.png)

## Options

mjml-solid sets the following MJML options when rendering to HTML:

```js
{
  keepComments: false,
  beautify: false,
  validationLevel: 'strict'
}
```

If you want to override these, you can pass an object to `render` as a second argument. MJML 5 defaults `minify` to `false`; pass `{ minify: true }` to use its built-in htmlnano/cssnano minifier. See the [MJML docs](https://documentation.mjml.io/#inside-node-js) for the full list of options you can set.

MJML 5 ignores `mj-include` by default. To enable includes, explicitly pass `ignoreIncludes: false` and scope `filePath`/`includePath` to the directories that contain trusted templates.

## Extensions

```js
import {
  MjmlHtml,
  MjmlComment,
  MjmlConditionalComment
} from "mjml-solid";

<MjmlComment comment="Built with ... at ..." />
// <!--Built with ... at ...-->

<MjmlConditionalComment comment="MSO conditionals" />
// <!--[if gte mso 9]>MSO conditionals<![endif]-->

<MjmlConditionalComment comment="MSO conditionals" condition="if IE" />
// <!--[if IE]>MSO conditionals<![endif]-->

<MjmlHtml html="<span>Hello World!</span>" />
// <span>Hello World!</span>
```

## Utils

We do have also some utils for post processing the output HTML.
Because not all mail clients do support named HTML entities, like `&apos;`.
So we need to replace them to hex.

```js
import { namedEntityToHexCode } from "mjml-solid";

const html = "<div>&apos;</div>";
namedEntityToHexCode(html);
// <div>&#39;</div>
```

## Limitations

Currently `mjml` and `mjml-solid` libraries are meant to be run inside of node.
