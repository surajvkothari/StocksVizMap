# StocksVizMap
Financial stock market data visualised in a heat map grid proportional to sector market cap allocation.

## Original Inspiration
The inspiration for this project came from the stocks heat map on Finviz: Financial Vizualisations

**Link:** https://finviz.com/map

## Map Algorithms
The two algorithms implemented, Squarified Tree Map and Slice-and-Dice, come from this paper on the visualisation of hierarchical information.

**Reference:** https://vanwijk.win.tue.nl/stm.pdf

## Dataset
Real-time API data was not implemented. The dataset of market cap and stock returns were manually created and correct as of **December, 2026**.

## Run Application
Run the application on a local web server.

Get `http-server` if it's not installed:
```bash
> npm install http-server
```

Run web server:
```bash
> cd src/
> http-server
```

## Use of AI tools
The following AI tools were used to assist with this project.

**Claude Code:**
- Project management - Each feature was separated into its own chat session and a main chat to manage the project
- GitHub integration - Keep up with latest commits
- Map algorithm pseudocode
- Bug fixing

**Github Copilot:**
- Quick in-line suggestions
- UI improvements