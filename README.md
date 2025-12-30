# D3.js Scatterplot

A modular scatterplot visualization built with D3.js v7, TypeScript, and Vite.

## Features

- **Modular Architecture**: Reusable chart modules (Points, Axes)
- **TypeScript**: Full type safety with D3.js typings
- **Vite**: Fast development and optimized builds
- **D3.js v7**: Latest version with modern API

## Project Structure

```
d3/
├── src/
│   ├── main.ts              # Application entry point
│   ├── types.ts             # TypeScript type definitions
│   └── modules/
│       ├── createChart.ts   # Core chart factory
│       ├── Points.ts        # Scatterplot points module
│       └── Axes.ts          # Axes rendering module
├── index.html               # HTML entry point
├── style.css                # Styles
└── package.json             # Dependencies
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open your browser to the URL shown (typically `http://localhost:5173`)

### Build

Build for production:

```bash
npm run build
```

Output will be in the `dist/` directory.

### Preview

Preview the production build:

```bash
npm run preview
```

## Usage

The chart is built using a modular pattern. Create a chart by passing modules:

```typescript
import { createChart } from "./modules/createChart";
import { Points } from "./modules/Points";
import { Axes } from "./modules/Axes";

const data = [
  { x: 30, y: 20 },
  { x: 50, y: 40 },
  // ...
];

const chart = createChart("#chart", {
  modules: [
    Points({ radius: 6, fill: "steelblue" }),
    Axes()
  ],
});

chart.update(data);
```

## Technology Stack

- **D3.js**: Data visualization library
- **TypeScript**: Type-safe JavaScript
- **Vite**: Build tool and dev server

## License

Private project
