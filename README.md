# Vinod Travels — Car & Bulk Wedding Fleet Booking Website

A modern, minimalist car booking web app built for **Vinod Travels**, specializing in **Maruti Suzuki Ertiga** and multi-car fleet bookings (up to **30 cars** in a single booking) for weddings, baraat, parties, airport transfers, local rentals, and outstation trips.

## Key Features

- **Ertiga-First Multi-Car Fleet Builder**: Mix Maruti Suzuki Ertiga with Ertiga Tour M (CNG), Toyota Innova Crysta, Maruti Suzuki Dzire, Mahindra Scorpio-N, and Force Tempo Traveller (17-S) — up to **30 cars** per booking.
- **Automatic Bulk Discounts**:
  - `5–9 cars`: **5% off**
  - `10–19 cars`: **10% off**
  - `20–30 cars`: **15% off**
- **Wedding & Party Packages**: One-click pre-built convoys (*Grand Shadi Convoy – 30 Cars*, *Ertiga Baraat Pack – 12 Cars*, *Party & Reception Set – 6 Cars*).
- **Self-Booking Checkout**: Pick trip type, pickup/drop venue, dates, time, per-car wedding decoration (*Standard Clean*, *Minimal Ribbon*, *VIP Floral Decor*), and payment mode with live fare calculation.
- **User Login & My Bookings**: Client-side authentication with demo account (`vikram@example.com` / `password123`), booking history, status filters, printable invoice view, one-click rebook, and cancellation.

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS
- Lucide React Icons

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

> **Note:** Accounts and bookings currently persist in browser `localStorage` for easy demo and local testing.
