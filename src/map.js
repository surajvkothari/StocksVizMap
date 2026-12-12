/*
Mapping Algorithms for StocksVizMap
*/

import { getData, getMarketCapAllocation } from "./data.js";

function getStockUnitColor(stock_return, time_period) {
    /* Color map based on stock returns */
    const colors = {
        "deep_red": "#f63538",
        "red": "#bf4045",
        "light_red": "#8b444e",
        "bright_green": "#30cc5a",
        "green": "#2f9e4f",
        "light_green": "#35764e",
        "grey": "#414554",
    }
    
    if (time_period === "1D") {
        if (stock_return <= -3) {return colors["deep_red"];}
        else if (stock_return <= -2) {return colors["red"];}
        else if (stock_return <= -1) {return colors["light_red"];} 
        else if (stock_return >= 3) {return colors["bright_green"];}
        else if (stock_return >= 2) {return colors["green"];}
        else if (stock_return >= 1) {return colors["light_green"];}
        else {return colors["grey"];}  // Grey (0%)
    } else if (time_period === "1W") {
        if (stock_return <= -6) {return colors["deep_red"];}
        else if (stock_return <= -4) {return colors["red"];}
        else if (stock_return <= -2) {return colors["light_red"];}
        else if (stock_return >= 6) {return colors["bright_green"];}
        else if (stock_return >= 4) {return colors["green"];}
        else if (stock_return >= 2) {return colors["light_green"];}
        else {return colors["grey"];}    // Grey (0%)
    } else if (time_period === "1M") {
        if (stock_return <= -10) {return colors["deep_red"];}
        else if (stock_return <= -6) {return colors["red"];}
        else if (stock_return <= -3) {return colors["light_red"];}
        else if (stock_return >= 10) {return colors["bright_green"];}
        else if (stock_return >= 6) {return colors["green"];}
        else if (stock_return >= 3) {return colors["light_green"];}
        else {return colors["grey"];}    // Grey (0%)
    } else if (time_period === "1Y") {
        if (stock_return <= -30) {return colors["deep_red"];}
        else if (stock_return <= -20) {return colors["red"];}
        else if (stock_return <= -10) {return colors["light_red"];}
        else if (stock_return >= 30) {return colors["bright_green"];}
        else if (stock_return >= 20) {return colors["green"];}
        else if (stock_return >= 10) {return colors["light_green"];}
        else {return colors["grey"];}    // Grey (0%)
    } else if (time_period === "5Y") {
        if (stock_return <= -75) {return colors["deep_red"];}
        else if (stock_return <= -50) {return colors["red"];}
        else if (stock_return <= -25) {return colors["light_red"];}
        else if (stock_return >= 300) {return colors["bright_green"];}
        else if (stock_return >= 200) {return colors["green"];}
        else if (stock_return >= 100) {return colors["light_green"];}
        else {return colors["grey"];}    // Grey (0%)
    }

}


function drawSectorUnit(ctx, sector_label, start_x, start_y, width, height, bg_color) {
    /* Render sector unit rectangle to canvas */
    
    // Draw unit    
    ctx.fillStyle = bg_color;  // Set unit background color
    ctx.fillRect(start_x, start_y, width, height);
    
    
    let label_font_size = 14;
    const min_label_font_size = 8;

    const header_padding_left = 10;  // Horizontal space for header

    // Decrease font until sector label fits in header
    while (label_font_size >= min_label_font_size) {
        ctx.font = `bold ${label_font_size}px Arial`;
        if (ctx.measureText(sector_label).width + header_padding_left < width) {break;}
        label_font_size -= 1;
    }

    const header_height = 34;
    // Equal vertical space in header around label
    const header_padding_top = label_font_size + ((header_height - label_font_size) / 2);

    const label_start_x = start_x + header_padding_left;    
    const label_start_y = start_y + header_padding_top;

    // Draw label in header
    ctx.fillStyle = "#F7F7F7";  // Light white
    ctx.fillText(sector_label, label_start_x, label_start_y);

    return header_height;
}


