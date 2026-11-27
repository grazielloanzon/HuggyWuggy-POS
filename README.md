# Huggy Wuggy — Point-of-Sale System

A front-end Point-of-Sale (POS) demo for a Zootopia-themed plush toy and merchandise shop.

## Features

- Login screen with administrator and cashier demo roles
- Product menu and shopping cart
- Receipt generation and printing
- Sales history
- Inventory and administrator dashboard
- Cashier time-in/time-out records

## Run locally

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Run `index.html` with the **Live Server** extension, or open `index.html` in a browser.
4. Sign in with one of the demo accounts below.

## Demo login accounts

| Role | Email | Password |
|---|---|---|
| Administrator | `admin@example.com` | `DemoAdmin123!` |
| Cashier | `cashier@example.com` | `DemoCashier123!` |

### Demo cashier PINs

| Cashier | PIN |
|---|---|
| Graziel Loanzon | `1111` |
| Diane Doroin | `2222` |
| Shaynna Cachila | `3333` |
| Antoniette Chico | `4444` |

## Important notes

- This is a **front-end demonstration project**. Login credentials and cashier PINs are checked in browser-side JavaScript and are not secure authentication.
- The project uses browser `localStorage` for demo data. Data is stored in the current browser and is not shared between devices or users.
- Clearing browser data may remove saved products, sales, and time records.
- Do not use real passwords, PINs, customer information, or payment information in this demo.
- Review the shop's displayed contact details, tax information, and feedback QR code before making the repository public.
- Some icons and fonts are loaded from the Boxicons CDN, so an internet connection is needed for those assets.

## Hosting on GitHub Pages

1. Push this repository to GitHub.
2. Open the repository's **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the `main` branch and `/ (root)` folder, then save.
5. Open the published Pages URL. The root `index.html` redirects to `LOGIN.html`.

## Technologies

- HTML
- CSS
- JavaScript
- Browser `localStorage`
- Boxicons
