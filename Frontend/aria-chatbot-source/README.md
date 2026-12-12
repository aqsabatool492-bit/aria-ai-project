# Aria — AI Chatbot Using Dialogflow

A service-query chatbot web app: conversational AI with custom intents, entities,
contexts, fallback handling and real-time chat — plus a full admin console.

## Stack
React 18 · Vite · Tailwind CSS · React Router v6 · Axios · Recharts · Lucide React · Framer Motion

## Run

```bash
cd app
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
```

## Demo logins

| Portal | Email | Password |
|---|---|---|
| User | `maya@aria.ai` | any password |
| Admin | `riya.kapoor@aria.ai` | any password |

The login screen has one-click "Demo user" / "Demo admin" buttons. Auth is
mock (localStorage) — any password is accepted for a known email.

## Modules

**User portal** (`/app`)
- U1 Dashboard, Profile — personalized stats, activity, settings
- U2 Chatbot — intent matching, entity extraction, context chips, typing
  indicator, quick replies, fallback → ticket escalation
- U3 Service Directory, Service Details — filters, search, recommendations, FAQs
- U4 Tickets, Create Ticket, Ticket Details — tracking IDs, priority, status timeline
- U5 Chat History, Conversation Details — searchable transcripts, saved chats
- U6 Feedback, My Feedback — ratings, reports, suggestions, resolution reviews

**Admin portal** (`/admin`)
- A1 Dashboard — KPIs, usage trends, resolution rate, fallback trend
- A2 User List, User Details, Roles — records, activation, permission matrix
- A3 Service Categories, FAQs, Content Editor — publishing, outdated flags
- A4 Intent Manager, Entity Manager, Training & Fallback — training phrases,
  response mappings, contexts, knowledge-gap detection, agent config
- A5 Ticket Queue, Ticket Details, Conversation Monitor — assign, escalate, resolve
- A6 Reports, Feedback Analysis, Audit Logs — performance reports, audit trail

## Advanced features (visible in the UI)
1. **Context-aware conversations** — live context chips in the chatbot; context
   in/out per intent in the Intent Manager.
2. **Intelligent fallback** — fallback intent, confidence scoring, escalation to ticket.
3. **Query resolution tracking** — ticket workflow with status timeline and SLA.
4. **Knowledge gap identification** — fallback analytics grouped by missing topic.
5. **Admin audit trail** — audit log table with trigger-style entries and severity.

## Structure
```
app/
  src/
    components/   layouts, animated background, UI kit, toasts
    context/      AppContext (auth, toasts, tickets, feedback)
    data/         mock.js — all demo data
    pages/
      auth/       Login, Register, ForgotPassword
      user/       12 user pages
      admin/      14 admin pages
    App.jsx       routes + guards
    main.jsx      entry
```

All data is mock and lives in `src/data/mock.js`; swap the functions there for
real Axios calls to your backend / Dialogflow agent.
