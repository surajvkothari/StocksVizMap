/*
Get Market Data
*/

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


export async function getData(fundID, time_period) {
    let fund_market_caps = {};
    let stocks_returns = {};

    // Load market cap dataset
    let market_cap_dataset = await getDataset(fundID, "market_caps");
    market_cap_dataset = market_cap_dataset.split("\n");
    
    for (let i in market_cap_dataset) {
        // Skip header
        if (i > 0) {
            const line = market_cap_dataset[i].split(",");
            
            const ticker = line[0];
            const industry = line[1];
            const market_cap = parseFloat(line[2]);

            // Store data in object
            if (industry in fund_market_caps) {
                fund_market_caps[industry][ticker] = market_cap;
            } else {
                fund_market_caps[industry] = {};
                fund_market_caps[industry][ticker] = market_cap;
            }
        }
    }

    // Load returns dataset
    let returns_dataset = await getDataset(fundID, "returns");
    returns_dataset = returns_dataset.split("\n");
    for (let i in returns_dataset) {
        // Skip header
        if (i > 0) {
            const line = returns_dataset[i].split(",");
            
            const ticker = line[0];
            let return_value = 0;
            if (time_period == "1D") {
                return_value = parseFloat(line[1]);
            } else if (time_period == "1W") {
                return_value = parseFloat(line[2]);
            } else if (time_period == "1M") {
                return_value = parseFloat(line[3]);
            } else if (time_period == "1Y") {
                return_value = parseFloat(line[4]);   
            } else if (time_period == "5Y") {
                return_value = parseFloat(line[5]);   
            }

            // Store data in object
            stocks_returns[ticker] = return_value;
        }
    }

    const data = {
        "market_caps": fund_market_caps,
        "stocks_returns": stocks_returns
    }

    return data;
}


export function getMarketCapAllocation(fund_market_caps) {
    /* Compute the allocation of the industries and stocks within their respective industries */
    let total_fund_market_cap = 0;
    for (const industry in fund_market_caps) {
        for (const stock in fund_market_caps[industry]) {
            total_fund_market_cap += fund_market_caps[industry][stock];
        }
    }

    // Get allocation of industries in the fund
    const industry_allocations = {};
    for (const industry in fund_market_caps) {
        let industry_market_cap = 0;
        // Sum of individual stocks in the industry
        for (const stock in fund_market_caps[industry]) {
            industry_market_cap += fund_market_caps[industry][stock];
        }
        industry_allocations[industry] = industry_market_cap / total_fund_market_cap;
    }

    // Get allocation of stocks in their respective industries
    const stocks_allocations = {};
    for (const industry in fund_market_caps) {
        let industry_total_market_cap = industry_allocations[industry] * total_fund_market_cap;
        stocks_allocations[industry] = {};

        for (const stock in fund_market_caps[industry]) {
            stocks_allocations[industry][stock] = fund_market_caps[industry][stock] / industry_total_market_cap;
        }
    }

    // Sort industry allocations data in descending order
    const sorted_industry_allocations = Object.fromEntries(
        Object.entries(industry_allocations).sort(([, a], [, b]) => b - a)
    );

    // Sort stock allocations data within each industry
    const sorted_stocks_allocations = {};
    for (const industry in stocks_allocations) {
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