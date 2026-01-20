const http = require('http');

const PORT = 3000;

// =============================================
// QUIZ DATA STORE (in-memory)
// =============================================

const quizResults = [];
let totalQuizTakers = 4523; // Starting count from existing dashboard data

// =============================================
// Mock data that simulates real loyalty program metrics
// =============================================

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

// Route mapping for GET endpoints
const routes = {
    '/v1/loyalty/kpis': 'kpis',
    '/v1/loyalty/quiz-metrics': 'quiz',
    '/v1/loyalty/personalities': 'personalities',
    '/v1/loyalty/weekly-trends': 'trends',
    '/v1/loyalty/channel-performance': 'channels',
    '/v1/loyalty/store-engagement': 'stores'
};

// =============================================
// QUIZ ENDPOINT HANDLERS
// =============================================

function handleQuizSubmit(req, res) {
    let body = '';
    req.on('data', chunk => {
        body += chunk.toString();
    });
    req.on('end', () => {
        try {
            const data = JSON.parse(body);

            // Validate required fields
            if (!data.personality || !data.answers) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Missing required fields: personality, answers' }));
                return;
            }

            // Store result
            const result = {
                id: 'quiz-' + Date.now(),
                memberId: data.memberId || 'anonymous-' + Date.now(),
                personality: data.personality,
                answers: data.answers,
                timestamp: data.timestamp || new Date().toISOString()
            };
            quizResults.push(result);
            totalQuizTakers++;

            // Update personality counts in mockData
            if (mockData.personalities[data.personality]) {
                mockData.personalities[data.personality].count++;
            }

            console.log(`[${new Date().toLocaleTimeString()}] Quiz submitted: ${result.personality} (Total: ${totalQuizTakers})`);

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                success: true,
                personality: result.personality,
                totalQuizTakers: totalQuizTakers
            }));
        } catch (error) {
            res.writeHead(400, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Invalid JSON' }));
        }
    });
}

function handleQuizResults(req, res, memberId) {
    const result = quizResults.find(r => r.memberId === memberId);

    if (result) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
            memberId: result.memberId,
            personality: result.personality,
            timestamp: result.timestamp
        }));
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Quiz result not found' }));
    }
}

function handleQuizStats(req, res) {
    // Calculate personality distribution
    const distribution = {};
    let total = 0;

    for (const [key, data] of Object.entries(mockData.personalities)) {
        distribution[key] = data.count;
        total += data.count;
    }

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({
        totalQuizTakers: totalQuizTakers,
        completionRate: mockData.quiz.completionRate,
        socialShares: mockData.quiz.socialShares,
        distribution: distribution,
        totalFromDistribution: total
    }));
}

const server = http.createServer((req, res) => {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');

    // Handle preflight
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return;
    }

    const url = req.url.split('?')[0]; // Remove query params

    // Quiz endpoints
    if (url === '/v1/quiz/submit' && req.method === 'POST') {
        handleQuizSubmit(req, res);
        return;
    }

    if (url === '/v1/quiz/stats' && req.method === 'GET') {
        handleQuizStats(req, res);
        console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${url} -> 200`);
        return;
    }

    // Handle /v1/quiz/results/:memberId
    if (url.startsWith('/v1/quiz/results/') && req.method === 'GET') {
        const memberId = url.replace('/v1/quiz/results/', '');
        handleQuizResults(req, res, memberId);
        console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${url} -> 200`);
        return;
    }

    // Existing loyalty endpoints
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

  Dashboard Metrics:
    GET  /v1/loyalty/kpis
    GET  /v1/loyalty/quiz-metrics
    GET  /v1/loyalty/personalities
    GET  /v1/loyalty/weekly-trends
    GET  /v1/loyalty/channel-performance
    GET  /v1/loyalty/store-engagement

  Coffee Personality Quiz:
    POST /v1/quiz/submit
    GET  /v1/quiz/results/:memberId
    GET  /v1/quiz/stats

  Health:
    GET  /health

Config:
  API_CONFIG.baseUrl = 'http://localhost:${PORT}/v1'

Press Ctrl+C to stop
========================================
`);
});
