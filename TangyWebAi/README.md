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

## Seed Firebase data

The repository includes an idempotent seed script with 3 categories (`Entree`, `Appetizer`, and `Desert`) and 12 products. It uses the Firebase Admin SDK so it does not depend on browser security rules.

1. In Firebase Console, open **Project settings > Service accounts**.
2. Click **Generate new private key**, confirm, and download the JSON file.
3. Place that file in the project directory as `firebase-service-account.json`. Do not commit or share it.
4. Set `GOOGLE_APPLICATION_CREDENTIALS=./firebase-service-account.json` in `.env.local`.
5. Set `FIREBASE_PROJECT_ID` to the Firebase project ID (the same value as `VITE_FIREBASE_PROJECT_ID`).
6. Create the Firestore database if you have not already done so.
7. Run:

```sh
npm run seed
```

The script uses fixed document IDs and merge writes, so rerunning it updates the seed records instead of creating duplicates. It creates the collections automatically. The Admin SDK credential bypasses Firestore client rules; keep the private key only on your local machine or in a protected server environment.

## Firestore indexes

No manual composite index is currently required. The app uses single-field `orderBy('displayOrder')` queries and a simple equality query for products referencing a category; Firestore automatically maintains the needed basic indexes. If a future compound query needs an index, Firestore will return an error with a direct **Create index** link. Create the index from that link, then record it in `firestore.indexes.json` and deploy it through your Firebase workflow.

The included `firestore.rules` deny writes until Firebase Authentication and an `admin` custom claim are configured. The admin UI is ready for that future guard; do not deploy it as a publicly writable production application.

## Commands

```sh
npm run dev
npm run type-check
npm run test
npm run seed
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
