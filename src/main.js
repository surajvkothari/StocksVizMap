import { loadData } from "./data.js";
import { drawMap } from "./map.js";

/* Default settings */
let index_fund = "SPX";
let time_period = "1D";
let map_algorithm = "squarified_tree_map";

/* Load data */
const loader = document.getElementById("loading");
await loadData();
loader.classList.add("visually-hidden");

/* Draw map (responsive UI) */
const container = document.getElementById("map-container");
let last_width = 0;

new ResizeObserver(([entry]) => {
    const container_width = Math.floor(entry.contentRect.width);
    // Only resize if width changes
    if (container_width <= 0 || container_width === last_width) {return;}

    last_width = container_width;
    // Default algorithm: squarified tree map
    drawMap(container_width, index_fund, time_period, map_algorithm);
}).observe(container);


/* Index fund controls */
const fund_selection1 = document.getElementById("SPX");
const fund_selection2 = document.getElementById("NDX");
const fund_selection3 = document.getElementById("UKX");

// Fund: SPX
fund_selection1.addEventListener("click", () => {
    fund_selection1.classList.add("active");

    fund_selection2.classList.remove("active");
    fund_selection3.classList.remove("active");
    index_fund = "SPX";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});
// Fund: NDX
fund_selection2.addEventListener("click", () => {
    fund_selection2.classList.add("active");

    fund_selection1.classList.remove("active");
    fund_selection3.classList.remove("active");
    index_fund = "NDX";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});
// Fund: NDX
fund_selection3.addEventListener("click", () => {
    fund_selection2.classList.add("active");

    fund_selection1.classList.remove("active");
    fund_selection2.classList.remove("active");
    index_fund = "UKX";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});

/* Time period controls */
const time_selection1 = document.getElementById("1D");
const time_selection2 = document.getElementById("1W");
const time_selection3 = document.getElementById("1M");
const time_selection4 = document.getElementById("1Y");
const time_selection5 = document.getElementById("5Y");

// Time: 1D
time_selection1.addEventListener("click", () => {
    time_selection1.classList.add("active");

    time_selection2.classList.remove("active");
    time_selection3.classList.remove("active");
    time_selection4.classList.remove("active");
    time_selection5.classList.remove("active");

    time_period = "1D";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});
// Time: 1W
time_selection2.addEventListener("click", () => {
    time_selection2.classList.add("active");

    time_selection1.classList.remove("active");
    time_selection3.classList.remove("active");
    time_selection4.classList.remove("active");
    time_selection5.classList.remove("active");

    time_period = "1W";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});
// Time: 1M
time_selection3.addEventListener("click", () => {
    time_selection3.classList.add("active");

    time_selection1.classList.remove("active");
    time_selection2.classList.remove("active");
    time_selection4.classList.remove("active");
    time_selection5.classList.remove("active");

    time_period = "1M";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});
// Time: 1Y
time_selection4.addEventListener("click", () => {
    time_selection4.classList.add("active");

    time_selection1.classList.remove("active");
    time_selection2.classList.remove("active");
    time_selection3.classList.remove("active");
    time_selection5.classList.remove("active");

    time_period = "1Y";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});
// Time: 5Y
time_selection5.addEventListener("click", () => {
    time_selection5.classList.add("active");

    time_selection1.classList.remove("active");
    time_selection2.classList.remove("active");
    time_selection3.classList.remove("active");
    time_selection4.classList.remove("active");

    time_period = "5Y";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});

/* Map algorithm controls */
const algorithm_selection1 = document.getElementById("squarified-tree-map");
const algorithm_selection2 = document.getElementById("slice-and-dice");
// Algorithm: Squarified tree map algorithm
algorithm_selection1.addEventListener("click", () => {
    algorithm_selection1.classList.add("active");

    algorithm_selection2.classList.remove("active");
    
    map_algorithm = "squarified_tree_map";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});
// Algorithm: Slice and dice map algorithm
algorithm_selection2.addEventListener("click", () => {
    algorithm_selection2.classList.add("active");

    algorithm_selection1.classList.remove("active");

    map_algorithm = "slice_and_dice";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});

