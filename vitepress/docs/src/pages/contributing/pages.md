---
title: Pages
description: How to add, format, and edit Markdown pages on the Arduino Discord Wiki.
---

# Pages { .text-[#e67e22] }

[← Back to Home](../index.md)

This section will cover how to add or edit pages on the wiki.

Please use the `GitHub Markdown` flavor for your Markdown files.

Please look at other pages to see how they are formatted, and for examples of how to use Markdown.

## Adding a Page

To add a page, you will need to create a new Markdown file in the `vitepress/docs/src/pages` folder using lowercase `snake_case` naming. The file name will be the URL of the page. For example, if you create a file called `my_page.md`, the URL will be `https://wiki.arduinodiscord.cc/my_page`.

### Sub-directories

You can also create lowercase `snake_case` sub-directories in the `vitepress/docs/src/pages` folder. For example, if you create a file called `my_page.md` in a folder called `my_folder`, the URL will be `https://wiki.arduinodiscord.cc/my_folder/my_page`.

This is useful for organizing pages into categories.

### Page Template & Checklist

Every standard documentation page should follow this structure:

```md
---
title: My Page
description: One-sentence summary of what this page covers.
---

# My Page { .text-[#e67e22] }

[← Back to Home](../index.md)

Page content goes here...

---

[← Back to Home](../index.md)
```

- Use lowercase `snake_case` for file and directory names.
- Include `title` and `description` in YAML frontmatter. Do **not** set `layout: page` on standard documentation pages (that disables the VitePress sidebar and doc styling).
- Include `[← Back to Home](../index.md)` (or `./index.md` for root-level pages) directly below the H1 heading and at the bottom of the page.

### Adding a Page to the Sidebar

To add a page to the sidebar, you will need to add the page to the `vitepress/docs/src/custom/theme/index.ts` file.

To do this, you will need to add the page to the `sidebar` object.

For example, if you want to add a page called `my_page.md` to the sidebar, you will need to add the following to the `sidebar` object:

```js
{
    text: "Getting Started", // The category that will appear in the sidebar
    collapsible: true, // Whether or not the category can be collapsed
    items: [ // The pages in the category
        { text: "Introduction", link: "/getting_started/basics_of_programming" },
        { text: "Buyers Guide", link: "/getting_started/arduino_buyers_guide" },
        { text: "My Page", link: "/my_folder/my_page" }, // Add this line — subdirectory then filename
    ],
},
```

::: info Note
The `link` property does not require a file extension. Please do not add it.
:::

### Title Style { .text-[#e67e22] }

The title style is the style of the title that appears at the top of the page.

We like to keep this cohesive, so please use the following style:

```md
# My Page { .text-[#e67e22] }
```

This will give the title a nice orange color.

The `{}` are required, and the `.text-[#e67e22]` is the color using `Tailwind CSS` classes. You can change this to any color you like, but please keep it consistent with the rest of the site.

::: tip Tip
This entire site supports `Tailwind CSS` classes. You can find the documentation [here](https://tailwindcss.com/docs).

All classes you wish to add must be prefaced with a `.` when inside of the `{}`.

When using classes on `HTML` elements, you can use the `class` attribute. For example:

```html
<h1 class="text-[#e67e22]">My Page</h1>
```

:::

## Editing a Page

To edit a page, you will need to edit the Markdown file in the `vitepress/docs/src/pages` folder.

---

[← Back to Home](../index.md) 
