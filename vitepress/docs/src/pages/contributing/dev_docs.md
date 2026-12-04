---
title: Contributing
description: Developer documentation for setting up, running, and contributing to the Arduino Discord Wiki.
---

# Development Documentation for the Arduino Discord Wiki Site { .text-[#e67e22] }

[← Back to Home](../index.md)

This is the documentation for the Arduino Discord Wiki site. It is built using [VitePress](https://vitepress.dev/).

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/en/) (v18 LTS or higher)
- [Git](https://git-scm.com/) (v2.30.1 or higher)
- [VS Code](https://code.visualstudio.com/) (optional, recommended editor)

### Installation

1. Clone the repo

   ```sh
   git clone https://github.com/arduinodiscord/wiki.git
   ```

2. Navigate to the `vitepress` folder

    ```sh
    cd vitepress
    ```

3. Install dependencies

    ```sh
    npm install
    ```

4. Start the dev server (or run `npm run build` to verify a production build)

    ```sh
    npm run dev
    ```

5. Open the site in your browser

## Contributing

### Project Structure

::: tip Keep it Simple
If you wish to just add or edit a page, you can skip to [this](/contributing/pages) section.
:::

1. Familiarize yourself with the [VitePress documentation](https://vitepress.dev/).
2. Then, move on to our project-specific documentation below.

#### Standards

- All documentation should be written in Markdown or Vue components.
- All file names use `snake_case` with only lowercase letters.
- Do not make naming changes to the `vitepress` folder.
- Do not make major changes to the `vitepress` folder structure without prior consultation of team members.
- For Vue components, follow the [Vue 3 docs](https://vuejs.org/guide/introduction.html).

### Project-Specific Documentation

::: tip Coming Soon
This section is currently under construction.
:::

---

[← Back to Home](../index.md) 
