// /** @type {import('tailwindcss').Config} */
tailwind.config = {
    content: ["./**/*.{html,js}",
    "./../pages/**/*.{html.js}",
    "./../**/*.{html,js}",
    "./*.{html,js}"
  ],
    theme: {
      screens: {
        "xs": '400px',
        sm: '576px',
        md: '768px',
        lg: '992px',
        "xl": '1200px',
        "xxl": '1440px',
        "xxxl": '1600px',
    },
      extend: {
        colors: {
          gsBlue: "#0798ff",
          gsLightBlue: "#49D3F2",
          gsDarkBlue: "#093A6B",
          gsGreen: "#7DBF3B",
          gsYellow: "#F2E30F",
          gsDarkYellow: "#C6D93B",
          themeDark: "#051937",
          themeDarkBlue: "#001A40",
          themeColor1: "#FFA633",
          themeColor2: "#E30A8A",
          themeColor3: "#F4327A",
          themeColor4: "#A3187B",
          themeColor5: "#FFF6EA",
        },
      },
    },
    plugins: [],
  }
  