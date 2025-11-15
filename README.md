# Hyderabad Car Rentals Dashboard

A comprehensive, interactive dashboard showcasing all car rental agencies in Hyderabad with detailed information, ratings, and filtering capabilities.

## Features

- 📊 **Dashboard Overview**: View statistics including total agencies, average rating, and service availability
- 🔍 **Advanced Search**: Search by agency name, address, or vehicle type
- 🎯 **Smart Filtering**: Filter by minimum rating
- 📋 **Sorting Options**: Sort by rating, quality score, or name
- 📱 **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI**: Clean, professional interface built with Tailwind CSS
- 🔎 **Detailed View**: Click any agency to see complete details in a modal

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Deployment**: Vercel

## Data

The dashboard displays comprehensive information for each car rental agency including:
- Contact details (phone, email, website)
- Location and address
- Google ratings and reviews
- Available vehicle categories
- Special services (airport transfer, outstation, wedding cars, etc.)
- Operating hours
- Fleet information
- Quality scores and data completeness metrics

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd HydCarRentals
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment on Vercel

### Option 1: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure settings
6. Click "Deploy"

### Option 2: Deploy via Vercel CLI

1. Install Vercel CLI
```bash
npm install -g vercel
```

2. Deploy
```bash
vercel
```

3. Follow the prompts to deploy

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
HydCarRentals/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main dashboard page
├── hyderabad_car_rentals_20251115_130801.json  # Data source
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── next.config.js
└── README.md
```

## Data Source

The dashboard uses `hyderabad_car_rentals_20251115_130801.json` which contains detailed information about car rental agencies in Hyderabad, including:
- 80+ agencies
- Comprehensive contact information
- Service offerings
- Vehicle fleet details
- Quality metrics

## License

This project is open source and available for educational purposes.

## Support

For issues or questions, please open an issue in the repository.
