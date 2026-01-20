# Loyalty Program Dashboard & Coffee Personality Quiz

## Quick Start

### Dashboard
1. Open `loyalty-program-dashboard.html` in any browser
2. No server or dependencies required - works offline
3. Uses Chart.js via CDN (needs internet for first load, then cached)

### Coffee Personality Quiz
1. Open `coffee-personality-quiz.html` in any browser
2. Works standalone (offline) or connects to mock API for stats
3. Mobile-first design, optimized for sharing

## Live Data Integration

The dashboard supports REST API integration with automatic refresh.

### API Configuration

Configure the API connection at the top of the `<script>` section:

```javascript
const API_CONFIG = {
    // Base URL for the loyalty program API
    baseUrl: 'https://api.basecamp-coffee.com/v1',

    // API endpoints
    endpoints: {
        kpis: '/loyalty/kpis',
        quiz: '/loyalty/quiz-metrics',
        personalities: '/loyalty/personalities',
        trends: '/loyalty/weekly-trends',
        channels: '/loyalty/channel-performance',
        stores: '/loyalty/store-engagement'
    },

    // Authentication (if required)
    apiKey: '',  // Set your API key here

    // Refresh interval in milliseconds (5 minutes = 300000)
    refreshInterval: 300000,

    // Request timeout in milliseconds
    timeout: 10000,

    // Enable/disable live data fetching
    enabled: true
};
```

### Expected API Response Format

Each endpoint should return JSON in these formats:

#### `/loyalty/kpis`
```json
{
    "daysRemaining": 47,
    "status": "building",
    "activeUserRate": { "current": 23, "baseline": 17, "target": 40 },
    "visitFrequency": { "current": 2.6, "baseline": 2.3, "target": 4.0 },
    "programNPS": { "current": 24, "baseline": 12, "target": 40 },
    "retention30Day": { "current": 38, "baseline": 31, "target": 60 }
}
```

#### `/loyalty/quiz-metrics`
```json
{
    "completions": 3847,
    "completionRate": 78,
    "socialShares": 612,
    "targetCompletions": 2000,
    "targetCompletionRate": 70,
    "targetShares": 500
}
```

#### `/loyalty/personalities`
```json
{
    "boldExplorer": { "count": 847, "percent": 22 },
    "smoothOperator": { "count": 731, "percent": 19 },
    "sweetEscape": { "count": 808, "percent": 21 },
    "earlyRiser": { "count": 654, "percent": 17 },
    "cozyRegular": { "count": 807, "percent": 21 }
}
```

#### `/loyalty/weekly-trends`
```json
{
    "labels": ["Baseline", "Week 1", "Week 2", "Week 3", "Week 4"],
    "actual": [17, 19, 21, 23, null],
    "projected": [17, 18, 22, 26, 30]
}
```

#### `/loyalty/channel-performance`
```json
{
    "pushOpenRate": 34,
    "emailOpenRate": 28,
    "qrScans": 1247,
    "socialReferrals": 423
}
```

#### `/loyalty/store-engagement`
```json
{
    "avgQuizMentions": 4.2,
    "topStore": "Capitol Hill",
    "storesHittingTarget": 38,
    "totalStores": 45,
    "baristaFeedback": 4.1
}
```

### Connection Status Indicator

The dashboard shows real-time connection status:
- **Live** (green): Successfully connected to API
- **Offline** (gray): API disabled or not configured
- **Updating...** (yellow): Fetching new data
- **Error** (red): API request failed

### Auto-Refresh

When `API_CONFIG.enabled` is `true`, the dashboard automatically refreshes every 5 minutes (configurable via `refreshInterval`).

Click the **Refresh** button for manual updates.

### Error Handling

If the API is unavailable:
1. Dashboard displays last successfully fetched data
2. Connection indicator shows error status
3. Console logs detailed error messages
4. Retry continues on next refresh interval

### Disabling Live Data

Set `API_CONFIG.enabled = false` to use static/default data instead.

---

## Manual Data Updates

If not using the API, update the `defaultData` object directly:

### Main KPIs

```javascript
kpis: {
    activeUserRate: { current: 23, baseline: 17, target: 40 },
    visitFrequency: { current: 2.6, baseline: 2.3, target: 4.0 },
    programNPS: { current: 24, baseline: 12, target: 40 },
    retention30Day: { current: 38, baseline: 31, target: 60 }
}
```

- `current`: Today's value
- `baseline`: Starting value (before quiz launch)
- `target`: 3-month goal

### Weekly Trend

```javascript
weeklyTrend: {
    labels: ["Baseline", "Week 1", "Week 2", "Week 3", "Week 4"],
    actual: [17, 19, 21, 23, null],  // null for future weeks
    projected: [17, 18, 22, 26, 30]
}
```

