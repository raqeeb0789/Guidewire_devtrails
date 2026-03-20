# 🛵 AI-Powered Parametric Insurance for Gig Workers in India

> Protecting the income of India's delivery partners from uncontrollable external disruptions — automatically, fairly, and instantly.

---

## 1. Project Overview

ShieldShift is a simple income protection system designed for gig workers in India, such as delivery partners and logistics workers.

In gig work, earnings can change suddenly due to things outside a worker’s control—like heavy rain, extreme heat, bad air quality, or local restrictions. The problem is, this income loss can’t be measured exactly in real time, and most workers don’t have any backup when it happens.

ShieldShift tackles this by using a different approach. Instead of asking users to file claims, the system watches real-world conditions like weather and public data. When certain conditions cross set limits, it automatically triggers a payout. This means workers don’t have to deal with paperwork or wait for approvals—they get support when they actually need it.

The system doesn’t try to be perfect. Even if it only detects some disruptions, it can still help reduce sudden drops in income. It’s designed in a way where working normally always earns more than relying on payouts, so there’s no reason to misuse it.

ShieldShift is also built to work independently without depending fully on any single platform, while still being ready to integrate in the future. Over time, as it gathers more data, it can improve how it predicts risks and manages payouts.

At its core, ShieldShift is about one thing—making sure that when unexpected disruptions happen, gig workers still have some level of financial support instead of being left with nothing.



> **Coverage Scope:** 
This platform is focused strictly on income protection.

It only provides support when workers face loss of earnings due to external disruptions such as weather conditions or similar events.

It does not cover:

Health-related expenses

Accidents or injuries

Life insurance

Vehicle damage or repairs

The goal is to stay simple and focused—helping gig workers manage income instability, not replacing traditional insurance.

---

## 2. Problem Statement

India’s delivery partners are a key part of the on-demand economy, but they operate without any reliable financial safety net.

When events like heavy rain, extreme pollution, or local restrictions occur, their ability to work drops immediately. In many cases, this leads to a significant cut in earnings within a short period of time.

Existing insurance options don’t solve this problem effectively. They are:

Too slow — claims can take days or even weeks to process

Too complicated — requiring forms, proof, and manual verification

Not built for gig work — no support for flexible, short-term income patterns or real-time disruptions

As a result, gig workers are left to handle sudden income drops on their own, with no quick or reliable support system in place.



**The result:** Workers absorb 100% of the financial shock from events entirely outside their control.

---

## 3. Solution Approach
ShieldShift uses a parametric income protection model built around the idea that income loss in gig work cannot be directly measured in real time. Instead of trying to calculate exact losses, the system infers disruption using reliable external signals and responds instantly.

The approach focuses on speed, simplicity, and practical accuracy—even partial detection is enough to reduce financial shocks for workers.

Core pillars:

Signal-based disruption detection
The system monitors external factors like weather conditions, air quality, and public alerts. When these signals cross defined thresholds, they indicate a likely drop in earning ability.

Weekly, flexible participation
Workers opt in on a weekly basis, matching the short and variable income cycles of gig work instead of long-term commitments.

Dynamic and location-aware pricing
Pricing is adjusted based on zone-level risk and historical disruption patterns, keeping it fair and sustainable.

Automatic payouts without claims
Once a trigger condition is met, payouts are initiated instantly—no forms, no proof, no delays.

Incentive-aligned design
The system ensures that regular work always earns more than payouts, discouraging misuse and aligning with natural behavior.

Controlled financial exposure
Payout caps and zone-level limits are applied to manage large-scale events and maintain system stability.

Continuous improvement through data
Over time, the system learns from past events and user patterns, improving detection accuracy and pricing efficiency.

This approach does not aim for perfect measurement. Instead, it provides fast and reliable support during disruptions, which is far more valuable than delayed or complex traditional systems.

## 4. Target Persona

Primary User: Gig Delivery Partner

