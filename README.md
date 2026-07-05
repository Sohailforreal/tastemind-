# TasteMind 🍽️ — A Restaurant That Remembers You

**Built for:** WeMakeDevs "The Hangover Part AI: Where's My Context?" Hackathon (powered by Cognee)
**AI assistance disclosure:** This project was built with the help of Claude (Anthropic) as a coding assistant, used for planning, debugging, and writing code throughout development, per hackathon rule 8.

---

## The Problem

Restaurant chatbots and ordering assistants are stateless — every conversation starts from zero. If you tell a bot "I'm allergic to peanuts" today, it has completely forgotten that by your next visit. This is annoying at best, and unsafe at worst, for anyone managing food allergies or health-related dietary restrictions. Users are forced to repeat critical health information over and over, and there's no assistant that actually *remembers you* across sessions.

## The Solution


## New Video Link (my form video was not working... pls see this one) /i have changed only this after 12am, nothing else 
https://youtu.be/j9LnfTFskBk?si=Wo4eKnOAZgDxab6t

**TasteMind** is a full restaurant website with an AI chat assistant built directly into it. The assistant uses **Cognee** as a persistent memory layer, so it:

- **Remembers** allergies, diet preferences, and health-related facts a user shares in conversation
- **Recalls** those facts automatically in future sessions — even after logging out and back in, or on a completely different day
- **Recommends** dishes from the menu that are safe and relevant to that specific user, without them repeating themselves
- Keeps every user's memory **completely isolated and private** from every other user

This isn't just a RAG chatbot with a database — it's genuinely long-term, cross-session memory tied to each authenticated user.

---

## How Cognee Powers This (Memory Lifecycle Usage)

Cognee is the core of this project, not a bolt-on feature. We use its memory lifecycle as follows:

| Cognee Function | How We Use It |
|---|---|
| **`remember()`** | Whenever a user states a personal fact (e.g. "I'm allergic to peanuts"), our backend detects this via an LLM classification step and calls `cognee.remember()`, storing it under a `dataset_name` unique to that user's account ID. |
| **`recall()`** | When a user asks a question (e.g. "What should I eat today?"), we call `cognee.recall()` scoped to that same user's dataset, pulling back their stored facts as graph-completion context. |
| **Hybrid graph + vector memory** | Cognee automatically builds a knowledge graph from stored facts (e.g. linking `User → has_allergy → Peanuts`), which lets recall reason over relationships, not just keyword-match text. |
| **Per-user isolation** | `ENABLE_BACKEND_ACCESS_CONTROL=true` combined with per-user `dataset_name` scoping ensures User A's health data is never visible to User B — verified through direct multi-user testing. |

Every dish recommendation the assistant makes is grounded in facts actually retrieved from Cognee's memory for that specific logged-in user — not guessed or hallucinated.

---

## Tech Stack

- **Frontend:** React (Vite) + Tailwind CSS
- **Backend:** Node.js + Express + MongoDB (users, auth, menu data)
- **Memory layer:** Cognee (Python), run as a dedicated FastAPI microservice
- **LLM:** Groq (Llama 3.3 70B) for chat responses and fact classification
- **Embeddings:** fastembed (local, no external API dependency)
- **Auth:** JWT-based login/signup

### Why a separate Python microservice?
Cognee's SDK is Python-native. Since our main app is MERN, we run Cognee inside a small FastAPI service that exposes `/remember` and `/recall` endpoints. Express calls this service over HTTP whenever memory operations are needed — keeping the MERN stack intact while still using Cognee's full native API.

---

## Architecture

```
┌─────────────┐      ┌──────────────────┐      ┌─────────────────────┐
│   React      │─────▶│   Express API     │─────▶│  Python + Cognee     │
│  (Chat UI)   │      │  (Node/MongoDB)   │      │  (FastAPI service)   │
└─────────────┘      └──────────────────┘      └─────────────────────┘
                              │                            │
                              ▼                            ▼
                      ┌───────────────┐          ┌──────────────────────┐
                      │   MongoDB      │          │ Cognee Memory Store   │
                      │ (users, menu)  │          │ (graph + vector DB)   │
                      └───────────────┘          └──────────────────────┘
                              │
                              ▼
                      ┌───────────────┐
                      │  Groq LLM API  │
                      │ (chat replies) │
                      └───────────────┘
```

**Flow for a typical interaction:**
1. User (logged in via JWT) sends a chat message from the React widget
2. Express receives it, asks the LLM: "is this a personal fact to remember?"
3. If yes → Express calls the Cognee microservice's `/remember` endpoint, scoped to that user's ID
4. If it's a question → Express calls `/recall`, retrieves relevant stored facts, then asks the LLM to generate a grounded, honest reply using **only** those facts
5. React displays the reply in a chat-bubble UI with a typing indicator

---

## Key Features Demonstrated

- ✅ Full restaurant website (Home, Menu with filterable categories, About, Contact/Reservation, Login/Signup)
- ✅ AI chat widget embedded on every page
- ✅ Persistent memory across sessions — tell the bot once, it remembers forever
- ✅ Verified per-user data isolation (User A's allergies never leak to User B)
- ✅ Grounded responses — the assistant explicitly avoids inventing facts not present in memory
- ✅ Clean, branded chat UI with quick-reply suggestions and typing indicators

---

## Safety Note

Dish suggestions from the assistant are **preference-based, not medical advice**. Users with serious allergies should always confirm ingredients with restaurant staff directly.

---

## Team

- CtrlAltElite

