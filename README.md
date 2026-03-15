# Greeting Web Application

A small **modern greeting web app** built with vanilla HTML, CSS, and JavaScript.  
When you enter your name and click **Greet**, the app:

- Shows a dynamic message like `Hello Alex!` below the button.
- Randomly plays **one of three full-screen background animations** (confetti, burst, or party popper spray).
- Ensures animations **never overlap**—a new one only starts after the previous finishes.

## Getting Started

You can open the app directly from the file system, or run it with a lightweight dev server.

### Option 1 – Open directly

1. Navigate to the project folder: `greeting`.
2. Double-click `index.html` to open it in your browser.

### Option 2 – Run with a simple local server

1. Make sure you have **Node.js** installed.
2. In this folder, run:

   ```bash
   npm install serve --save-dev
   npm run start
   ```

3. Open the URL printed in the terminal (usually `http://localhost:3000` or similar).

## Usage

1. Type your name into the input (placeholder: `Type your name here`).
2. Click **Greet** (or press Enter).
3. The greeting text appears under the button and **one random animation** plays in the background.
4. Wait for the animation to finish; then you can click again for another random effect.

