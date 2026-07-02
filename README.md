# React Responsive Admin Dashboard

A clean and responsive admin dashboard built with React, Vite, Tailwind CSS, and Chart.js. The project includes a dashboard overview, users and products pages, analytics charts, settings, profile view, dark mode, and mobile-friendly layouts.

This was built as a frontend dashboard project, so the data is currently stored locally inside the project files instead of coming from a backend API.

## Screenshots

Add your project screenshots inside a `screenshots` folder and link them here.

```text
screenshots/
  dashboard.png
  users-mobile.png
  settings-dark.png
```



![Admin Dashboard](image.png)
![Mobile view](image-2.png)
![Entire page in mobile view](image-1.png)
![Settings-dark](image-3.png)

## Features

- Responsive dashboard layout with sidebar and navbar
- Dark mode support with saved theme preference
- Animated statistic cards
- Charts for revenue, orders, users, and analytics
- Users, products, and orders tables
- Mobile-friendly users and products views
- Search filtering on users and products
- Settings page with profile preferences
- Profile page connected from the navbar user button
- React Router based page navigation

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router DOM
- React Icons
- Chart.js
- React Chart.js 2
- React CountUp

## Getting Started

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Structure

```text
src/
  components/
    cards/       Reusable dashboard cards
    charts/      Chart components
    common/      Navbar, sidebar, search, and activity components
    tables/      Orders, users, and products tables
  context/       Sidebar and theme context
  data/          Local demo data
  layouts/       Dashboard layout
  pages/         Main app pages
  routes/        App route configuration
```

## Pages

- Dashboard
- Users
- Products
- Analytics
- Settings
- Profile

## Notes

The app uses local demo data, which makes it easy to understand and customize. To connect it with a real backend later, the files inside `src/data` can be replaced with API calls or state management logic.
