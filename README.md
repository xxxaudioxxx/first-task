# First Task

This is a small frontend project built with Vite and Vanilla JavaScript.

The purpose of this project is to demonstrate how authored CSS (SCSS) is transformed into generated CSS during the build process.

## Setup and Run

Install dependencies:

npm install

Start the development server:

npm run dev

Create a production build:

npm run build

## CSS Transformation

In this project styles are written using SCSS.

During the build process Vite compiles SCSS into standard CSS that the browser can understand. SCSS features such as variables and nested selectors are transformed into regular CSS rules.

Because of this transformation, the generated CSS does not correspond one-to-one with the original SCSS source.

## Generated CSS and Source Maps

After running the build command, the generated CSS and source maps can be found in:

dist/assets/

Example files:

index-xxxxx.css  
index-xxxxx.css.map