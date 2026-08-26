# TangyWebAi

Casa Limone is a responsive restaurant menu and menu-management workspace built with Vue, Vite, Tailwind CSS, and Firebase Firestore.

## Features

- Firestore-backed products and categories
- Case-insensitive menu search across names and descriptions
- Dynamic category filtering with an All option
- Available-product menu and accessible product details dialog
- Open admin workspace for product and category CRUD
- Environment-based Firebase configuration
- Responsive restaurant-focused styling

## Setup

```sh
npm install
copy .env.example .env.local
```

Fill in the Firebase values in `.env.local`. The app expects `products` and `categories` Firestore collections. Product documents should include `name`, `description`, `price`, `categoryId`, `imageUrl`, `isAvailable`, `dietaryTags`, `allergens`, `displayOrder`, `createdAt`, and `updatedAt`. Category documents should include `name`, `description`, `displayOrder`, `isActive`, `createdAt`, and `updatedAt`.

Product images currently use validated external URLs. Firebase Storage uploads are intentionally not enabled yet.

The included `firestore.rules` deny writes until Firebase Authentication and an `admin` custom claim are configured. The admin UI is ready for that future guard; do not deploy it as a publicly writable production application.

## Commands

```sh
npm run dev
npm run type-check
npm run test
npm run build
```

## Recommended IDE Setup

[VS Code](https://code.visualstudio.com/) + [Vue (Official)](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Recommended Browser Setup

- Chromium-based browsers (Chrome, Edge, Brave, etc.):
  - [Vue.js devtools](https://chromewebstore.google.com/detail/vuejs-devtools/nhdogjmejiglipccpnnnanhbledajbpd)
  - [Turn on Custom Object Formatter in Chrome DevTools](http://bit.ly/object-formatters)
- Firefox:
  - [Vue.js devtools](https://addons.mozilla.org/en-US/firefox/addon/vue-js-devtools/)
  - [Turn on Custom Object Formatter in Firefox DevTools](https://fxdx.dev/firefox-devtools-custom-object-formatters/)

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Type-Check, Compile and Minify for Production

```sh
npm run build
```
