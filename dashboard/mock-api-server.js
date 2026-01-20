const http = require('http');

const PORT = 3000;

// Mock data that simulates real loyalty program metrics
const mockData = {
    kpis: {
        daysRemaining: 47,
        status: "building",
        activeUserRate: { current: 25, baseline: 17, target: 40 },
        visitFrequency: { current: 2.7, baseline: 2.3, target: 4.0 },
        programNPS: { current: 28, baseline: 12, target: 40 },
        retention30Day: { current: 41, baseline: 31, target: 60 }
    },
    quiz: {
        completions: 4523,
        completionRate: 79,
        socialShares: 847,
        targetCompletions: 2000,
        targetCompletionRate: 70,
        targetShares: 500
    },
    personalities: {
        boldExplorer: { count: 995, percent: 22 },
        smoothOperator: { count: 859, percent: 19 },
        sweetEscape: { count: 950, percent: 21 },
        earlyRiser: { count: 769, percent: 17 },
        cozyRegular: { count: 950, percent: 21 }
    },
    trends: {
        labels: ["Baseline", "Week 1", "Week 2", "Week 3", "Week 4", "Week 5"],
        actual: [17, 19, 21, 23, 25, null],
        projected: [17, 18, 22, 26, 30, 34]
    },
    channels: {
        pushOpenRate: 36,
        emailOpenRate: 31,
        qrScans: 1589,
        socialReferrals: 612
    },
    stores: {
        avgQuizMentions: 4.8,
        topStore: "Capitol Hill",
        storesHittingTarget: 41,
        totalStores: 45,
        baristaFeedback: 4.3
    }
};

// Add some randomness to simulate live data
function addVariation(value, percent = 5) {
    const variation = value * (percent / 100);
    return Math.round((value + (Math.random() - 0.5) * 2 * variation) * 10) / 10;
}

function getLiveData(endpoint) {
    const data = JSON.parse(JSON.stringify(mockData[endpoint]));

    // Add slight variations to make it feel "live"
    if (endpoint === 'kpis') {
        data.activeUserRate.current = addVariation(data.activeUserRate.current, 3);
        data.visitFrequency.current = addVariation(data.visitFrequency.current, 3);
        data.programNPS.current = Math.round(addVariation(data.programNPS.current, 5));
        data.retention30Day.current = Math.round(addVariation(data.retention30Day.current, 3));
    } else if (endpoint === 'quiz') {
        data.completions = Math.round(addVariation(data.completions, 2));
        data.socialShares = Math.round(addVariation(data.socialShares, 5));
    } else if (endpoint === 'channels') {
        data.qrScans = Math.round(addVariation(data.qrScans, 3));
        data.socialReferrals = Math.round(addVariation(data.socialReferrals, 5));
    }

    return data;
}

// Route mapping
const routes = {
    '/v1/loyalty/kpis': 'kpis',
    '/v1/loyalty/quiz-metrics': 'quiz',
    '/v1/loyalty/personalities': 'personalities',
    '/v1/loyalty/weekly-trends': 'trends',
    '/v1/loyalty/channel-performance': 'channels',
    '/v1/loyalty/store-engagement': 'stores'
};

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const url = req.url.split('?')[0]; // Remove query params

    if (routes[url]) {
        const data = getLiveData(routes[url]);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
        console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${url} -> 200`);
    } else if (url === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }));
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Not found' }));
        console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${url} -> 404`);
    }
});

server.listen(PORT, () => {
    console.log(`
========================================
  Basecamp Rewards Mock API Server
========================================

Server running at http://localhost:${PORT}

Available endpoints:
  GET /v1/loyalty/kpis
  GET /v1/loyalty/quiz-metrics
  GET /v1/loyalty/personalities
  GET /v1/loyalty/weekly-trends
  GET /v1/loyalty/channel-performance
  GET /v1/loyalty/store-engagement
  GET /health

Dashboard config:
  Set API_CONFIG.baseUrl = 'http://localhost:${PORT}/v1'

Press Ctrl+C to stop
========================================
`);
});
