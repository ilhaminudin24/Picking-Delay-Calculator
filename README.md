# Delay Picking Calculator

A clean React web application that calculates Delay Picking based on service SLA and expected picking due date.

## Features

- **Clean UI**: Centered card layout with TailwindCSS styling
- **Form Inputs**: Service provider name, type of service, SLA hours, service times, order date, and picking due date
- **Automatic Calculations**: 
  - SLA in days (SLA Hours ÷ 17)
  - Service Date (Order Date + SLA Days)
  - Earliest Service Time (Service Time Start - 7 minutes)
  - Delay Picking in hours (rounded to 2 decimals)
- **Results Display**: Neat summary card showing all calculated values
- **Formula Reference**: Built-in formula explanation
- **Example**: Pre-loaded example for testing

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Usage

1. Fill in the required fields:
   - SLA (Hours)
   - Order Date (datetime-local)
   - Picking Due Date (datetime-local)

2. Optionally fill in:
   - Service Provider Name
   - Type of Service
   - Service Time Start (default: 09:00)
   - Service Time End (default: 20:00)

3. Click "Calculate Delay Picking" to see the results

## Example

- **SLA (Hours):** 120 → **SLA (Days):** 7
- **Order Date:** 21 Oct 2025 → **Service Date:** 28 Oct 2025
- **Picking Due Date:** 21 Oct 2025 21:00
- **Service Time Start:** 09:00
- **Delay Picking:** ≈ 155.88 hours

## Formula

- **SLA Days:** SLA Hours ÷ 17
- **Service Date:** Order Date + SLA Days
- **Earliest Service Time:** Service Time Start - 8 minutes
- **Delay Picking:** (Service Date + Earliest Service Time) - Picking Due Date

## Technologies Used

- React 18
- TailwindCSS
- JavaScript Date operations
- Responsive design