Who they are:
A delivery worker operating on platforms like food delivery, e-commerce, or hyperlocal services

Age group:
Typically 18–35 years

Work style:
Works flexible hours, often 8–12 hours a day depending on demand
Income is variable and depends on number of orders completed

Income pattern:
Daily or weekly earnings with no fixed salary
Highly sensitive to external conditions like weather, demand, and local restrictions

Key challenges:

No financial backup during disruptions

Sudden drops in income due to factors beyond control

No access to fast, simple insurance-like support

Limited savings to handle unexpected situations

Behavior & mindset:

Focused on maximizing daily earnings

Prefers simple, quick solutions (no paperwork or delays)

Avoids complex financial products

Values instant and predictable support

What they need:
A lightweight, trustworthy system that provides quick financial relief during bad days, without affecting their regular work or requiring extra effort

## 5. Key Features

### AI Risk Assessment
The platform pulls real-time and historical data (weather patterns, AQI trends, zone-level disruption history) to build a risk profile for each worker's operating zone. This profile feeds directly into premium calculation.

### Dynamic Weekly Premium Calculation
Premiums are not fixed. Every Monday, the AI model recalculates the weekly premium based on:
- Forecasted weather risk for the worker's zone
- Historical disruption frequency in that area
- Worker's claim history and activity patterns

This keeps pricing fair — workers in low-risk zones pay less.

### Fraud Detection
The system runs automated checks on every claim:
- GPS location validation (was the worker actually in the disrupted zone?)
- Duplicate claim detection (same event, multiple accounts)
- Anomaly detection (unusual claim patterns flagged for review)

### Automated Claims (Parametric Triggers)
No claim forms. When a trigger threshold is crossed (e.g., rainfall ≥ 20mm in 24 hours), the system automatically initiates a claim for all active policyholders in that zone.

### Instant Payouts
Once a claim clears fraud checks, the payout is processed immediately to the worker's registered UPI/wallet (simulated via Razorpay test mode or UPI sandbox).

---

## 6. System Workflow

```
1. Worker registers → enters zone, delivery platform, average daily earnings
2. AI risk engine fetches weather forecast, AQI data, historical disruption data for the zone
3. Weekly premium is calculated and displayed (e.g., ₹59 for this week)
4. Worker subscribes → policy is active for 7 days
5. System monitors parametric triggers continuously via APIs
6. Trigger event occurs (e.g., AQI crosses 300 in worker's zone)
7. System auto-initiates claim for all active policyholders in that zone
8. Fraud detection layer validates: location match, no duplicates, no anomalies
9. Claim approved → instant payout sent to worker's UPI/wallet
10. Worker receives notification → weekly cycle resets next Monday
```

---

## 7. Weekly Pricing Model

Gig workers earn and spend week-to-week. A monthly premium doesn't fit their cash flow. Our model works like this:

| Component | Description |
|---|---|
| Base Premium | Calculated from zone's historical disruption frequency |
| Weather Risk Adjustment | +/- based on 7-day forecast (rain probability, heat index) |
| AQI Risk Adjustment | Higher premium if zone has poor air quality forecast |
| Worker History Discount | Lower premium for workers with no fraudulent claims |
| Final Weekly Premium | Typically ranges from ₹39 to ₹99/week |

**Example:**
- Ravi operates in Koramangala, Bengaluru
- Monsoon forecast shows 70% rain probability this week
- Base: ₹45 + Weather adjustment: ₹20 + No history discount: -₹10
- **Final premium this week: ₹55**

---

## 8. Parametric Triggers

These are the objective thresholds that automatically activate a claim. No manual reporting needed.

| Trigger Type | Threshold | Coverage Activated |
|---|---|---|
| Heavy Rainfall | ≥ 20mm in 24 hours in worker's zone | Yes |
| Extreme Heat | Heat index ≥ 45°C | Yes |
| Severe Air Pollution | AQI ≥ 300 (Very Poor category) | Yes |
| Flood Alert | Government/IMD flood warning issued for zone | Yes |
| Curfew / Section 144 | Official curfew declared in operating area | Yes |
| Local Strike / Bandh | Verified zone-level shutdown affecting deliveries | Yes |

