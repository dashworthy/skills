# Workshop

Work orders for a bike repair shop. The front desk books a bike in, mechanics work through the queue, and the desk marks the order done when the customer collects the bike.

## Features

- Work order list, newest first, filterable by status
- Book a bike in: customer, bike, problem and quoted price
- Mark an order done
- Export the work order list to CSV for the accountant

## Setup

```sh
composer install
npm install
cp .env.example .env
php artisan key:generate
php artisan migrate
npm run dev
php artisan serve
```

## Tests

```sh
composer test
```
