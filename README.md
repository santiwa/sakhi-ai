🥗 **Sakhi — AI Nutrition Recommendation Engine**

**Overview**

Sakhi is an AI-powered nutrition recommendation system that generates personalized meal suggestions based on user preferences, dietary restrictions, and health goals.
The system combines rule-based safety logic with LLM-powered reasoning to ensure recommendations are both relevant and safe.

**Problem**

Most nutrition apps give generic recommendations, ignore dietary restrictions, lack explainability and can generate unsafe suggestions. Sakhi aims to solve this by combining structured inputs with intelligent reasoning.

**Solution**

Sakhi uses a 2-layer architecture:
1. Rule-Based Layer (Deterministic) 
Captures structured user inputs such as dietary preferences, allergies, goals (weight loss, muscle gain, etc.) and applies 
safety guardrails, filtering logic, to ensure no harmful or irrelevant recommendations are generated.
2. AI Reasoning Layer (LLM)
Generates meal suggestions and explanations, also adds personalization and contextual understanding.

**Tech Stack**

Frontend: Next.js (via v0 by Vercel)
Styling: Tailwind CSS
Analytics: PostHog
AI Layer: LLM APIs (OpenAI)

**Key Features**

1. Personalized meal recommendations
2. Allergy-aware filtering
3. Snack tagging & selection logic
4. Explainable AI outputs
5. User journey tracking via analytics

**Product Thinking**

This project focuses on the designing of safe AI systems, by balancing deterministic logic vs generative AI, and improving user trust via guardrails. Tracking early funnel metrics to understand user adoption and retention (onboarding → recommendation → selection)

Example Funnel (from PostHog)
Users onboarded: 30
Viewed meal suggestions: 26 (86.7%)
Viewed meal details: 21 (70%)
Proceeded to selection: 18
Live PostHog Dashboard: https://eu.posthog.com/project/130629/dashboard/537187?query_filters=%7B%22date_from%22%3A%22-30d%22%2C%22date_to%22%3Anull%2C%22explicitDate%22%3Afalse%7D%20

**Local Setup**
git clone https://github.com/YOUR_USERNAME/sakhi-ai.git
cd sakhi-ai
npm install
npm run dev

Environment Variables

Create a ".env.local file:"
And paste your open api key in OPENAI_API_KEY
OPENAI_API_KEY=your_api_key_here

**Future Improvements**

The prototype lacks Db which hinders further personalization. If I had to start all over I would recommend making these additions:
1. Add user feedback loop (RLHF-style tuning)
2. Improve nutrition scoring logic
3. Add weekly meal planning
4. Integrate real-time dietary databases

**Live Demo**

[(Add your Vercel link here)](https://v0-nourish-you-sakhi-app.vercel.app/)

🙌 **Why I Built This**

I built Sakhi to explore how AI systems can be made safe, explainable, and actually useful in real-world decision making. This project reflects my interest in building AI-first products with strong product thinking. 

***First of the many to come!***
