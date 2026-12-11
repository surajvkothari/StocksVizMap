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
    const funds = ["SPX"];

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
                const industry = line[1];
                const market_cap = parseFloat(line[2]);

                // Store data in object
                if (fund_market_caps[fundID].hasOwnProperty(industry)) {
                    fund_market_caps[fundID][industry][ticker] = market_cap;
                } else {
                    // New industry
                    fund_market_caps[fundID][industry] = {};
                    fund_market_caps[fundID][industry][ticker] = market_cap;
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


export function getData(fundID, time_period) {
    /* Return globally stored data for a specific fund and time period */
    //console.log("data:",stocks_returns[fundID], stocks_returns[fundID]['D'], time_period);
    const data = {
        "market_caps": fund_market_caps[fundID],
        "stocks_returns": stocks_returns[fundID][time_period]
    }
    return data;
}


export function getMarketCapAllocation(fund_market_caps) {
    /* Compute the allocation of the industries and stocks within their respective industries */
    let total_fund_market_cap = 0;
    for (const industry of Object.keys(fund_market_caps)) {
        for (const stock of Object.keys(fund_market_caps[industry])) {
            total_fund_market_cap += fund_market_caps[industry][stock];
        }
    }

    // Get allocation of industries in the fund
    const industry_allocations = {};
    for (const industry of Object.keys(fund_market_caps)) {
        let industry_market_cap = 0;
        // Sum of individual stocks in the industry
        for (const stock of Object.keys(fund_market_caps[industry])) {
            industry_market_cap += fund_market_caps[industry][stock];
        }
        industry_allocations[industry] = industry_market_cap / total_fund_market_cap;
    }

    // Get allocation of stocks in their respective industries
    const stocks_allocations = {};
    for (const industry of Object.keys(fund_market_caps)) {
        let industry_total_market_cap = industry_allocations[industry] * total_fund_market_cap;
        stocks_allocations[industry] = {};

        for (const stock of Object.keys(fund_market_caps[industry])) {
            stocks_allocations[industry][stock] = fund_market_caps[industry][stock] / industry_total_market_cap;
        }
    }

    // Sort industry allocations data in descending order
    const sorted_industry_allocations = Object.fromEntries(
        Object.entries(industry_allocations).sort(([, a], [, b]) => b - a)
    );

    // Sort stock allocations data within each industry
    const sorted_stocks_allocations = {};
    for (const industry of Object.keys(stocks_allocations)) {
        sorted_stocks_allocations[industry] = Object.fromEntries(
            Object.entries(stocks_allocations[industry]).sort(([, a], [, b]) => b - a)
        );
    }

    const allocation_data = {
        "industry_allocations": sorted_industry_allocations,
        "stocks_allocations": sorted_stocks_allocations
    }

    return allocation_data;
}