> Triggers are validated using weather APIs, government alert feeds, and traffic data. Mock APIs are used for the prototype.

---

## 9. AI/ML Usage

| Where | What | How |
|---|---|---|
| Risk Assessment | Predict disruption probability for a zone | Classification model trained on historical weather + claim data |
| Dynamic Pricing | Set weekly premium per worker | Regression model using zone risk score, forecast data, worker profile |
| Fraud Detection | Flag suspicious claims | Anomaly detection (Isolation Forest / Autoencoder) on claim patterns |
| Location Validation | Verify worker was in disrupted zone | GPS trace analysis against trigger zone boundary |
| Claim Auto-Approval | Decide approve/hold/reject | Rule-based engine + ML confidence score threshold |

The models are retrained periodically as new claim outcomes and weather data accumulate.

---

## 10. Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React.js / Next.js (worker dashboard + admin panel) |
| Backend | Python / FastAPI or Node.js / Express |
| AI/ML | scikit-learn, XGBoost, TensorFlow (fraud detection) |
| Database | PostgreSQL (policies, claims) + Redis (session, trigger cache) |
| Weather API | OpenWeatherMap API (free tier / mock) |
| AQI API | AQICN API or mock data feed |
| Traffic/Alerts | Google Maps API mock or static dataset |
| Payments | Razorpay Test Mode / UPI Simulator |
| Hosting | AWS / GCP free tier or local Docker setup |
| Auth | JWT-based authentication |

---

## 11. Development Timeline (6 Weeks)

**Phase 1 — Ideation & Foundation (Weeks 1–2)**
- Finalize persona and disruption parameters
- Set up GitHub repo and project structure
- Define parametric triggers and weekly pricing logic
- Build basic UI wireframes and backend scaffolding

**Phase 2 — Automation & Protection (Weeks 3–4)**
- Worker registration and onboarding flow
- Policy creation with dynamic weekly premium calculation
- 3–5 automated parametric triggers using mock APIs
- Claims management module
- Basic AI risk model integration

**Phase 3 — Scale & Optimise (Weeks 5–6)**
- Advanced fraud detection (GPS spoofing, duplicate claims)
- Instant payout simulation via Razorpay test mode
- Worker dashboard (earnings protected, active coverage)
- Admin/insurer dashboard (loss ratios, predictive analytics)
- Final demo video and pitch deck preparation

---

## 12. Future Enhancements

- Real UPI/bank integration for live payouts
- Mobile app with push notifications and geofencing
- Expansion to e-commerce and grocery delivery personas
- Multi-language support (Hindi, Tamil, Telugu, Kannada)
- Regulatory compliance with IRDAI guidelines for parametric products
- Peer comparison and personalized risk coaching for workers
- Integration with delivery platform APIs for verified earnings data
- Add-on micro-products (device protection, hospitalization cash)

---

## 13. Conclusion

India's gig workers power millions of deliveries every day, yet they have no protection when the weather turns or a curfew is called. This platform changes that.

By combining parametric triggers, AI-driven pricing, and instant payouts into a simple weekly subscription, we give delivery partners a reliable income safety net that works automatically — so they can focus on riding, not worrying.

Simple. Fair. Instant. Built for the people who keep India moving.

---

## Repository Structure

```
├── frontend/          # React/Next.js worker and admin UI
├── backend/           # FastAPI/Express API server
├── ml-models/         # Risk assessment and fraud detection models
├── mock-apis/         # Simulated weather, AQI, traffic data feeds
├── docs/              # Architecture diagrams, API specs
└── README.md
```

---

*Built for the 6-Week AI Insurance Hackathon | Persona: Food Delivery Partners (Zomato/Swiggy)*
