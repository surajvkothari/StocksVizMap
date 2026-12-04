/*
Get Market Data
*/

function get_SPX_data(time_period) {
    /* Hard-coded data for now. API call to be implemented later. */ 
    // Market capitalization data by industry (in billions USD). Note: fictional values
    const fund_market_caps = {
        "TECHNOLOGY": {
            "AAPL": 5200.00,
            "NVDA": 3900.00,
            "MSFT": 3850.00,
            // Add others later 
        },
        "FINANCIAL": {
            "JPM": 900.00,
            "BAC": 350.00,
            "WFC": 100.00,
            // Add others later 
        },
        "HEALTH CARE": {
            "LLY": 1290.00,
            "JNJ": 580.00,
            "ABBV": 125.00,
            // Add others later
        },
        "INDUSTRIALS": {
            "GE": 650.00,
            "CAT": 210.00,
            "BA": 130.00,
            // Add others later
        },
        "ENERGY": {
            "XOM": 730.00,
            "CVX": 400.00,
            // Add others later
        },
        "OTHER": {
            "MCD": 400.00,
            "KO": 250.00,
            // Add others later
        }
    }

    let stocks_returns;
    if (time_period !== "1D") {
        // Daily returns (%). Note: fictional values
        stocks_returns = {
            "AAPL": 1.00,
            "NVDA": -3.50,
            "MSFT": 0.0,
            "JPM": 0.5,
            "BAC": -2.2,
            "WFC": 1.0,
            "LLY": 1.0,
            "JNJ": 0.5,
            "ABBV": -1.4,
            "GE": 2.9,
            "CAT": 0.8,
            "BA": 0.0,
            "XOM": 0.6,
            "CVX": 4.5,
            "MCD": 1.20,
            "KO": 3.05,
        }
    } else {
        stocks_returns = {
            "AAPL": 10.00,
            "NVDA": -30.50,
            "MSFT": 0.0,
            "JPM": 0.5,
            "BAC": -2.2,
            "WFC": 1.0,
            "LLY": 1.0,
            "JNJ": 0.5,
            "ABBV": -1.4,
            "GE": 2.9,
            "CAT": 0.8,
            "BA": 0.0,
            "XOM": 0.6,
            "CVX": 4.5,
            "MCD": 1.20,
            "KO": 3.05,
        }
    }

    const data = {
        "market_caps": fund_market_caps,
        "stocks_returns": stocks_returns
    }

    return data;
}


function get_NDX_data() {/* Add later */}


function get_UKX_data() {/* Add later */}


export function getFundData(fundID, time_period) {
    if (fundID === "SPX") {return get_SPX_data(time_period);} 
    else if (fundID === "NDX") {return get_NDX_data(time_period);} 
    else if (fundID === "UKX") {return get_UKX_data(time_period);}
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