function getLabelWidthSize(ctx, label, font_family, max_width, max_height) {
    /* Compute the maxmim width size that fits the unit */
    const default_size = 100;
    ctx.font = `${default_size}px ${font_family}`;
    
    const width_at_default = ctx.measureText(label).width;  // Measure the label's width after rendering
    if (width_at_default == 0) {return 0;}
    
    // Label width size is scaled linearly from default
    const width_size = default_size * max_width / width_at_default;
    return Math.min(width_size, max_height);
}


function drawStockUnit(ctx, ticker_label, start_x, start_y, width, height, bg_color, stock_return) {
    /* Render stock unit rectangle to canvas */
    
    // Draw unit
    ctx.fillStyle = bg_color;  // Set unit background color            
    ctx.fillRect(start_x, start_y, width, height);

    /* Dynamic label rendering */

    const font_family = "Tahoma";
    
    const max_font_size = 50;
    const min_ticker_size = 10;
    const min_return_size = 8;
    
    const return_size_ratio = 0.6;

    const line_height = 1.1;  // Line height relative to font size
    const unit_padding = 4;  // Padding around the labels

    // Check there is available space for labels after including the padding
    const avail_w = width - 2 * unit_padding;
    const avail_h = height - 2 * unit_padding;
    if (avail_w <= 0 || avail_h <= 0) {return;}
    
    // Ticker label is scaled to fit horizontal space
    const ticker_width = getLabelWidthSize(ctx, ticker_label, font_family, avail_w, Infinity);

    // Ticker + return is scaled to fit vertical space
    const return_label = `${stock_return > 0 ? '+' : ''}${stock_return}%`;  // Include '+' for positive returns and '%' to label string
    const return_width = getLabelWidthSize(ctx, return_label, font_family, avail_w, Infinity) / return_size_ratio;
    const both_height = avail_h / (line_height * (1 + return_size_ratio));

    let ticker_font_size = Math.min(ticker_width, return_width, both_height, max_font_size);

    // Check if return label is larger than minimim size to be visible
    const return_font_size = ticker_font_size * return_size_ratio  // Return label is a fraction of the ticker size
    const is_return_visible = return_font_size >= min_return_size;

    if (!is_return_visible) {
        // Return is hidden, so ticker can fill more vertical space
        ticker_font_size = Math.min(ticker_width, avail_h / line_height, max_font_size);
    }

    // If ticker is too small, don't display either labels
    if (ticker_font_size < min_ticker_size) {return;}
    
    const ticker_line_h = ticker_font_size * line_height;
    const return_line_h = is_return_visible ? return_font_size * line_height : 0;
    const block_h = ticker_line_h + return_line_h;
    const block_top = (height - block_h) / 2;

    // Centre the label in the unit's block
    const ticker_start_x = start_x + width / 2;
    const ticker_start_y = start_y + block_top + (ticker_line_h / 2);

    ctx.save();
    /* Draw stock ticker label */
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    // Text shadow
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 1;
    ctx.shadowColor = "#000";

    ctx.font = `${ticker_font_size}px ${font_family}`;
    ctx.fillStyle = "#F7F7F7";  // Light white

    ctx.fillText(ticker_label, ticker_start_x, ticker_start_y);
    
    /* Draw returns label */

    // Check if return label is not too small
    if (is_return_visible) {
        const return_start_x = ticker_start_x;
        const return_start_y = start_y + block_top + ticker_line_h + return_line_h / 2;        

        // Text shadow
        ctx.shadowOffsetX = 1;
        ctx.shadowOffsetY = 2;
        ctx.shadowColor = "#000";

        ctx.font = `${return_font_size}px ${font_family}`;
        ctx.fillStyle = "white";

        ctx.fillText(return_label, return_start_x, return_start_y);
    }    

    ctx.restore();  // Reset canvas text settings
}


