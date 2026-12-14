# Planning Document

## About
This project creates the heatmap from Finviz.com to visualise stocks in proportion to their market caps.

## Tech Stack
A web project that will use the following:

Frontend:
- HTML
- CSS
    - Bootstrap

Backend:
- JavaScript

### Map Tech Stack
The map will be a HTML canvas object.

The grid will be rendered onto the canvas via JS

## Implementation Features

<h3 style="color: green">Willing To Do</h3>
These features are core to the project

---
**Multi-horizon performance:**
- A dropdown to select percentages for performance across multiple time horizons: [1 day, 1 week, 1 month, 1 year]
---
**Separation of sectors:**
- Organising stocks into sectors
- Getting the market cap allocations of the sectors. This will make blocks of industries proportional
---
**Colours:**
- Units are coloured based on performance colour map
- Example (daily): -3% (Bright red), -2% (Red), -1% (Light red), 0% (Grey), +1% (Light green), +2% (Green), +3% (Bright green)
---
**Responsiveness:**
- Canvas can change dimensions from a responsive UI. Calculations for units in the map would update dynamically.
---
**Dynamic Text Visibility:**
- For large-cap stocks, the ticker and percentage are visible on its unit
- For smaller-cap grid units, ticker, percentage, or both will have to be hidden
---

<h3 style="color: yellow">Unsure To Do</h3>
These features have less priority and may get implemented depending on difficulty

---
**Search:**
- Being able to locate a company within the grid
---
**Zoom/Pan:**
- Control panel to zoom in, zoom out, reset zoom
- After zooming in, user is able to pan around
- Full screen option to make map container full width of the page
<h3 style="color: red">Not To Do</h3>
These features will not be necessary to implement

---
**Real-Time API Data:**
- Getting real-time API data for various stock market funds
---
**Alternative Maps:**
- Bubble
- Matrix
---
**Interactivity:**
- Hover effects
- Clicking on individual stocks to get a sumamary of the company


