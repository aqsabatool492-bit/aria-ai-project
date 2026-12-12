// Central mock data for the AI Chatbot (Dialogflow) semester project.
// Everything is realistic and demo-ready.

export const currentUser = {
  id: 'USR-1042',
  name: 'Aanya Sharma',
  email: 'aanya.sharma@example.com',
  phone: '+1 (415) 555-0142',
  role: 'user',
  plan: 'Premium',
  avatar: 'AS',
  joined: '2026-02-14',
  location: 'San Francisco, CA',
  bio: 'Product designer exploring conversational AI for everyday service queries.',
  timezone: 'America/Los_Angeles',
  language: 'English (US)',
  emailVerified: true,
  twoFactor: true,
  notifications: { email: true, push: true, weekly: false },
};

export const adminUser = {
  id: 'ADM-001',
  name: 'Riya Kapoor',
  email: 'riya.kapoor@aria.ai',
  role: 'admin',
  title: 'Platform Administrator',
  avatar: 'RK',
};

export const categories = [
  { id: 'billing', name: 'Billing & Payments', icon: 'CreditCard', color: 'blush', count: 24, desc: 'Invoices, refunds, payment methods and subscription charges.' },
  { id: 'account', name: 'Account & Access', icon: 'UserCog', color: 'plum', count: 18, desc: 'Login, password resets, profile and security settings.' },
  { id: 'technical', name: 'Technical Support', icon: 'Wrench', color: 'sky', count: 31, desc: 'App errors, integrations, API and connectivity issues.' },
  { id: 'orders', name: 'Orders & Delivery', icon: 'Package', color: 'amber', count: 15, desc: 'Order status, shipping, returns and replacements.' },
  { id: 'product', name: 'Product Information', icon: 'Sparkles', color: 'emerald', count: 22, desc: 'Features, plans, compatibility and how-to guides.' },
  { id: 'policy', name: 'Policies & Legal', icon: 'ShieldCheck', color: 'violet', count: 9, desc: 'Privacy, terms, data handling and compliance.' },
];

