
# React Data Fetching

## Project Overview

This project demonstrates data fetching in React using a public API.

It fetches a list of posts from JSONPlaceholder and displays them on the page.

## Features

- Fetches posts from a public API.
- Displays a loading state while fetching data.
- Displays an error message if the request fails.
- Handles empty API responses.
- Uses AbortController to cancel unfinished requests during cleanup.
- Includes retry and refresh buttons.
- Displays fetched posts using a reusable component.
- Responsive layout for different screen sizes.

## Technologies Used

- React
- JavaScript
- CSS
- Vite
- JSONPlaceholder API

## API Used

https://jsonplaceholder.typicode.com/posts?_limit=12

## How to Run

The project is built using React and Vite.

It is automatically built and deployed to GitHub Pages using GitHub Actions whenever changes are pushed to the main branch.

## Key Learning

This project helped me understand how to fetch data from an API, manage different network states, handle errors, clean up unfinished requests, and implement retry functionality in React.
