//https://vitepress.vuejs.org/config/theme-configs
//https://vitepress.vuejs.org/guide/theme-nav#navigation-links

//import MyLayout from '../../vue/MyLayout.vue'

const theme = {
  logo: {
    light: "/logo/arduino_logo.gif",
    dark: "/logo/arduino_logo.gif",
    alt: "Arduino Logo",
  },
  siteTitle: "Arduino Discord Wiki ",
  /* Note the footer will not show when sidebar is active */
  footer: {
    message: "Released under the MIT License.",
    copyright: "Copyright © 2022-present Arduino Discord Community",
  },
  nav: [
    {
      text: "About",
      items: [
        { text: "About Us", link: "/about" },
        //{ text: 'Development Road Map', link: '/dev_roadmap' },
      ],
    },
    { text: "FAQ", link: "/getting_started/faq" },
    { text: "Contact", link: "/contact" },
  ],
  sidebar: [
    {
      text: "Getting Started",
      collapsible: true,
      items: [
        { text: "Introduction", link: "/getting_started/basics_of_programming" },
        { text: "Buyers Guide", link: "/getting_started/arduino_buyers_guide" },
        { text: "FAQ", link: "/getting_started/faq" },
        { text: "Lab Supplies", link: "/getting_started/lab_supplies" },
      ],
    },
    {
      text: "Code Guides",
      collapsible: true,
      items: [
        { text: "Combining Sketches", link: "/code_guides/combining_sketches" },
        { text: "Millis vs Delay", link: "/code_guides/millis_vs_delay" },
      ],
    },
    {
      text: "Hardware Guides",
      collapsible: true,
      items: [
        { text: "Breadboards", link: "/hardware_guides/breadboard" },
        { text: "Buttons", link: "/hardware_guides/buttons" },
        { text: "Resistors", link: "/hardware_guides/led_resistors" },
        { text: "Multimeter", link: "/hardware_guides/multimeter" },
        { text: "Nine Volts", link: "/hardware_guides/nine_volts" },
        { text: "Maker Boards", link: "/hardware_guides/maker_boards" },
        { text: "Logic Level", link: "/hardware_guides/logic_level" },
        { text: "Voltage Dividers", link: "/hardware_guides/voltage_dividers" },
      ],
    },
    {
      text: "Contributing",
      collapsible: false,
      items: [
        { text: "Contributing", link: "/contributing/dev_docs" },
        { text: "Pages", link: "/contributing/pages" },
      ],
    },
  ],
  socialLinks: [
    { icon: "github", link: "https://github.com/arduinodiscord/wiki" },
    { icon: "discord", link: "https://discord.gg/syzpPeUjM2" },
  ],
};

const ThemeSettings = {};

export { theme, ThemeSettings }; 