export const services = [
  {
    id: 'SVC-101', name: 'Refund Request', category: 'billing', icon: 'RotateCcw',
    tagline: 'Get your money back, quickly and painlessly.',
    desc: 'Request a refund for a duplicate charge, cancelled order or an unused subscription within 30 days of purchase.',
    popularity: 96, rating: 4.8, avgTime: '2 min', status: 'active',
    tags: ['refund', 'money back', 'duplicate charge', 'billing'],
    steps: ['Open the Billing page and locate the charge.', 'Select “Request refund” next to the transaction.', 'Choose a reason and confirm — Aria files it instantly.', 'Track the refund status in your dashboard.'],
    faqs: [
      { q: 'How long do refunds take?', a: 'Most refunds are processed within 5–7 business days back to your original payment method.' },
      { q: 'Can I refund a partial month?', a: 'Yes — prorated refunds are available for annual plans cancelled within 30 days.' },
    ],
  },
  {
    id: 'SVC-102', name: 'Password Reset', category: 'account', icon: 'KeyRound',
    tagline: 'Locked out? Back in, in under a minute.',
    desc: 'Reset a forgotten password, unlock a locked account or update your security credentials securely.',
    popularity: 91, rating: 4.9, avgTime: '1 min', status: 'active',
    tags: ['password', 'login', 'locked', 'reset', 'security'],
    steps: ['Go to the login screen and tap “Forgot password”.', 'Enter your registered email address.', 'Check your inbox for a secure reset link.', 'Set a new password and sign back in.'],
    faqs: [
      { q: 'I did not receive the reset email.', a: 'Check spam, then confirm the email matches your account. You can resend after 60 seconds.' },
      { q: 'Can I reset via SMS?', a: 'Yes, if a phone number is verified on your account, choose “Send code by SMS”.' },
    ],
  },
  {
    id: 'SVC-103', name: 'Order Tracking', category: 'orders', icon: 'Truck',
    tagline: 'Know exactly where your order is.',
    desc: 'Track a shipment in real time, get delivery estimates and manage delivery preferences.',
    popularity: 88, rating: 4.6, avgTime: '30 sec', status: 'active',
    tags: ['order', 'tracking', 'shipping', 'delivery', 'where is my order'],
    steps: ['Open Orders from your dashboard.', 'Select the order you want to track.', 'View live carrier status and ETA.', 'Update delivery instructions if needed.'],
    faqs: [
      { q: 'My tracking has not updated in 2 days.', a: 'Carriers sometimes batch scans. If there is no movement after 48h, Aria can open a carrier trace.' },
      { q: 'Can I change the delivery address?', a: 'Yes, until the order is out for delivery — use “Edit delivery” on the order page.' },
    ],
  },
  {
    id: 'SVC-104', name: 'Subscription Management', category: 'billing', icon: 'Repeat',
    tagline: 'Upgrade, downgrade or pause — on your terms.',
    desc: 'Change your plan, pause billing, update payment methods or cancel a subscription.',
    popularity: 84, rating: 4.5, avgTime: '2 min', status: 'active',
    tags: ['subscription', 'plan', 'upgrade', 'cancel', 'pause'],
    steps: ['Go to Settings → Subscription.', 'Choose a new plan or pause option.', 'Review prorated charges.', 'Confirm the change.'],
    faqs: [
      { q: 'Do I lose data if I downgrade?', a: 'No — your data is retained for 90 days on a downgraded plan.' },
      { q: 'Can I pause instead of cancel?', a: 'Yes, pause for up to 3 months and keep your account and data intact.' },
    ],
  },
  {
    id: 'SVC-105', name: 'API & Integration Help', category: 'technical', icon: 'Plug',
    tagline: 'Connect Aria to the tools you already love.',
    desc: 'Set up API keys, webhooks and third-party integrations, and troubleshoot connection errors.',
    popularity: 79, rating: 4.4, avgTime: '5 min', status: 'active',
    tags: ['api', 'integration', 'webhook', 'error', 'connect'],
    steps: ['Open Developer → API Keys.', 'Generate a scoped key.', 'Add the webhook endpoint.', 'Run the built-in connection test.'],
    faqs: [
      { q: 'What is the rate limit?', a: 'Free tier: 60 req/min. Pro: 600 req/min. Enterprise: custom.' },
      { q: 'Why is my webhook failing?', a: 'Most failures are TLS or 4xx responses — check the delivery log for the exact error.' },
    ],
  },
  {
    id: 'SVC-106', name: 'Account Security', category: 'account', icon: 'ShieldCheck',
    tagline: 'Keep your account fortress-strong.',
    desc: 'Enable two-factor authentication, review active sessions and manage trusted devices.',
    popularity: 76, rating: 4.7, avgTime: '3 min', status: 'active',
    tags: ['security', '2fa', 'sessions', 'devices', 'privacy'],
    steps: ['Go to Settings → Security.', 'Enable two-factor authentication.', 'Review and revoke unknown sessions.', 'Save recovery codes.'],
    faqs: [
      { q: 'Which 2FA methods are supported?', a: 'Authenticator apps (TOTP), SMS and hardware security keys.' },
      { q: 'I lost my 2FA device.', a: 'Use a saved recovery code, or contact support with identity verification.' },
    ],
  },
  {
    id: 'SVC-107', name: 'Plan & Pricing Guide', category: 'product', icon: 'BadgeDollarSign',
    tagline: 'Find the plan that fits your world.',
    desc: 'Compare plans, understand feature limits and find the best value for your usage.',
    popularity: 72, rating: 4.3, avgTime: '2 min', status: 'active',
    tags: ['pricing', 'plans', 'features', 'compare', 'cost'],
    steps: ['Open the Pricing page.', 'Compare features side by side.', 'Use the usage calculator.', 'Pick a plan and start a trial.'],
    faqs: [
      { q: 'Is there a free trial?', a: 'Yes — 14 days on any paid plan, no card required.' },
      { q: 'Do you offer student discounts?', a: 'Yes, 40% off with a valid student email.' },
    ],
  },
  {
    id: 'SVC-108', name: 'Data & Privacy Requests', category: 'policy', icon: 'FileLock2',
    tagline: 'Your data, your control.',
    desc: 'Export your data, request deletion or review how your information is handled.',
    popularity: 64, rating: 4.6, avgTime: '4 min', status: 'active',
    tags: ['privacy', 'gdpr', 'export', 'delete', 'data'],
    steps: ['Go to Settings → Privacy.', 'Choose export or deletion.', 'Verify your identity.', 'Receive a confirmation email.'],
    faqs: [
      { q: 'How long does a data export take?', a: 'Exports are prepared within 24 hours and delivered as a secure download link.' },
      { q: 'Is deletion permanent?', a: 'Yes, after a 30-day grace period all personal data is permanently erased.' },
    ],
  },
  {
    id: 'SVC-109', name: 'Returns & Replacements', category: 'orders', icon: 'Undo2',
    tagline: 'Changed your mind? No problem.',
    desc: 'Start a return, print a label or request a replacement for a damaged item.',
    popularity: 68, rating: 4.2, avgTime: '3 min', status: 'active',
    tags: ['return', 'replacement', 'damaged', 'label', 'exchange'],
    steps: ['Open Orders and select the item.', 'Choose “Return or replace”.', 'Pick a reason and print the label.', 'Drop off at any carrier point.'],
    faqs: [
      { q: 'Is return shipping free?', a: 'Free for damaged or incorrect items; a small fee applies for change-of-mind returns.' },
      { q: 'When is my replacement shipped?', a: 'Replacements ship as soon as the carrier scans your return package.' },
    ],
  },
  {
    id: 'SVC-110', name: 'App Troubleshooting', category: 'technical', icon: 'Bug',
    tagline: 'Squash bugs before they squash you.',
    desc: 'Fix crashes, loading errors, sync issues and performance problems in the app.',
    popularity: 81, rating: 4.1, avgTime: '4 min', status: 'active',
    tags: ['bug', 'crash', 'error', 'sync', 'slow', 'app'],
    steps: ['Check the status page for outages.', 'Clear cache and restart the app.', 'Update to the latest version.', 'If it persists, Aria opens a ticket.'],
    faqs: [
      { q: 'The app keeps crashing on launch.', a: 'Try clearing the app cache; if it still crashes, send a diagnostic report from Settings → Help.' },
      { q: 'Why is sync slow?', a: 'Large workspaces sync in the background — check the sync indicator for progress.' },
    ],
  },
  {
    id: 'SVC-111', name: 'Invoice & Receipts', category: 'billing', icon: 'ReceiptText',
    tagline: 'Every receipt, right where you need it.',
    desc: 'Download invoices, update billing details and fix incorrect invoice information.',
    popularity: 70, rating: 4.5, avgTime: '1 min', status: 'active',
    tags: ['invoice', 'receipt', 'billing', 'tax', 'download'],
    steps: ['Go to Billing → Invoices.', 'Select the billing period.', 'Download PDF or update details.', 'Re-issue if information changed.'],
    faqs: [
      { q: 'Can I add a VAT number?', a: 'Yes — add it under Billing details and future invoices will include it.' },
      { q: 'Where are past invoices?', a: 'All invoices are available for 7 years under Billing → Invoices.' },
    ],
  },
  {
    id: 'SVC-112', name: 'Feature Requests', category: 'product', icon: 'Lightbulb',
    tagline: 'Shape the product with your ideas.',
    desc: 'Suggest a feature, vote on the roadmap and follow what is shipping next.',
    popularity: 58, rating: 4.0, avgTime: '2 min', status: 'active',
    tags: ['feature', 'request', 'roadmap', 'idea', 'vote'],
    steps: ['Open the Roadmap board.', 'Search for an existing idea.', 'Upvote or submit a new one.', 'Follow updates on your idea.'],
    faqs: [
      { q: 'How are requests prioritised?', a: 'By votes, customer impact and alignment with the roadmap.' },
      { q: 'Will I be notified when it ships?', a: 'Yes — follow an idea to get an email when its status changes.' },
    ],
  },
];

