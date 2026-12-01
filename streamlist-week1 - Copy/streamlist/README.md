# EZTechMovie — StreamList (Week 1)

A React web application built for EZTechMovie's IT Department allowing users to manage a personal streaming list.

## Features Implemented (Week 1)
- **React Router Navigation (`Navbar`)**: Seamless client-side routing between **StreamList**, **Movies**, **Cart**, and **About** pages with active link styling and Google Material Symbols icons.
- **StreamList Page (`/`)**: Accepts user movie/show input and logs each submission to the browser console.
- **Placeholder Pages**: Empty scaffold pages for **Movies** (Week 4), **Cart** (Week 4), and **About** (Week 5).
- **Custom CSS Styling**: Dark-mode responsive layout with custom icons from Google Fonts.

## How to Run Locally

1. Unzip the project folder and open the `streamlist` folder in **Visual Studio Code**.
2. Open the integrated terminal (`Ctrl + \`` or `Cmd + \``) and install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm start
   ```
4. Open [http://localhost:3000](http://localhost:3000) in your browser and open **DevTools -> Console** (`F12`) to view logged StreamList inputs.

## Pushing to GitHub

1. Create a new public repository named `streamlist` on GitHub.
2. Run the following commands inside the `streamlist` directory:
   ```bash
   git init
   git add .
   git commit -m "Week 1 Assignment 1: Initial StreamList React app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/streamlist.git
   git push -u origin main
   ```