function drawMapSliceAndDice(ctx, allocation_data, stock_returns, time_period, map_width, map_height) {
    /* 
    Slice and Dice Algorithm
    
    Pack rectangles of a given area into a container of size (w, h)
    such that all of the rectangles fill the whole container with no gaps

    The rectangles will be arranged along a single axis: horizontally. This may cause smaller ones to be visually hard to see.
    */
    const total_map_area = map_width * map_height;
    
    let sector_unit_start_x;
    let sector_unit_start_y;

    let stocks_unit_start_x;
    let stocks_unit_start_y;

    /* Render sectors */
    sector_unit_start_x = sector_unit_start_y = 0;  // Intialise starting coords

    // For each sector unit (in descending order by market cap)
    for (const sector in allocation_data["sector_allocations"]) {
        const sector_market_cap_allocation = allocation_data["sector_allocations"][sector];
        
        // Area of individual sector unit is proportional to total map area
        const sector_unit_area = sector_market_cap_allocation * total_map_area;

        // Compute the width by slicing across the horizontal axis of the map
        const sector_unit_width = sector_market_cap_allocation * map_width;
        // Compute the height as remainder given the previous width
        const sector_unit_height = sector_unit_area / sector_unit_width;

        // Draw sector unit
        const sector_header_height = drawSectorUnit(ctx, 
            sector, sector_unit_start_x, sector_unit_start_y, 
            sector_unit_width, sector_unit_height, 
            "#262931"
        );
        
        /* Render stocks */

        // Initialise starting coords
        stocks_unit_start_x = sector_unit_start_x;
        // Add margin space for sector header
        stocks_unit_start_y = sector_unit_start_y + sector_header_height;
        
        const stocks_region_area = sector_unit_width * (sector_unit_height - sector_header_height)  // Region where stocks are rendered is below the header

        // For each stocks unit (in descending order by market cap)
        for (const stock_ticker in allocation_data["stocks_allocations"][sector]) {
            const stocks_market_cap_allocation = allocation_data["stocks_allocations"][sector][stock_ticker];
            
            // Area of individual stocks unit is proportional to its industry's area
            const stocks_unit_area = stocks_market_cap_allocation * stocks_region_area;

            // Compute the width by slicing across the horizontal axis of the industry
            let stocks_unit_width = stocks_market_cap_allocation * sector_unit_width;
            // Compute the height as remainder given the previous width
            let stocks_unit_height = stocks_unit_area / stocks_unit_width;
            
            const stock_return = stock_returns[stock_ticker];

            // Add margin space for border
            const border_size = 2;

            const start_x = stocks_unit_start_x + border_size;
            const start_y = stocks_unit_start_y + border_size;
            const stock_width = stocks_unit_width - border_size;
            const stock_height = stocks_unit_height - border_size;
            
            drawStockUnit(ctx, stock_ticker, 
                start_x, start_y, 
                stock_width, stock_height, 
                getStockUnitColor(stock_return, time_period),
                stock_return
            );

            stocks_unit_start_x += stocks_unit_width;
        }

        // Move starting x_coord to begin drawing the next unit
        sector_unit_start_x += sector_unit_width;        
    }
}


function get_worst_aspect_ratio(row_areas, shortest_length) {
    const row_total_area = row_areas.reduce((a, b) => a + b, 0);  // Sum of unit areas in the row
    const max_unit_area = row_areas[0];  // First area item is the largest
    const min_unit_area = row_areas[row_areas.length - 1];  // Last area item is the largest

    // Worst aspect ratio depends on the largest and smallest unit areas
    return Math.max( ((shortest_length**2 * max_unit_area) / row_total_area**2), (row_total_area**2 / (shortest_length**2 * min_unit_area)) );
}