export const intents = [
  { id: 'INT-01', name: 'greeting', display: 'Greeting', category: 'smalltalk', phrases: 24, confidence: 0.98, status: 'trained', responses: 3, lastTrained: '2026-12-09', hits: 4820, context: 'welcome' },
  { id: 'INT-02', name: 'refund.request', display: 'Refund Request', category: 'billing', phrases: 38, confidence: 0.94, status: 'trained', responses: 4, lastTrained: '2026-12-10', hits: 2140, context: 'billing_flow' },
  { id: 'INT-03', name: 'password.reset', display: 'Password Reset', category: 'account', phrases: 31, confidence: 0.96, status: 'trained', responses: 3, lastTrained: '2026-12-10', hits: 1890, context: 'account_flow' },
  { id: 'INT-04', name: 'order.track', display: 'Order Tracking', category: 'orders', phrases: 42, confidence: 0.92, status: 'trained', responses: 5, lastTrained: '2026-12-08', hits: 1670, context: 'order_flow' },
  { id: 'INT-05', name: 'subscription.manage', display: 'Subscription Management', category: 'billing', phrases: 27, confidence: 0.89, status: 'needs_review', responses: 3, lastTrained: '2026-12-05', hits: 980, context: 'billing_flow' },
  { id: 'INT-06', name: 'api.help', display: 'API & Integration Help', category: 'technical', phrases: 19, confidence: 0.85, status: 'needs_review', responses: 2, lastTrained: '2026-12-04', hits: 640, context: 'tech_flow' },
  { id: 'INT-07', name: 'account.security', display: 'Account Security', category: 'account', phrases: 22, confidence: 0.93, status: 'trained', responses: 3, lastTrained: '2026-12-09', hits: 720, context: 'account_flow' },
  { id: 'INT-08', name: 'pricing.info', display: 'Pricing Information', category: 'product', phrases: 26, confidence: 0.91, status: 'trained', responses: 4, lastTrained: '2026-12-07', hits: 1120, context: 'product_flow' },
  { id: 'INT-09', name: 'privacy.request', display: 'Data & Privacy', category: 'policy', phrases: 14, confidence: 0.87, status: 'needs_review', responses: 2, lastTrained: '2026-12-03', hits: 310, context: 'policy_flow' },
  { id: 'INT-10', name: 'fallback.default', display: 'Default Fallback', category: 'system', phrases: 0, confidence: 0.0, status: 'active', responses: 2, lastTrained: '2026-12-01', hits: 1240, context: '—' },
  { id: 'INT-11', name: 'fallback.escalate', display: 'Escalation Fallback', category: 'system', phrases: 0, confidence: 0.0, status: 'active', responses: 1, lastTrained: '2026-12-01', hits: 420, context: '—' },
  { id: 'INT-12', name: 'goodbye', display: 'Goodbye', category: 'smalltalk', phrases: 12, confidence: 0.97, status: 'trained', responses: 2, lastTrained: '2026-12-09', hits: 2210, context: 'welcome' },
];

export const entities = [
  { id: 'ENT-01', name: 'service_type', display: 'Service Type', type: 'enum', values: 12, synonyms: 48, usedBy: 6, status: 'active' },
  { id: 'ENT-02', name: 'order_id', display: 'Order ID', type: 'regex', values: 0, synonyms: 0, usedBy: 3, status: 'active', pattern: 'ORD-\\d{6}' },
  { id: 'ENT-03', name: 'email', display: 'Email Address', type: 'system', values: 0, synonyms: 0, usedBy: 5, status: 'active' },
  { id: 'ENT-04', name: 'date', display: 'Date', type: 'system', values: 0, synonyms: 0, usedBy: 4, status: 'active' },
  { id: 'ENT-05', name: 'plan_name', display: 'Plan Name', type: 'enum', values: 4, synonyms: 11, usedBy: 2, status: 'active' },
  { id: 'ENT-06', name: 'issue_category', display: 'Issue Category', type: 'enum', values: 8, synonyms: 26, usedBy: 4, status: 'active' },
  { id: 'ENT-07', name: 'phone_number', display: 'Phone Number', type: 'system', values: 0, synonyms: 0, usedBy: 2, status: 'active' },
  { id: 'ENT-08', name: 'refund_reason', display: 'Refund Reason', type: 'enum', values: 6, synonyms: 19, usedBy: 1, status: 'draft' },
];

