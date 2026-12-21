# Restaurant Orders Dashboard

A single-screen orders dashboard for a restaurant, built with React, TypeScript and Tailwind CSS.

**Live demo:** https://restaurant-dashboard-roan-nine.vercel.app

<!-- Add a screenshot here once you have one: ![Dashboard screenshot](./screenshot.png) -->

## About

The dashboard shows a restaurant's orders at a glance: how many orders came in today, how many are still in progress, and today's revenue. Below the summary there is a recent-orders table with the customer, time, status and total for each order.

I built this project to practise two things I wanted on my CV: **Tailwind CSS** (all the styling is utility classes, there is no separate stylesheet for components) and **TypeScript** (the order data has a typed shape, and the status is a union of the four possible values instead of a plain string).

## What it does

- **Sidebar navigation** with an active state, built as real buttons so it works with the keyboard.
- **Summary cards** whose numbers are all calculated from the order data, not typed by hand: total orders, in progress (preparing + served), and revenue.
- **Order status** shown with both a colour and the word, so it does not rely on colour alone.

## Built with

- React
- TypeScript
- Tailwind CSS
- Vite

## Status

This is a work in progress. Still to come:

- The header (title, search, date filter)
- The recent orders table
- The mobile layout with a collapsible sidebar

## Running it locally

```
npm install
npm run dev
```
