# EZTechMovie — StreamList (Week 3: LocalStorage & TMDB API)

## Features Implemented
1. **Persistent `localStorage` State**: All StreamList user events (adding, editing, deleting, toggling completion, filtering, and clearing completed items) are saved automatically to `localStorage` so no data is lost on page refresh.
2. **TMDB API Integration (`/movies` route)**: Connects to The Movie Database (TMDB) API to search movies and display popular titles with posters, ratings, release years, and overviews. Users can add any TMDB movie directly to their StreamList, and the last search query/results are also persisted in `localStorage`.
3. **React Router Navigation**: Seamless navigation across StreamList (`/`), Movies (`/movies`), Cart (`/cart`), and About (`/about`).

## Setup Instructions
1. Extract the folder and open it in **Visual Studio Code**.
2. Open the terminal and install dependencies:
   ```bash
   npm install
   ```
3. Add your free TMDB API key (v3 auth) from https://www.themoviedb.org/settings/api:
   - Copy `.env.example` to `.env` and replace `your_tmdb_api_key_here` with your key, **OR** paste your key directly into the API Key bar on the **Movies** page.
4. Start the development server:
   ```bash
   npm start
   ```

## Uploading to GitHub
This project includes a `.gitignore` file that automatically excludes `node_modules/` and `.env`. If uploading manually via GitHub's web interface, make sure to delete the `node_modules` folder before uploading.