export const tickets = [
  { id: 'TKT-4821', subject: 'Refund not received after 9 days', user: 'Aanya Sharma', userId: 'USR-1042', category: 'Billing', priority: 'high', status: 'in_progress', assignee: 'Riya Kapoor', created: '2026-12-08T10:24:00', updated: '2026-12-11T09:10:00', channel: 'chatbot', sla: '4h left', messages: 6, intent: 'refund.request', confidence: 0.94 },
  { id: 'TKT-4820', subject: 'API webhook returning 401', user: 'Marcus Lee', userId: 'USR-1088', category: 'Technical', priority: 'urgent', status: 'open', assignee: 'Unassigned', created: '2026-12-11T08:02:00', updated: '2026-12-11T08:02:00', channel: 'chatbot', sla: '1h left', messages: 2, intent: 'api.help', confidence: 0.85 },
  { id: 'TKT-4819', subject: 'Cannot change delivery address', user: 'Sofia Rossi', userId: 'USR-1103', category: 'Orders', priority: 'medium', status: 'open', assignee: 'Dev Patel', created: '2026-12-10T16:40:00', updated: '2026-12-10T16:40:00', channel: 'chatbot', sla: '8h left', messages: 3, intent: 'order.track', confidence: 0.92 },
  { id: 'TKT-4818', subject: 'Two-factor authentication locked out', user: 'Noah Kim', userId: 'USR-1071', category: 'Account', priority: 'high', status: 'in_progress', assignee: 'Riya Kapoor', created: '2026-12-10T11:15:00', updated: '2026-12-11T07:30:00', channel: 'chatbot', sla: '2h left', messages: 5, intent: 'account.security', confidence: 0.93 },
  { id: 'TKT-4817', subject: 'Invoice shows wrong company name', user: 'Priya Nair', userId: 'USR-1055', category: 'Billing', priority: 'low', status: 'resolved', assignee: 'Dev Patel', created: '2026-12-09T14:20:00', updated: '2026-12-10T10:05:00', channel: 'chatbot', sla: 'Met', messages: 4, intent: 'refund.request', confidence: 0.88 },
  { id: 'TKT-4816', subject: 'App crashes when opening reports', user: 'Liam Chen', userId: 'USR-1092', category: 'Technical', priority: 'high', status: 'resolved', assignee: 'Riya Kapoor', created: '2026-12-08T09:00:00', updated: '2026-12-09T15:45:00', channel: 'chatbot', sla: 'Met', messages: 7, intent: 'api.help', confidence: 0.79 },
  { id: 'TKT-4815', subject: 'Request to pause subscription', user: 'Emma Wilson', userId: 'USR-1067', category: 'Billing', priority: 'medium', status: 'closed', assignee: 'Dev Patel', created: '2026-12-07T13:10:00', updated: '2026-12-08T09:20:00', channel: 'chatbot', sla: 'Met', messages: 3, intent: 'subscription.manage', confidence: 0.89 },
  { id: 'TKT-4814', subject: 'Data export request pending', user: 'Aanya Sharma', userId: 'USR-1042', category: 'Privacy', priority: 'medium', status: 'in_progress', assignee: 'Riya Kapoor', created: '2026-12-06T10:00:00', updated: '2026-12-10T12:00:00', channel: 'chatbot', sla: '12h left', messages: 4, intent: 'privacy.request', confidence: 0.87 },
  { id: 'TKT-4813', subject: 'Replacement item arrived damaged', user: 'Diego Alvarez', userId: 'USR-1110', category: 'Orders', priority: 'high', status: 'open', assignee: 'Unassigned', created: '2026-12-11T06:45:00', updated: '2026-12-11T06:45:00', channel: 'chatbot', sla: '3h left', messages: 1, intent: 'order.track', confidence: 0.9 },
  { id: 'TKT-4812', subject: 'Student discount not applied', user: 'Hana Sato', userId: 'USR-1121', category: 'Billing', priority: 'low', status: 'resolved', assignee: 'Dev Patel', created: '2026-12-05T11:30:00', updated: '2026-12-06T14:00:00', channel: 'chatbot', sla: 'Met', messages: 2, intent: 'pricing.info', confidence: 0.91 },
];

export const conversations = [
  {
    id: 'CNV-9001', title: 'Refund for duplicate charge', user: 'Aanya Sharma', userId: 'USR-1042',
    date: '2026-12-08T10:20:00', duration: '6m 12s', messages: 14, intents: ['refund.request', 'billing_flow'], sentiment: 'neutral',
    resolved: false, ticket: 'TKT-4821', rating: 3, saved: true, fallback: false,
    transcript: [
      { from: 'bot', text: 'Hi Aanya! 👋 I’m Aria, your AI service assistant. How can I help today?', time: '10:20' },
      { from: 'user', text: 'I was charged twice for my subscription this month', time: '10:20' },
      { from: 'bot', text: 'I’m sorry about that — duplicate charges are frustrating. I can see two charges of $29.00 on Dec 3. Would you like me to start a refund for the duplicate?', time: '10:21', intent: 'refund.request', confidence: 0.94, entities: { amount: '$29.00', date: 'Dec 3' } },
      { from: 'user', text: 'Yes please', time: '10:21' },
      { from: 'bot', text: 'Done! I’ve filed refund request RF-7781. It usually lands back on your card in 5–7 business days. I’ll also open a ticket so you can track it. 🎀', time: '10:22', intent: 'refund.request', confidence: 0.96 },
      { from: 'user', text: 'How long exactly?', time: '10:23' },
      { from: 'bot', text: 'Typically 5–7 business days, but your bank can take up to 10. Your ticket TKT-4821 will update the moment it clears.', time: '10:23' },
    ],
  },
  {
    id: 'CNV-9002', title: 'Password reset help', user: 'Aanya Sharma', userId: 'USR-1042',
    date: '2026-12-06T18:05:00', duration: '2m 40s', messages: 8, intents: ['password.reset', 'account_flow'], sentiment: 'positive',
    resolved: true, ticket: null, rating: 5, saved: true, fallback: false,
    transcript: [
      { from: 'bot', text: 'Hi Aanya! How can I help?', time: '18:05' },
      { from: 'user', text: 'I forgot my password and the reset email is not arriving', time: '18:05' },
      { from: 'bot', text: 'No worries — let’s get you back in. I’ll resend the reset link to a•••@example.com. Check spam too. Want me to send it now?', time: '18:06', intent: 'password.reset', confidence: 0.96, entities: { email: 'a•••@example.com' } },
      { from: 'user', text: 'yes send it', time: '18:06' },
      { from: 'bot', text: 'Sent! 💌 The link is valid for 30 minutes. Let me know once you’re in.', time: '18:06' },
      { from: 'user', text: 'got it, thanks!', time: '18:07' },
      { from: 'bot', text: 'Wonderful! Glad I could help. Anything else? ✨', time: '18:07' },
    ],
  },
  {
    id: 'CNV-9003', title: 'Where is my order?', user: 'Aanya Sharma', userId: 'USR-1042',
    date: '2026-12-04T09:12:00', duration: '1m 55s', messages: 6, intents: ['order.track'], sentiment: 'positive',
    resolved: true, ticket: null, rating: 4, saved: false, fallback: false,
    transcript: [
      { from: 'bot', text: 'Hi Aanya! 👋', time: '09:12' },
      { from: 'user', text: 'where is my order ORD-882134', time: '09:12' },
      { from: 'bot', text: 'Found it! 📦 Order ORD-882134 is out for delivery and should arrive today by 6 PM.', time: '09:12', intent: 'order.track', confidence: 0.92, entities: { order_id: 'ORD-882134' } },
      { from: 'user', text: 'perfect thank you', time: '09:13' },
      { from: 'bot', text: 'Anytime! Enjoy your day 🌸', time: '09:13' },
    ],
  },
  {
    id: 'CNV-9004', title: 'Question about enterprise pricing', user: 'Aanya Sharma', userId: 'USR-1042',
    date: '2026-12-02T15:30:00', duration: '4m 05s', messages: 10, intents: ['pricing.info', 'fallback.default'], sentiment: 'neutral',
    resolved: false, ticket: 'TKT-4809', rating: 2, saved: true, fallback: true,
    transcript: [
      { from: 'bot', text: 'Hi Aanya! How can I help?', time: '15:30' },
      { from: 'user', text: 'do you have a plan for a 500 person team with SSO and audit logs', time: '15:30' },
      { from: 'bot', text: 'Great question! Our Enterprise plan includes SSO and audit logs. I don’t have the exact 500-seat quote in my knowledge base though.', time: '15:31', intent: 'pricing.info', confidence: 0.71 },
      { from: 'user', text: 'can you get me a custom quote', time: '15:32' },
      { from: 'bot', text: 'I’m not fully sure about custom quotes — let me connect you with a human specialist so you get exact numbers. 🎀', time: '15:32', intent: 'fallback.escalate', confidence: 0.0, fallback: true },
      { from: 'user', text: 'ok', time: '15:33' },
      { from: 'bot', text: 'I’ve opened ticket TKT-4809 and our sales team will reach out within one business day.', time: '15:33' },
    ],
  },
  {
    id: 'CNV-9005', title: 'API key not working', user: 'Aanya Sharma', userId: 'USR-1042',
    date: '2026-11-29T11:00:00', duration: '3m 20s', messages: 9, intents: ['api.help'], sentiment: 'negative',
    resolved: true, ticket: 'TKT-4790', rating: 4, saved: false, fallback: false,
    transcript: [
      { from: 'bot', text: 'Hi Aanya! 👋', time: '11:00' },
      { from: 'user', text: 'my api key returns 401 on every request', time: '11:00' },
      { from: 'bot', text: 'Let’s fix that. A 401 usually means the key is revoked, scoped wrong, or has a trailing space. Can you confirm the key starts with sk_live_?', time: '11:01', intent: 'api.help', confidence: 0.85 },
      { from: 'user', text: 'yes sk_live_...', time: '11:01' },
      { from: 'bot', text: 'Thanks! I checked — that key was rotated on Nov 27. Generate a new one under Developer → API Keys and it’ll work instantly. 🔑', time: '11:02' },
      { from: 'user', text: 'that worked, thanks', time: '11:03' },
      { from: 'bot', text: 'Awesome! 🎉 Marking this resolved.', time: '11:03' },
    ],
  },
];