Add new weeks by extending the arrays. Use `null` for weeks that haven't happened yet.

### Status Banner

```javascript
status: "building"  // Options: "building", "on-track", "at-risk"
```

- `building`: Yellow - "Early Momentum Building"
- `on-track`: Green - "On Track"
- `at-risk`: Red - "At Risk"

---

## For Leadership Meetings

The dashboard is designed to be shown directly in browser or projected. Key sections:

1. **Status banner** - Quick read on overall health
2. **Turnaround KPIs** - The four metrics leadership cares about
3. **Progress chart** - Visual showing balanced vs unbalanced progress
4. **Quiz performance** - Proof the intervention is working

---

## Sample API Server (Node.js)

Here's a minimal Express server to serve dashboard data:

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Sample data - replace with your database queries
const dashboardData = {
    kpis: {
        daysRemaining: 47,
        status: "building",
        activeUserRate: { current: 23, baseline: 17, target: 40 },
        visitFrequency: { current: 2.6, baseline: 2.3, target: 4.0 },
        programNPS: { current: 24, baseline: 12, target: 40 },
        retention30Day: { current: 38, baseline: 31, target: 60 }
    },
    quiz: {
        completions: 3847,
        completionRate: 78,
        socialShares: 612,
        targetCompletions: 2000,
        targetCompletionRate: 70,
        targetShares: 500
    },
    // ... other data
};

app.get('/v1/loyalty/kpis', (req, res) => res.json(dashboardData.kpis));
app.get('/v1/loyalty/quiz-metrics', (req, res) => res.json(dashboardData.quiz));
// ... other endpoints

app.listen(3000, () => console.log('Dashboard API running on port 3000'));
```

---

## Customization

### Colors
- Green: `#10b981` (on track)
- Yellow: `#f59e0b` (building/caution)
- Red: `#ef4444` (at risk)

### Adding New Metrics
1. Add API endpoint to `API_CONFIG.endpoints`
2. Update `transformApiResponse()` to handle new data
3. Add UI elements in HTML
4. Update relevant `update*()` functions

---

## Browser Support

Tested in:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

Mobile responsive - works on tablets for on-the-go updates.

---

## Coffee Personality Quiz

The quiz helps Basecamp Rewards members discover their coffee personality, driving engagement and personalization.

### Quiz Flow

```
[Intro] → [Q1] → [Q2] → [Q3] → [Q4] → [Q5] → [Results]
```

### Personality Types

| Personality | Icon | Tagline |
|-------------|------|---------|
| Bold Explorer | 🧭 | "Life's too short for boring coffee." |
| Smooth Operator | ☕ | "Refined taste, effortless style." |
| Sweet Escape | 🧁 | "Coffee is a treat, not a chore." |
| Early Riser | ⚡ | "First in, fully charged." |
| Cozy Regular | 🏠 | "Your local, your people, your place." |

### Quiz API Endpoints

#### Submit Quiz Results
```
POST /v1/quiz/submit
```

Request:
```json
{
  "memberId": "anonymous-1705765432123",
  "personality": "boldExplorer",
  "answers": [0, 2, 1, 0, 0],
  "timestamp": "2026-01-20T10:30:00.000Z"
}
```

Response:
```json
{
  "success": true,
  "personality": "boldExplorer",
  "totalQuizTakers": 4524
}
```

#### Get Member's Results
```
GET /v1/quiz/results/:memberId
```

Response:
```json
{
  "memberId": "anonymous-1705765432123",
  "personality": "boldExplorer",
  "timestamp": "2026-01-20T10:30:00.000Z"
}
```

#### Get Quiz Statistics
```
GET /v1/quiz/stats
```

Response:
```json
{
  "totalQuizTakers": 4524,
  "completionRate": 79,
  "socialShares": 847,
  "distribution": {
    "boldExplorer": 995,
    "smoothOperator": 859,
    "sweetEscape": 950,
    "earlyRiser": 769,
    "cozyRegular": 950
  }
}
```

### Scoring Logic

- Each question has 5 answers, each mapping to one personality
- Answering adds 1 point to the corresponding personality
- Highest score wins
- Tie-breaker: Question 4 (flavor preference) determines winner

### Share Functionality

Users can share their results via:
- Copy to clipboard
- Twitter/X
- Facebook

Share text format:
```
I'm a Bold Explorer! 🧭 "Life's too short for boring coffee."
Discover your coffee personality at Basecamp Rewards.
```

### Running with Mock API

1. Start the mock server:
   ```bash
   node mock-api-server.js
   ```

2. Open `coffee-personality-quiz.html` in your browser

3. Complete the quiz - results will be submitted to the API

4. Check server logs for submission confirmations
