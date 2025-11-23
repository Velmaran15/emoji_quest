# Gif Quest 🎞️  
A fast and responsive GIF search application built with **React + TypeScript + Vite**.  
Users can search any keyword and instantly browse through GIFs fetched from an external API.

---

## 🚀 Live Demo  
 [Demo](https://vel-emojiquest.netlify.app/)


---

## ✨ Features  
- 🔍 **Instant GIF Search**  
  Search for any emotion, reaction, or keyword.

- ⚡ **Super Fast UI**  
  Powered by Vite + React + TypeScript for a smooth experience.

- 📱 **Fully Responsive Design**  
  Works perfectly on desktop and mobile.

- 🎨 **Clean Grid Layout**  
  GIFs are displayed in a neat, modern grid.

---

## 🛠️ Tech Stack  
- **Frontend:** React + TypeScript  
- **Build Tool:** Vite  
- **API:** Giphy / Tenor (replace with what you used)  
- **Styling:** CSS / Tailwind / Styled-Components (mention what your app uses)

---

## 📥 Installation & Setup

Clone the repository:

bash
git clone https://github.com/your-username/gif-quest.git
cd gif-quest


----

# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      ...tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      ...tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      ...tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default tseslint.config([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