export const feedback = [
  { id: 'FB-2201', user: 'Aanya Sharma', userId: 'USR-1042', type: 'rating', rating: 5, conversation: 'CNV-9002', subject: 'Password reset help', comment: 'Super fast and friendly — got back in within a minute!', date: '2026-12-06T18:10:00', status: 'reviewed', category: 'Account' },
  { id: 'FB-2202', user: 'Aanya Sharma', userId: 'USR-1042', type: 'rating', rating: 3, conversation: 'CNV-9001', subject: 'Refund for duplicate charge', comment: 'Helpful but I wish the refund timeline was clearer upfront.', date: '2026-12-08T10:30:00', status: 'pending', category: 'Billing' },
  { id: 'FB-2203', user: 'Aanya Sharma', userId: 'USR-1042', type: 'incorrect', rating: 2, conversation: 'CNV-9004', subject: 'Enterprise pricing', comment: 'The bot said SSO was included in Pro, but it is Enterprise-only.', date: '2026-12-02T15:40:00', status: 'in_review', category: 'Product' },
  { id: 'FB-2204', user: 'Aanya Sharma', userId: 'USR-1042', type: 'suggestion', rating: 0, conversation: null, subject: 'Add a dark mode', comment: 'Would love a dark theme for late-night support sessions.', date: '2026-11-30T21:00:00', status: 'reviewed', category: 'Product' },
  { id: 'FB-2205', user: 'Aanya Sharma', userId: 'USR-1042', type: 'rating', rating: 4, conversation: 'CNV-9003', subject: 'Order tracking', comment: 'Quick and accurate. Would be nice to see a map.', date: '2026-12-04T09:20:00', status: 'reviewed', category: 'Orders' },
  { id: 'FB-2206', user: 'Marcus Lee', userId: 'USR-1088', type: 'incorrect', rating: 1, conversation: 'CNV-9010', subject: 'Webhook docs', comment: 'Docs link in the answer was outdated (404).', date: '2026-12-10T12:00:00', status: 'pending', category: 'Technical' },
  { id: 'FB-2207', user: 'Sofia Rossi', userId: 'USR-1103', type: 'rating', rating: 5, conversation: 'CNV-9011', subject: 'Delivery address change', comment: 'Loved the quick replies — so easy.', date: '2026-12-10T17:00:00', status: 'reviewed', category: 'Orders' },
  { id: 'FB-2208', user: 'Noah Kim', userId: 'USR-1071', type: 'suggestion', rating: 0, conversation: null, subject: 'Escalation ETA', comment: 'Show an estimated human response time when escalating.', date: '2026-12-09T08:30:00', status: 'in_review', category: 'Support' },
];

