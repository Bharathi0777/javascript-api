# Task 05 - JavaScript API Integration & State Management

A product store application built with vanilla JavaScript using the FakeStore API.

## Live Demo

https://bharathi0777.github.io/task-05-javascript-api/

## Features

- Fetches real product data from FakeStore API
- Async/await with try/catch error handling
- ES Modules with separate `api.js` and `app.js` files
- Search products by title
- Filter products by category
- Sort by price and rating
- Add to cart with localStorage persistence
- Skeleton loading animation
- Error message UI for failed requests
- Responsive product grid layout

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- FakeStore API

## API Used

- `GET https://fakestoreapi.com/products`
- `GET https://fakestoreapi.com/products/categories`

## Project Structure

```text
task-05-javascript-api/
├── index.html
├── style.css
├── api.js
├── app.js
└── README.md
