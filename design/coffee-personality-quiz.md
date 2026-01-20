# Coffee Personality Quiz Design

## Design Principles

Based on customer feedback and Basecamp's brand voice:

1. **Warm, not clinical** - Questions feel like a conversation, not a survey
2. **Quick** - 5 questions, under 60 seconds (current app sessions average 23 seconds)
3. **Coffee-adjacent** - Not all questions about coffee directly; lifestyle questions reveal preferences
4. **Shareable results** - Personalities are specific enough to feel personal, broad enough to discuss
5. **Actionable** - Every personality connects to real drinks and experiences

---

## The Five Coffee Personalities

### 1. The Bold Explorer
**Tagline:** "Life's too short for boring coffee."

**Profile:** You're curious, adventurous, and always looking for the next great discovery. You'd rather try something new and be surprised than stick to the safe choice. In coffee and in life, you chase intensity and memorable moments.

**Coffee traits:** Dark roasts, single origins, espresso-forward drinks, seasonal specials
**Likely orders:** Double espresso, dark roast pour-over, seasonal limited releases
**Discovery angle:** "You'll love trying our rotating single origins and barista experiments"

---

### 2. The Smooth Operator
**Tagline:** "Why rush? Good things take time."

**Profile:** You appreciate craftsmanship and consistency. You know what you like, and you like it done well. For you, coffee is a ritual—a moment of calm in a busy world. You're the person friends come to for reliable recommendations.

**Coffee traits:** Medium roasts, balanced flavors, classic preparations
**Likely orders:** Latte, cappuccino, medium roast drip, cold brew
**Discovery angle:** "Our baristas can dial in your perfect version of the classics"

---

### 3. The Sweet Escape
**Tagline:** "Coffee should spark joy."

**Profile:** You believe life needs more moments of delight. Coffee isn't just fuel—it's a treat, a reward, a little happiness in a cup. You're not apologizing for wanting something delicious. You're here for the experience.

**Coffee traits:** Flavored drinks, specialty lattes, seasonal favorites, mochas
**Likely orders:** Vanilla latte, mocha, seasonal specials, honey oat milk creations
**Discovery angle:** "Wait until you see our secret menu and seasonal flavor drops"

---

### 4. The Early Riser
**Tagline:** "Efficient. Consistent. Caffeinated."

**Profile:** You're practical and purposeful. Coffee is essential infrastructure—you need it to work, and you need it fast. You've got places to be, things to do, and zero patience for fussy drinks. Respect.

**Coffee traits:** High-caffeine, quick service, no-nonsense preparations
**Likely orders:** Large drip coffee, red-eye, cold brew, Americano
**Discovery angle:** "Mobile order ahead + our high-octane options = your new morning hack"

---

### 5. The Cozy Regular
**Tagline:** "This is my place."

**Profile:** For you, the coffee shop is a second home. It's where you work, meet friends, read, or just exist peacefully. The drink matters, but the atmosphere matters more. You're not just a customer—you're part of the community.

**Coffee traits:** Comfort drinks, whatever matches the mood, drinks meant to be lingered over
**Likely orders:** House blend, chai latte, whatever the barista recommends today
**Discovery angle:** "Ask about our community events and barista's current favorites"

---

## Quiz Questions

**Intro screen:**
> "Let's find your coffee personality. 5 quick questions, no wrong answers—just you."

---

### Question 1: The Morning Scenario
**"Your alarm goes off. What's your first thought?"**

| Answer | Points toward |
|--------|---------------|
| "What adventure does today hold?" | Bold Explorer |
| "Time for my morning ritual" | Smooth Operator |
| "Ugh... but coffee will fix this" | Early Riser |
| "Five more minutes won't hurt" | Sweet Escape |
| "Wonder what's happening at my usual spot" | Cozy Regular |

---

### Question 2: The Menu Dilemma
**"You're at a new coffee shop. You..."**

| Answer | Points toward |
|--------|---------------|
| "Ask what's unique here—surprise me" | Bold Explorer |
| "Order my go-to, done right" | Smooth Operator |
| "Find the most indulgent thing on the menu" | Sweet Escape |
| "Whatever has the most caffeine, fastest" | Early Riser |
| "Chat with the barista for a recommendation" | Cozy Regular |

---

### Question 3: The Weekend Vibe
**"Your ideal Saturday morning looks like..."**