export const users = [
  { id: 'USR-1042', name: 'Aanya Sharma', email: 'aanya.sharma@example.com', role: 'user', status: 'active', plan: 'Premium', joined: '2026-02-14', lastActive: '2026-12-11T09:20:00', conversations: 48, tickets: 3, avatar: 'AS', verified: true },
  { id: 'USR-1088', name: 'Marcus Lee', email: 'marcus.lee@example.com', role: 'user', status: 'active', plan: 'Pro', joined: '2026-03-02', lastActive: '2026-12-11T08:05:00', conversations: 31, tickets: 2, avatar: 'ML', verified: true },
  { id: 'USR-1103', name: 'Sofia Rossi', email: 'sofia.rossi@example.com', role: 'user', status: 'active', plan: 'Free', joined: '2026-05-19', lastActive: '2026-12-10T16:45:00', conversations: 12, tickets: 1, avatar: 'SR', verified: true },
  { id: 'USR-1071', name: 'Noah Kim', email: 'noah.kim@example.com', role: 'user', status: 'suspended', plan: 'Pro', joined: '2026-01-28', lastActive: '2026-12-10T11:20:00', conversations: 27, tickets: 4, avatar: 'NK', verified: true },
  { id: 'USR-1055', name: 'Priya Nair', email: 'priya.nair@example.com', role: 'user', status: 'active', plan: 'Premium', joined: '2026-04-11', lastActive: '2026-12-10T10:10:00', conversations: 39, tickets: 2, avatar: 'PN', verified: true },
  { id: 'USR-1092', name: 'Liam Chen', email: 'liam.chen@example.com', role: 'user', status: 'active', plan: 'Pro', joined: '2026-06-07', lastActive: '2026-12-09T15:50:00', conversations: 18, tickets: 1, avatar: 'LC', verified: false },
  { id: 'USR-1067', name: 'Emma Wilson', email: 'emma.wilson@example.com', role: 'user', status: 'active', plan: 'Free', joined: '2026-02-22', lastActive: '2026-12-08T09:25:00', conversations: 9, tickets: 1, avatar: 'EW', verified: true },
  { id: 'USR-1110', name: 'Diego Alvarez', email: 'diego.alvarez@example.com', role: 'user', status: 'active', plan: 'Pro', joined: '2026-07-15', lastActive: '2026-12-11T06:50:00', conversations: 14, tickets: 2, avatar: 'DA', verified: true },
  { id: 'USR-1121', name: 'Hana Sato', email: 'hana.sato@example.com', role: 'user', status: 'active', plan: 'Free', joined: '2026-08-30', lastActive: '2026-12-06T14:05:00', conversations: 6, tickets: 1, avatar: 'HS', verified: true },
  { id: 'ADM-001', name: 'Riya Kapoor', email: 'riya.kapoor@aria.ai', role: 'admin', status: 'active', plan: '—', joined: '2025-11-01', lastActive: '2026-12-11T09:30:00', conversations: 0, tickets: 0, avatar: 'RK', verified: true },
  { id: 'ADM-002', name: 'Dev Patel', email: 'dev.patel@aria.ai', role: 'agent', status: 'active', plan: '—', joined: '2026-01-10', lastActive: '2026-12-11T08:40:00', conversations: 0, tickets: 0, avatar: 'DP', verified: true },
];

export const roles = [
  { id: 'ROLE-1', name: 'Administrator', key: 'admin', users: 1, desc: 'Full access to all modules, settings and audit logs.', perms: ['users.manage', 'content.manage', 'agent.manage', 'tickets.manage', 'reports.view', 'audit.view'], color: 'blush' },
  { id: 'ROLE-2', name: 'Support Agent', key: 'agent', users: 1, desc: 'Handle tickets, monitor conversations and resolve escalations.', perms: ['tickets.manage', 'conversations.view', 'reports.view'], color: 'plum' },
  { id: 'ROLE-3', name: 'Content Editor', key: 'editor', users: 0, desc: 'Manage service categories, FAQs and response content.', perms: ['content.manage', 'reports.view'], color: 'sky' },
  { id: 'ROLE-4', name: 'End User', key: 'user', users: 9, desc: 'Chat with the assistant, browse services and raise tickets.', perms: ['chat.use', 'services.view', 'tickets.create'], color: 'emerald' },
];

export const faqs = [
  { id: 'FAQ-01', q: 'How do I request a refund?', category: 'Billing', status: 'published', views: 1840, helpful: 96, updated: '2026-12-08', author: 'Riya Kapoor' },
  { id: 'FAQ-02', q: 'How long do refunds take to process?', category: 'Billing', status: 'published', views: 1520, helpful: 94, updated: '2026-12-08', author: 'Riya Kapoor' },
  { id: 'FAQ-03', q: 'I forgot my password — what do I do?', category: 'Account', status: 'published', views: 2210, helpful: 98, updated: '2026-12-06', author: 'Dev Patel' },
  { id: 'FAQ-04', q: 'How do I enable two-factor authentication?', category: 'Account', status: 'published', views: 980, helpful: 92, updated: '2026-12-05', author: 'Dev Patel' },
  { id: 'FAQ-05', q: 'Where can I track my order?', category: 'Orders', status: 'published', views: 1670, helpful: 90, updated: '2026-12-04', author: 'Riya Kapoor' },
  { id: 'FAQ-06', q: 'Can I change my delivery address after ordering?', category: 'Orders', status: 'published', views: 740, helpful: 88, updated: '2026-12-03', author: 'Dev Patel' },
  { id: 'FAQ-07', q: 'What are the API rate limits?', category: 'Technical', status: 'published', views: 610, helpful: 85, updated: '2026-12-02', author: 'Riya Kapoor' },
  { id: 'FAQ-08', q: 'Why is my webhook failing?', category: 'Technical', status: 'draft', views: 0, helpful: 0, updated: '2026-12-10', author: 'Dev Patel' },
  { id: 'FAQ-09', q: 'Do you offer student discounts?', category: 'Product', status: 'published', views: 430, helpful: 91, updated: '2026-11-28', author: 'Riya Kapoor' },
  { id: 'FAQ-10', q: 'How do I export my data?', category: 'Privacy', status: 'outdated', views: 320, helpful: 72, updated: '2026-09-15', author: 'Dev Patel' },
];

