# PixelFind

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-2-764ABC?logo=redux&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38B2AC?logo=tailwindcss&logoColor=white)

## Overview

PixelFind is a React web application for searching photos, videos, and GIFs. It uses Unsplash, Pexels, and Giphy APIs and provides a collection page for saving and removing media locally in the browser.

## Key Features

- Search for photos, videos, or GIFs
- Switch between Photos, Videos, and GIF tabs
- Open search results on their source websites
- Save media items to a collection
- Remove individual items or clear the entire collection
- Persist saved collection items in `localStorage`
- Loading, error, success, duplicate, removal, and clear notifications

## Tech Stack

- React 19
- Vite 8
- Redux Toolkit 2
- React Redux
- React Router DOM
- Tailwind CSS 4
- Axios
- React Toastify
- Unsplash API
- Pexels API
- Giphy API

## Prerequisites

- Node.js
- npm
- API keys for Unsplash, Pexels, and Giphy

## Installation

1. Open a terminal in the project directory.

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   VITE_UNSPLASH_KEY=your_unsplash_access_key
   VITE_PEXELS_KEY=your_pexels_api_key
   VITE_GIPHY_KEY=your_giphy_api_key
   ```

   `.env` is ignored by Git. Restart the Vite development server after changing environment variables.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed by Vite in a browser.

## Usage

1. Enter a search term in the search field.
2. Choose `Photos`, `Videos`, or `GIF`.
3. Use `Save` on a result to add it to the collection.
4. Open **Collection** from the navbar to view saved items.
5. Use `Remove` on an item or `Clear Collection` to update the collection.

## Project Structure

```text
PixelFind/
├── src/
│   ├── api/
│   │   └── mediaAPI.js
│   ├── components/
│   │   ├── CollectionCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── ResultCard.jsx
│   │   ├── ResultGrid.jsx
│   │   ├── SearchBar.jsx
│   │   └── Tabs.jsx
│   ├── pages/
│   │   ├── CollectionPage.jsx
│   │   └── HomePage.jsx
│   ├── redux/
│   │   ├── features/
│   │   │   ├── collectionSlice.js
│   │   │   └── searchSlice.js
│   │   └── store.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```