| Answer | Points toward |
|--------|---------------|
| "Exploring somewhere I've never been" | Bold Explorer |
| "A slow breakfast with a perfectly made cup" | Smooth Operator |
| "Treating myself—I earned this" | Sweet Escape |
| "Getting stuff done while everyone else sleeps" | Early Riser |
| "Posted up at my favorite spot with a book" | Cozy Regular |

---

### Question 4: The Flavor Lens
**"When it comes to flavor, you lean toward..."**

| Answer | Points toward |
|--------|---------------|
| "Intense and complex—make me think" | Bold Explorer |
| "Balanced and smooth—classic for a reason" | Smooth Operator |
| "Sweet and comforting—life's too short" | Sweet Escape |
| "Strong and effective—flavor is secondary" | Early Riser |
| "Familiar and warm—like a hug in a cup" | Cozy Regular |

---

### Question 5: The Coffee Shop Role
**"At your local coffee shop, you're most likely to be..."**

| Answer | Points toward |
|--------|---------------|
| "Trying whatever's new on the menu" | Bold Explorer |
| "Perfecting my usual order over time" | Smooth Operator |
| "Making my coffee a whole moment" | Sweet Escape |
| "In and out—places to be" | Early Riser |
| "On a first-name basis with the baristas" | Cozy Regular |

---

## Scoring Logic

- Each answer adds 1 point to its personality type
- Highest score wins
- Ties: Use Q4 (flavor) as tiebreaker—it's most directly coffee-related
- Store results in member profile for personalization

---

## Results Experience

### Results Screen Elements

1. **Personality name + tagline** (large, shareable)
2. **2-3 sentence description** (personal, warm)
3. **"Your drinks" section** - 3 recommended drinks based on personality
4. **"Your next discovery"** - One specific suggestion to try on next visit
5. **Share button** - "What's your coffee personality?" with link
6. **Badge** - Personality icon added to app profile

### Sample Result (Bold Explorer)

> **You're a Bold Explorer**
> *"Life's too short for boring coffee."*
>
> You're the one who asks "what's new?" before looking at the menu. You'd rather be surprised than safe, and you appreciate coffee that makes you stop and think. We like that about you.
>
> **Your drinks:**
> - Double espresso
> - Dark roast pour-over
> - Whatever single origin just dropped
>
> **Your next discovery:**
> Ask your barista about this month's limited release—it was made for explorers like you.
>
> [Share your personality] [View your profile]

---

## Shareability Features

### Social Share Card
- Personality name + tagline
- Basecamp branding (subtle)
- "Take the quiz: [link]"
- Optimized for Instagram Stories, Twitter, iMessage

### In-App Features
- Personality badge on profile
- "Compare personalities" with friends
- Leaderboard: "Bold Explorers at your Basecamp this week: 47"

---

## Integration with Loyalty Program

### Immediate Benefits
- **Personalized recommendations** in app based on personality
- **Personality-specific challenges:** "Bold Explorers: Try 3 single origins this month → bonus points"
- **Birthday rewards** tailored to personality type

### Ongoing Engagement
- **Seasonal personality drops:** "What's your Fall Coffee Personality?" (retake option)
- **Personality milestones:** "You've tried 10 Bold Explorer drinks—here's an exclusive"
- **Barista visibility:** Staff can see member personality to personalize interaction

---

## Success Metrics

| Metric | Current | Target | How Quiz Helps |
|--------|---------|--------|----------------|
| Active users | 17% | 40% | Quiz creates reason to open app, share, return |
| Visit frequency | 2.3x/mo | 4x/mo | Personality challenges drive visits |
| Program NPS | 12 | 40+ | Members feel seen, not transacted |
| 30-day retention | 31% | 60% | Personalized experience creates stickiness |

---

## Implementation Notes

### Phase 1: Launch
- Quiz available to all existing members
- Push notification: "Discover your coffee personality"
- In-store signage: QR code to quiz
- Barista talking point: "Have you taken the coffee personality quiz yet?"

### Phase 2: Iteration (Week 2-4)
- A/B test question variations
- Monitor personality distribution (should be roughly even)
- Gather feedback on drink recommendations accuracy

### Phase 3: Deepen (Month 2+)
- Personality-specific promotions
- Community features ("Meet other Bold Explorers")
- Seasonal quiz refreshes