function squarify(children, unit_rects, container_x, container_y, container_width, container_height) {
    /* Recursively minimise the aspect ratio of the unit's rectangle being drawn */
    const container_area = container_width * container_height;
    const sum_weights = children.reduce((total, obj) => total + Object.values(obj)[0], 0);
    
    const shortest_length = Math.min(container_width, container_height);
    
    let row_areas = [];  // Stores unit areas in a row
    let labels = [];  // Stores unit labels
    
    let unit_area;

    // Get each child unit from a tree structure. Start from the second child
    for (let k=0; k < children.length; k++) {
        const unit_label = Object.keys(children[k])[0];
        const unit_weight = Object.values(children[k])[0];

        // Area of the unit is the weight proportional to the container
        unit_area = unit_weight * container_area / sum_weights;
        
        if (row_areas.length == 0) {
            // Initialize a new row with the first unit
            row_areas.push(unit_area);
            labels.push(unit_label);
        }
        
        const row_total_area = row_areas.reduce((a, b) => a + b, 0);  // Sum of unit areas in the row
        const row_thickness = row_total_area / shortest_length;  // Thickness of the row
        
        // Check if unit is the last in the row
        if (k == (children.length - 1)) {
            /* Last unit in the row */

            /* Lay out the current row */
            if (shortest_length == container_width) {
                // Horizontal strip
                let start_x = container_x;
                
                const unit_width = row_areas[0] / row_thickness;
                const row_unit_label = labels[0];

                unit_rects.push({
                    [row_unit_label]:{
                        'start_x': start_x,
                        'start_y': container_y,  // Unit starting y-coord is fixed
                        'width': unit_width,
                        'height': row_thickness,  // Unit height is fixed by row thickness
                    }
                });

                // Update starting x by unit length
                start_x += unit_width;
                
                return unit_rects;
            } else {
                // Vertical strip
                let start_y = container_y;

                const unit_height = row_areas[0] / row_thickness;
                const row_unit_label = labels[0];

                unit_rects.push({
                    [row_unit_label]:{
                        'start_x': container_x,  // Unit starting x-coord is fixed
                        'start_y': start_y,
                        'width': row_thickness,  // Unit width is fixed by row thickness
                        'height': unit_height,
                    }
                });

                // Update starting y by unit length
                start_y += unit_height;
            
                return unit_rects;
            }
        } 
        else {
            // Next unit      
            const next_unit_label = Object.keys(children[k+1])[0]; 
            const next_unit_weight = Object.values(children[k+1])[0];

            // Area of the unit is the weight proportional to the container
            const next_unit_area = next_unit_weight * container_area / sum_weights;

            let new_row_areas = structuredClone(row_areas);
            new_row_areas.push(next_unit_area);

            const current_worst_aspect_ratio = get_worst_aspect_ratio(row_areas, shortest_length);
            const new_worst_aspect_ratio = get_worst_aspect_ratio(new_row_areas, shortest_length);

            // Check if new unit will make the aspect ratio lower
            if (new_worst_aspect_ratio < current_worst_aspect_ratio) {
                // Push next unit's area to row and store its label
                row_areas.push(next_unit_area);
                labels.push(next_unit_label);
            } else {    
                /* Lay out the current row */
                if (shortest_length == container_width) {
                    // Horizontal strip
                    let start_x = container_x;

                    // For each item in the row
                    for (let i=0; i < row_areas.length; i++) {
                        const unit_width = row_areas[i] / row_thickness;
                        const row_unit_label = labels[i];

                        unit_rects.push({
                            [row_unit_label]:{
                                'start_x': start_x,
                                'start_y': container_y,  // Unit starting y-coord is fixed
                                'width': unit_width,
                                'height': row_thickness,  // Unit height is fixed by row thickness
                            }
                        });

                        // Update starting x by unit length
                        start_x += unit_width;
                    }                    

                    const new_x = container_x;
                    const new_y = container_y + row_thickness;  // Move new container vertically by row thickness

                    const new_container_width = container_width;
                    const new_container_height = container_height - row_thickness;

                    // Call squarify recursively on remaining children units
                    return squarify(children.slice(k+1), unit_rects, new_x, new_y, new_container_width, new_container_height);
                } else {
                    // Vertical strip
                    let start_y = container_y;

                    // For each item in the row
                    for (let i=0; i < row_areas.length; i++) {
                        const unit_height = row_areas[i] / row_thickness;
                        const row_unit_label = labels[i];

                        unit_rects.push({
                            [row_unit_label]:{
                                'start_x': container_x,  // Unit starting x-coord is fixed
                                'start_y': start_y,
                                'width': row_thickness,  // Unit width is fixed by row thickness
                                'height': unit_height,
                            }
                        });

                        // Update starting y by unit length
                        start_y += unit_height;
                    }

                    const new_x = container_x + row_thickness;  // Move new container horizontally by row thickness
                    const new_y = container_y;

                    const new_container_width = container_width - row_thickness;
                    const new_container_height = container_height;

                    // Call squarify recursively on remaining children units
                    return squarify(children.slice(k+1), unit_rects, new_x, new_y, new_container_width, new_container_height);
                }
            }
            
        }
    }
}