export const auditLogs = [
  { id: 'AUD-9001', actor: 'Riya Kapoor', role: 'admin', action: 'intent.updated', target: 'refund.request', detail: 'Added 4 training phrases', ip: '10.0.4.12', time: '2026-12-11T09:12:00', severity: 'info' },
  { id: 'AUD-9002', actor: 'Dev Patel', role: 'agent', action: 'ticket.assigned', target: 'TKT-4819', detail: 'Assigned to self', ip: '10.0.4.18', time: '2026-12-11T08:44:00', severity: 'info' },
  { id: 'AUD-9003', actor: 'Riya Kapoor', role: 'admin', action: 'user.suspended', target: 'USR-1071', detail: 'Suspended for policy violation', ip: '10.0.4.12', time: '2026-12-10T17:20:00', severity: 'warning' },
  { id: 'AUD-9004', actor: 'Riya Kapoor', role: 'admin', action: 'faq.published', target: 'FAQ-07', detail: 'Published API rate limits FAQ', ip: '10.0.4.12', time: '2026-12-10T15:05:00', severity: 'info' },
  { id: 'AUD-9005', actor: 'System', role: 'system', action: 'agent.retrained', target: 'dialogflow-agent', detail: 'Scheduled retrain completed (v2.14)', ip: '—', time: '2026-12-10T03:00:00', severity: 'info' },
  { id: 'AUD-9006', actor: 'Dev Patel', role: 'agent', action: 'ticket.escalated', target: 'TKT-4820', detail: 'Escalated to Tier 2', ip: '10.0.4.18', time: '2026-12-09T16:30:00', severity: 'warning' },
  { id: 'AUD-9007', actor: 'Riya Kapoor', role: 'admin', action: 'role.updated', target: 'ROLE-2', detail: 'Granted reports.view permission', ip: '10.0.4.12', time: '2026-12-09T11:00:00', severity: 'info' },
  { id: 'AUD-9008', actor: 'System', role: 'system', action: 'fallback.spike', target: 'fallback.default', detail: 'Fallback rate exceeded 12% threshold', ip: '—', time: '2026-12-08T22:15:00', severity: 'critical' },
  { id: 'AUD-9009', actor: 'Dev Patel', role: 'agent', action: 'content.updated', target: 'SVC-105', detail: 'Updated API integration steps', ip: '10.0.4.18', time: '2026-12-08T10:40:00', severity: 'info' },
  { id: 'AUD-9010', actor: 'Riya Kapoor', role: 'admin', action: 'user.activated', target: 'USR-1092', detail: 'Re-activated after verification', ip: '10.0.4.12', time: '2026-12-07T09:15:00', severity: 'info' },
];

// Analytics series
export const usageTrend = [
  { day: 'Mon', conversations: 320, resolved: 268, fallback: 34, tickets: 12 },
  { day: 'Tue', conversations: 412, resolved: 351, fallback: 41, tickets: 15 },
  { day: 'Wed', conversations: 388, resolved: 330, fallback: 38, tickets: 11 },
  { day: 'Thu', conversations: 465, resolved: 402, fallback: 44, tickets: 18 },
  { day: 'Fri', conversations: 512, resolved: 448, fallback: 39, tickets: 14 },
  { day: 'Sat', conversations: 298, resolved: 262, fallback: 22, tickets: 7 },
  { day: 'Sun', conversations: 246, resolved: 214, fallback: 19, tickets: 6 },
];

export const intentDistribution = [
  { name: 'Billing', value: 34, color: '#f7548c' },
  { name: 'Account', value: 24, color: '#9363c2' },
  { name: 'Orders', value: 18, color: '#c9b0e4' },
  { name: 'Technical', value: 14, color: '#ffa8c6' },
  { name: 'Product', value: 10, color: '#ad86d4' },
];

export const resolutionTrend = [
  { month: 'Jul', rate: 78 }, { month: 'Aug', rate: 81 }, { month: 'Sep', rate: 84 },
  { month: 'Oct', rate: 86 }, { month: 'Nov', rate: 88 }, { month: 'Dec', rate: 91 },
];

export const fallbackTrend = [
  { week: 'W1', rate: 14.2 }, { week: 'W2', rate: 12.8 }, { week: 'W3', rate: 11.4 },
  { week: 'W4', rate: 12.1 }, { week: 'W5', rate: 9.6 }, { week: 'W6', rate: 8.3 },
];

export const satisfactionTrend = [
  { month: 'Jul', score: 4.1 }, { month: 'Aug', score: 4.2 }, { month: 'Sep', score: 4.3 },
  { month: 'Oct', score: 4.4 }, { month: 'Nov', score: 4.5 }, { month: 'Dec', score: 4.6 },
];

export const knowledgeGaps = [
  { topic: 'Enterprise custom quotes', fallbacks: 142, trend: '+18%', suggestion: 'Add pricing.info training phrases for seat-based quotes', severity: 'high' },
  { topic: 'Webhook 401 errors', fallbacks: 98, trend: '+9%', suggestion: 'Expand api.help responses with auth troubleshooting', severity: 'high' },
  { topic: 'Multi-currency billing', fallbacks: 76, trend: '+4%', suggestion: 'Create new intent billing.currency', severity: 'medium' },
  { topic: 'Mobile app sync issues', fallbacks: 61, trend: '-3%', suggestion: 'Link app troubleshooting FAQ in fallback', severity: 'medium' },
  { topic: 'Gift card redemption', fallbacks: 44, trend: '+2%', suggestion: 'Add gift card entity + FAQ', severity: 'low' },
];

