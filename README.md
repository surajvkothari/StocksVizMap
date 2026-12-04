# StocksVizMap
Financial market data visualised in a heat map grid

## Original Inspiration
The inspiration for this project came from the stocks heat map on Finviz: Financial Vizualisations

**Link:** https://finviz.com/map

## Map Algorithms
The two algorithms implemented, Squarified Tree Map and Slice-and-Dice, come from this paper on the visualisation of hierarchical information.

**Reference:** https://vanwijk.win.tue.nl/stm.pdf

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