function drawMapSquarifiedTreeMap(ctx, allocation_data, stock_returns, time_period, map_width, map_height) {
    /* 
    Squarified Tree Map Algorithm
    
    Pack rectangles of a given area into a container of size (W, H),
    such that all of the rectangles fill the whole container with no gaps

    The aspect ratio of these rectangles are minimised to be closer to a square, which is visually better for human sight
    */

    /* Sector unit rects */
    const sector_allocation_list = Object.entries(allocation_data["sector_allocations"]).map(([key, value]) => ({ [key]: value }));
    
    let sector_unit_rects = [];
    // Initialise at (0,0) on the container of size (map_width, map_height)
    sector_unit_rects = squarify(sector_allocation_list, sector_unit_rects, 
        0, 0, 
        map_width, map_height
    );
    
    sector_unit_rects = Object.assign({}, ...sector_unit_rects);  // Unwrap list of unit rect objects
    
    // For each sector , get the stocks unit rects
    for (const sector in allocation_data["stocks_allocations"]) {
        // Draw sector unit
        const start_x = sector_unit_rects[sector].start_x;
        const start_y = sector_unit_rects[sector].start_y;
        const sector_unit_width = sector_unit_rects[sector].width;
        const sector_unit_height = sector_unit_rects[sector].height;
        const bg_color = "#262931";  // Dark grey

        const sector_header_height = drawSectorUnit(ctx, 
            sector, 
            start_x, start_y, 
            sector_unit_width, sector_unit_height, 
            bg_color
        );

        /* Stocks unit rects */
        let stocks_unit_rects = [];
        // Get stocks for the current industry
        const stocks_allocation_list = Object.entries(allocation_data["stocks_allocations"][sector]).map(([key, value]) => ({ [key]: value }));
        
        // The current industry's width and height form the container for the stocks
        // Add vertical margin space for sector header
        stocks_unit_rects = squarify(stocks_allocation_list, stocks_unit_rects, 
            start_x, start_y+sector_header_height, 
            sector_unit_width, (sector_unit_height - sector_header_height)
        );
        
        stocks_unit_rects = Object.assign({}, ...stocks_unit_rects);  // Unwrap list of unit rect objects
        for (const stock_ticker in stocks_unit_rects) {
            const stock_return = stock_returns[stock_ticker];

            // Add margin space for border
            const border_size = 2;
            const start_x = stocks_unit_rects[stock_ticker].start_x + border_size;
            const start_y = stocks_unit_rects[stock_ticker].start_y + border_size;
            const stock_width = stocks_unit_rects[stock_ticker].width - border_size;
            const stock_height = stocks_unit_rects[stock_ticker].height - border_size;

            const bg_color = getStockUnitColor(stock_return, time_period);

            drawStockUnit(ctx, stock_ticker, 
                start_x, start_y, 
                stock_width, stock_height, 
                bg_color, 
                stock_return
            );
        }
    }
}


export async function drawMap(container_width, index_fund, time_period,map_algorithm) {
    const fund_data = await getData(index_fund, time_period);
    
    const fund_market_caps = fund_data["market_caps"];
    const stock_returns = fund_data["stocks_returns"];

    const allocation_data = getMarketCapAllocation(fund_market_caps);

    const canvas = document.getElementById("map");
    const ctx = canvas.getContext("2d");

    ctx.canvas.width = container_width;
    if (container_width >= 1200) {
        ctx.canvas.height = container_width / 2.5;  // 2.5:1 aspect ratio for larger screens
    } else if (container_width >= 540) {
        ctx.canvas.height = container_width;  // 1:1 aspect ratio for medium screens
    } else {
        ctx.canvas.height = container_width * 2;  // 1:2 aspect ratio for small screens
    }
    
    if (map_algorithm === "slice_and_dice") {
        drawMapSliceAndDice(ctx, allocation_data, stock_returns, time_period, canvas.width, canvas.height);
    } else if (map_algorithm === "squarified_tree_map") {
        drawMapSquarifiedTreeMap(ctx, allocation_data, stock_returns, time_period, canvas.width, canvas.height);
    }
};

