/*
Get Market Data
*/

// Global
let fund_market_caps = {};
let stocks_returns = {};

async function getDataset(fundID, type) {
    /* Hard-coded dataset. API call not implemented */
    const url = `dataset/${fundID}/${type}.csv`;
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.text();
        return result;
    } catch (error) {
        console.error("File Error:", error.message);
    }
}


export async function loadData() {
    const funds = ["SPX", "DJI", "UKX"];

    for (const fundID of funds) {
        fund_market_caps[fundID] = {};
        stocks_returns[fundID] = {};

        // Load market cap dataset
        let market_cap_dataset = await getDataset(fundID, "market_caps");

        market_cap_dataset = market_cap_dataset.split("\n");
        
        for (let l = 0; l < market_cap_dataset.length; l++) {
            // Skip header
            if (l > 0) {
                const line = market_cap_dataset[l].split(",");
                
                const ticker = line[0];
                const sector = line[1];
                const market_cap = parseFloat(line[2]);

                // Store data in object
                if (fund_market_caps[fundID].hasOwnProperty(sector)) {
                    fund_market_caps[fundID][sector][ticker] = market_cap;
                } else {
                    // New sector
                    fund_market_caps[fundID][sector] = {};
                    fund_market_caps[fundID][sector][ticker] = market_cap;
                }
            }
        }

        // Load returns dataset
        let returns_dataset = await getDataset(fundID, "returns");
        returns_dataset = returns_dataset.split("\n");
        for (let l = 0; l < returns_dataset.length; l++) {
            // Skip header
            if (l > 0) {
                const line = returns_dataset[l].split(",");
                
                const ticker = line[0];
                const time_periods = ['1D','1W','1M','1Y','5Y'];
                for (let t = 0; t < time_periods.length; t++) {
                    const time_period = time_periods[t];
                    const return_value = line[t+1];
                    
                    // Store data in object
                    if (stocks_returns[fundID].hasOwnProperty(time_period)) {
                        stocks_returns[fundID][time_period][ticker] = return_value;
                    } else {
                        // New time period
                        stocks_returns[fundID][time_period] = {};
                        stocks_returns[fundID][time_period][ticker] = return_value;
                    }
                }            
            }
        }
    }
}


export function getMarketData(fundID, time_period) {
    /* Return globally stored data for a specific fund and time period */
    const data = {
        "market_caps": fund_market_caps[fundID],
        "stocks_returns": stocks_returns[fundID][time_period]
    }
    return data;
}


export function getMarketCapAllocation(fund_market_caps) {
    /* Compute the allocation of the sectors and stocks within their respective sectors */
    let total_fund_market_cap = 0;
    for (const sector of Object.keys(fund_market_caps)) {
        for (const stock of Object.keys(fund_market_caps[sector])) {
            total_fund_market_cap += fund_market_caps[sector][stock];
        }
    }

    // Get allocation of sectors in the fund
    const sector_allocations = {};
    for (const sector of Object.keys(fund_market_caps)) {
        let sector_market_cap = 0;
        // Sum of individual stocks in the sector
        for (const stock of Object.keys(fund_market_caps[sector])) {
            sector_market_cap += fund_market_caps[sector][stock];
        }
        sector_allocations[sector] = sector_market_cap / total_fund_market_cap;
    }

    // Get allocation of stocks in their respective sectors
    const stocks_allocations = {};
    for (const sector of Object.keys(fund_market_caps)) {
        let sector_total_market_cap = sector_allocations[sector] * total_fund_market_cap;
        stocks_allocations[sector] = {};

        for (const stock of Object.keys(fund_market_caps[sector])) {
            stocks_allocations[sector][stock] = fund_market_caps[sector][stock] / sector_total_market_cap;
        }
    }

    // Sort sector allocations data in descending order
    const sorted_sector_allocations = Object.fromEntries(
        Object.entries(sector_allocations).sort(([, a], [, b]) => b - a)
    );

    // Sort stock allocations data within each sector
    const sorted_stocks_allocations = {};
    for (const sector of Object.keys(stocks_allocations)) {
        sorted_stocks_allocations[sector] = Object.fromEntries(
            Object.entries(stocks_allocations[sector]).sort(([, a], [, b]) => b - a)
        );
    }

    const allocation_data = {
        "sector_allocations": sorted_sector_allocations,
        "stocks_allocations": sorted_stocks_allocations
    }

    return allocation_data;
}