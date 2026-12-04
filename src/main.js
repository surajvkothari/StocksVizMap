import { drawMap } from "./map.js";

// Default settings
let index_fund = "SPX";
let time_period = "1D";
let map_algorithm = "squarified_tree_map";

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


const algorithm_button1 = document.getElementById("squarified-tree-map");
const algorithm_button2 = document.getElementById("slice-and-dice");
// Run: Squarified tree map algorithm
algorithm_button1.addEventListener("click", () => {
    algorithm_button1.classList.add("active");
    algorithm_button2.classList.remove("active");
    map_algorithm = "squarified_tree_map";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});

// Run: Slice and dice map algorithm
algorithm_button2.addEventListener("click", () => {
    algorithm_button2.classList.add("active");
    algorithm_button1.classList.remove("active");
    map_algorithm = "slice_and_dice";
    
    drawMap(last_width, index_fund, time_period, map_algorithm);
});