export const activityFeed = [
  { id: 1, icon: 'MessageSquare', text: 'You chatted with Aria about a refund', time: '2 hours ago', color: 'blush' },
  { id: 2, icon: 'Ticket', text: 'Ticket TKT-4821 status changed to In Progress', time: '5 hours ago', color: 'plum' },
  { id: 3, icon: 'Star', text: 'You rated a conversation 5 stars', time: 'Yesterday', color: 'amber' },
  { id: 4, icon: 'Bookmark', text: 'You saved “Password reset help”', time: '2 days ago', color: 'emerald' },
  { id: 5, icon: 'ShieldCheck', text: 'Two-factor authentication enabled', time: '3 days ago', color: 'sky' },
];

export const quickReplies = [
  'Request a refund',
  'Reset my password',
  'Track my order',
  'Change my plan',
  'Talk to a human',
];

// Chatbot knowledge base for the simulated Dialogflow agent
export const botKnowledge = [
  {
    intent: 'refund.request', context: 'billing_flow', confidence: 0.94,
    keywords: ['refund', 'money back', 'charged twice', 'duplicate charge', 'reimburse'],
    entities: { amount: '$29.00', date: 'Dec 3' },
    reply: 'I can help with that! 💸 I see a duplicate charge of $29.00 on Dec 3. I can file a refund request right now — it usually lands back on your card in 5–7 business days. Shall I go ahead?',
    followUps: ['Yes, file the refund', 'How long will it take?', 'Talk to a human'],
  },
  {
    intent: 'password.reset', context: 'account_flow', confidence: 0.96,
    keywords: ['password', 'reset', 'forgot', 'locked out', 'login', 'sign in'],
    entities: { email: 'a•••@example.com' },
    reply: 'No worries — let’s get you back in! 🔑 I can send a secure reset link to a•••@example.com. The link stays valid for 30 minutes. Want me to send it now?',
    followUps: ['Send the reset link', 'I did not get the email', 'Use SMS instead'],
  },
  {
    intent: 'order.track', context: 'order_flow', confidence: 0.92,
    keywords: ['order', 'track', 'shipping', 'delivery', 'where is my', 'package', 'ORD-'],
    entities: { order_id: 'ORD-882134' },
    reply: 'Found it! 📦 Order ORD-882134 is out for delivery and should arrive today by 6 PM. I can also text you the moment it’s delivered — want that?',
    followUps: ['Yes, notify me', 'Change delivery address', 'It has not arrived'],
  },
  {
    intent: 'subscription.manage', context: 'billing_flow', confidence: 0.89,
    keywords: ['subscription', 'plan', 'upgrade', 'downgrade', 'cancel', 'pause', 'billing cycle'],
    entities: { plan_name: 'Premium' },
    reply: 'You’re currently on the Premium plan ($29/mo). 🎀 You can upgrade, downgrade or pause anytime — changes are prorated automatically. What would you like to do?',
    followUps: ['Upgrade my plan', 'Pause my subscription', 'Cancel subscription'],
  },
  {
    intent: 'api.help', context: 'tech_flow', confidence: 0.85,
    keywords: ['api', 'webhook', 'integration', '401', 'key', 'endpoint', 'error'],
    entities: { issue_category: 'authentication' },
    reply: 'Let’s debug that together. 🔧 A 401 usually means the key is revoked, scoped wrong, or has a trailing space. I checked — your key was rotated on Nov 27. Generate a new one under Developer → API Keys and it should work instantly.',
    followUps: ['Generate new key', 'Show webhook docs', 'Talk to a human'],
  },
  {
    intent: 'account.security', context: 'account_flow', confidence: 0.93,
    keywords: ['security', '2fa', 'two-factor', 'sessions', 'devices', 'hacked', 'suspicious'],
    entities: {},
    reply: 'Your account security matters! 🛡️ I can help you enable two-factor authentication, review active sessions, or revoke unknown devices. Which would you like?',
    followUps: ['Enable 2FA', 'Review active sessions', 'Revoke a device'],
  },
  {
    intent: 'pricing.info', context: 'product_flow', confidence: 0.91,
    keywords: ['pricing', 'price', 'cost', 'plan', 'how much', 'student discount', 'trial'],
    entities: { plan_name: 'Pro' },
    reply: 'Here’s the quick rundown ✨ — Free: $0, Pro: $12/mo, Premium: $29/mo, Enterprise: custom. All paid plans include a 14-day free trial, and students get 40% off. Want a side-by-side comparison?',
    followUps: ['Compare plans', 'Start a free trial', 'Student discount'],
  },
  {
    intent: 'privacy.request', context: 'policy_flow', confidence: 0.87,
    keywords: ['privacy', 'gdpr', 'export', 'delete my data', 'data request'],
    entities: {},
    reply: 'You’re in control of your data. 🔒 I can start a data export (ready within 24h) or a deletion request (30-day grace period). Which would you like to do?',
    followUps: ['Export my data', 'Delete my data', 'Read privacy policy'],
  },
  {
    intent: 'greeting', context: 'welcome', confidence: 0.98,
    keywords: ['hi', 'hello', 'hey', 'good morning', 'good evening', 'yo'],
    entities: {},
    reply: 'Hi there! 👋 I’m Aria, your AI service assistant. I can help with billing, account access, orders, technical issues and more. What’s on your mind today?',
    followUps: ['Request a refund', 'Reset my password', 'Track my order', 'Browse services'],
  },
  {
    intent: 'goodbye', context: 'welcome', confidence: 0.97,
    keywords: ['bye', 'thanks', 'thank you', 'that is all', 'see you'],
    entities: {},
    reply: 'You’re so welcome! 🌸 It was a pleasure helping you. If anything else comes up, I’m always here. Have a lovely day!',
    followUps: ['Rate this chat', 'Start a new chat'],
  },
];

export const fallbackReply = {
  intent: 'fallback.default', context: 'fallback', confidence: 0.0,
  reply: 'Hmm, I’m not fully sure I understood that one. 🤔 I don’t want to give you the wrong answer — I can connect you with a human specialist, or you can try rephrasing. What would you prefer?',
  followUps: ['Talk to a human', 'Rephrase my question', 'Browse services'],
};
