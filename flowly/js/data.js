// Flowly content: integrations, plans, releases and customer stories.
// Everything on the site is rendered from this file, so edit copy here.

export const categories = [
  { id: 'all', label: 'All' },
  { id: 'communication', label: 'Email and chat' },
  { id: 'finance', label: 'Finance' },
  { id: 'sales', label: 'Sales' },
  { id: 'docs', label: 'Docs and files' },
  { id: 'scheduling', label: 'Scheduling' },
  { id: 'operations', label: 'Operations' },
];

// App marks are drawn on a 32x32 grid with currentColor.
const M = {
  mail: '<rect x="5" y="8" width="22" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="m7 11 9 6.5 9-6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  grid: '<rect x="6" y="6" width="9" height="9" rx="2.5" fill="currentColor"/><rect x="17" y="6" width="9" height="9" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="6" y="17" width="9" height="9" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="17" y="17" width="9" height="9" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  chat: '<circle cx="13" cy="14" r="7.5" fill="currentColor"/><circle cx="20" cy="18" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  cal: '<rect x="6" y="8" width="20" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M6 14h20M11 5v5M21 5v5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><circle cx="20" cy="20" r="2.4" fill="currentColor"/>',
  ledger: '<rect x="6" y="8" width="20" height="3.6" rx="1.8" fill="currentColor"/><rect x="6" y="14.2" width="14" height="3.6" rx="1.8" fill="currentColor"/><rect x="6" y="20.4" width="9" height="3.6" rx="1.8" fill="currentColor"/>',
  card: '<rect x="4" y="8" width="24" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M4 13.5h24" stroke="currentColor" stroke-width="3"/><rect x="8" y="18" width="7" height="2.6" rx="1.3" fill="currentColor"/>',
  box: '<path d="M16 5 26 10.5v11L16 27 6 21.5v-11z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="m6 10.5 10 5.5 10-5.5M16 16v11" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>',
  form: '<rect x="6" y="7" width="7" height="7" rx="2" fill="currentColor"/><path d="M16 10.5h10" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><rect x="7.2" y="19.2" width="4.6" height="4.6" rx="1.4" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M16 21.5h7" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  sign: '<path d="M5 21c3-1 4-9 7-9s0 9 3 9 3-6 5-6 2 4 3 5 2 1 4 0" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 26h20" stroke="currentColor" stroke-width="2" stroke-linecap="round" opacity=".55"/>',
  funnel: '<path d="M6 8h20l-7.5 9v7l-5 3V17z" fill="currentColor"/>',
  ticket: '<path d="M5 10a3 3 0 0 1 3-3h16a3 3 0 0 1 3 3v3a3 3 0 0 0 0 6v3a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-3a3 3 0 0 0 0-6z" fill="currentColor"/><path d="M19 9v14" stroke="#fff" stroke-width="2" stroke-dasharray="2.5 2.5" opacity=".7"/>',
  shift: '<circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M16 10v6.5l4 2.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  stack: '<rect x="6" y="17" width="9" height="9" rx="2" fill="currentColor"/><rect x="17" y="17" width="9" height="9" rx="2" fill="currentColor"/><rect x="11.5" y="6.5" width="9" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  page: '<path d="M9 5h10l6 6v14a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M19 5v6h6M11 17h10M11 21.5h6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  mark: '<path d="M9 5h14v22l-7-5-7 5z" fill="currentColor"/><path d="m12.5 12.5 2.5 2.5 4.5-5" fill="none" stroke="#5B3FD1" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>',
  sms: '<path d="M6 9a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-9l-6 5v-5H9a3 3 0 0 1-3-3z" fill="currentColor"/><circle cx="11.5" cy="14" r="1.7" fill="#2BB673"/><circle cx="16" cy="14" r="1.7" fill="#2BB673"/><circle cx="20.5" cy="14" r="1.7" fill="#2BB673"/>',
  shop: '<path d="M5 12 7.5 6h17L27 12c0 2.2-1.8 3.5-3.6 3.5S20 14.2 20 12c0 2.2-1.8 3.5-4 3.5s-4-1.3-4-3.5c0 2.2-1.6 3.5-3.4 3.5S5 14.2 5 12z" fill="currentColor"/><path d="M8 18v8h16v-8" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/>',
  kanban: '<rect x="5" y="6" width="6" height="20" rx="2" fill="currentColor"/><rect x="13" y="6" width="6" height="13" rx="2" fill="currentColor" opacity=".75"/><rect x="21" y="6" width="6" height="8" rx="2" fill="currentColor" opacity=".5"/>',
  loop: '<circle cx="16" cy="11" r="4.5" fill="currentColor"/><path d="M7 26c0-5 4-8 9-8s9 3 9 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
  coins: '<ellipse cx="16" cy="9" rx="9" ry="3.6" fill="currentColor"/><path d="M7 9v5c0 2 4 3.6 9 3.6s9-1.6 9-3.6V9M7 15v5c0 2 4 3.6 9 3.6s9-1.6 9-3.6v-5" fill="none" stroke="currentColor" stroke-width="2.4"/>',
  star: '<path d="m16 5 3.3 6.9 7.5 1-5.5 5.2 1.4 7.5L16 22l-6.7 3.6 1.4-7.5-5.5-5.2 7.5-1z" fill="currentColor"/>',
  cam: '<rect x="4" y="9" width="17" height="14" rx="4" fill="currentColor"/><path d="m22 14 6-3.5v11L22 18z" fill="currentColor"/>',
  quote: '<path d="M7 22c0-6 2-10 7-12l1 2c-2.5 1.2-3.6 3-3.8 5H14v5zM18 22c0-6 2-10 7-12l1 2c-2.5 1.2-3.6 3-3.8 5H25v5z" fill="currentColor"/>',
  waves: '<path d="M6 12c3.3-3.3 5.5 3.3 10 0s6.7 3.3 10 0M6 21c3.3-3.3 5.5 3.3 10 0s6.7 3.3 10 0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>',
  hook: '<path d="M12 7c-3 0-4 1.5-4 4v2.5c0 1.5-1 2.5-2.5 2.5 1.5 0 2.5 1 2.5 2.5V21c0 2.5 1 4 4 4M20 7c3 0 4 1.5 4 4v2.5c0 1.5 1 2.5 2.5 2.5-1.5 0-2.5 1-2.5 2.5V21c0 2.5-1 4-4 4" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
};

export function markSVG(app, size = 32) {
  return `<svg viewBox="0 0 32 32" width="${size}" height="${size}" aria-hidden="true" style="color:${app.fg}">${M[app.mark]}</svg>`;
}

export const integrations = [
  {
    id: 'mailroom', name: 'Mailroom', category: 'communication', kind: 'Shared inbox', mark: 'mail', bg: '#FFD23F', fg: '#0D3B32',
    tagline: 'Shared inboxes for small teams, read and answered by your flows.',
    about: [
      'Mailroom is where most busywork starts: a supplier invoice, a booking request, a client saying yes. Flowly watches the folders you choose, reads each message the way a colleague would, and pulls out the names, amounts and dates it needs.',
      'From there a flow can reply in the same thread, file the attachment, or hand the message to a teammate with a short summary. Drafts are written in your team’s tone and can wait for approval before anything is sent.',
    ],
    installs: 1840, added: '2024-03-11', setup: 2, plan: 'Starter', builtBy: 'Flowly',
    triggers: ['New email in a folder', 'Email from a new sender', 'Email with an attachment', 'Label added to a thread', 'No reply after a set time'],
    actions: ['Send an email', 'Reply in the same thread', 'Create a draft for review', 'Add or remove a label', 'Forward with a summary'],
    scopes: [['Read messages', 'Only in the folders you pick'], ['Send as you', 'Only for steps you add'], ['Manage labels', 'To mark threads as handled']],
    recipes: [
      { title: 'Answer booking requests', saves: '3 h a week', steps: [['mailroom', 'Booking request arrives'], ['calendo', 'Check free slots'], ['mailroom', 'Reply with three times']] },
      { title: 'File supplier invoices', saves: '2 h a week', steps: [['mailroom', 'Email with a PDF invoice'], ['ledgerly', 'Create a bill'], ['driftbox', 'Save PDF to Invoices']] },
      { title: 'Chase quiet clients', saves: '90 min a week', steps: [['mailroom', 'No reply after 4 days'], ['flowly', 'Draft a friendly nudge'], ['huddle', 'Ask the owner to approve']] },
    ],
  },
  {
    id: 'sheetwise', name: 'Sheetwise', category: 'docs', kind: 'Spreadsheets', mark: 'grid', bg: '#16774C', fg: '#FFFFFF',
    tagline: 'Keep the team spreadsheet up to date without anyone typing into it.',
    about: [
      'Most small teams run on one spreadsheet that everybody is afraid to touch. Flowly adds rows, updates cells and looks up values in Sheetwise, so the sheet stays current and nobody pastes into the wrong column.',
      'Flows can also watch a sheet: when a status column changes to “Ready”, or a stock count drops below a number you set, the next steps start on their own.',
    ],
    installs: 1720, added: '2024-03-11', setup: 2, plan: 'Starter', builtBy: 'Flowly',
    triggers: ['New row added', 'Cell value changes', 'Value drops below a limit', 'Row marked with a status'],
    actions: ['Add a row', 'Update a row', 'Find a row by any column', 'Create a sheet from a template', 'Sum a column'],
    scopes: [['Read sheets', 'Only the files you share with Flowly'], ['Edit sheets', 'Only for steps that write']],
    recipes: [
      { title: 'Weekly timesheet totals', saves: '6 h a week', steps: [['shiftboard', 'Friday at 16:00'], ['sheetwise', 'Total hours per person'], ['huddle', 'Post the summary']] },
      { title: 'Log every new lead', saves: '1 h a week', steps: [['formbase', 'Form submitted'], ['sheetwise', 'Add a row'], ['dealpad', 'Create a contact']] },
    ],
  },
  {
    id: 'huddle', name: 'Huddle', category: 'communication', kind: 'Team chat', mark: 'chat', bg: '#C9B8FF', fg: '#2E1F7A',
    tagline: 'Approvals, summaries and alerts where your team already talks.',
    about: [
      'Huddle is where Flowly asks before it acts. Approval steps post a short card in a channel or a direct message, with the draft, the amount and two buttons. One tap and the flow carries on.',
      'Flows can also post daily digests, send alerts when something looks wrong, and start a run when someone types a short command like “/flowly invoice”.',
    ],
    installs: 1610, added: '2024-03-11', setup: 1, plan: 'Starter', builtBy: 'Flowly',
    triggers: ['New message in a channel', 'Message with a keyword', 'Slash command used', 'Reaction added'],
    actions: ['Ask for approval', 'Post a message', 'Send a direct message', 'Start a thread with a summary'],
    scopes: [['Post messages', 'Only in channels you invite Flowly to'], ['Read commands', 'Messages that mention Flowly']],
    recipes: [
      { title: 'Approve big quotes in chat', saves: '45 min a week', steps: [['quotecraft', 'Quote over €5,000'], ['huddle', 'Ask Dana to approve'], ['mailroom', 'Send to the client']] },
      { title: 'Morning digest', saves: '2 h a week', steps: [['calendo', 'Every day at 08:30'], ['ticketry', 'Collect open tickets'], ['huddle', 'Post a short digest']] },
    ],
  },
  {
    id: 'calendo', name: 'Calendo', category: 'scheduling', kind: 'Calendar', mark: 'cal', bg: '#A9D8FF', fg: '#0F3E66',
    tagline: 'Book, move and prepare meetings without the back-and-forth.',
    about: [
      'Calendo connects Flowly to every calendar on your team. Flows can find a free slot across people, book it, add the video link and send a prep note the evening before.',
      'Schedule triggers live here too. Anything that should happen “every Monday at nine” or “the last Friday of the month” starts from a Calendo step.',
    ],
    installs: 1390, added: '2024-03-11', setup: 2, plan: 'Starter', builtBy: 'Flowly',
    triggers: ['Event starts soon', 'New event booked', 'Event cancelled', 'On a schedule you set'],
    actions: ['Find a free slot', 'Create an event', 'Move an event', 'Add guests', 'Send a prep note'],
    scopes: [['Read free and busy', 'For the calendars you connect'], ['Create events', 'Only from flow steps']],
    recipes: [
      { title: 'Kickoff after signing', saves: '1 h per client', steps: [['signly', 'Proposal signed'], ['calendo', 'Book a 45 min kickoff'], ['mailroom', 'Send the agenda']] },
      { title: 'No-show follow-up', saves: '40 min a week', steps: [['calendo', 'Event ended, no join'], ['textline', 'Text a rebooking link'], ['dealpad', 'Log the no-show']] },
    ],
  },
  {
    id: 'ledgerly', name: 'Ledgerly', category: 'finance', kind: 'Accounting', mark: 'ledger', bg: '#0D3B32', fg: '#8EE3B8',
    tagline: 'Bills in, invoices out, and every payment matched to the right line.',
    about: [
      'Ledgerly is the books. Flowly creates bills from supplier emails, raises invoices when work is signed off, and matches incoming payments against open invoices so month end is a review instead of a hunt.',
      'Anything over an amount you choose can wait for a human. Flowly never deletes entries; it only adds and updates, and every change is in the run log.',
    ],
    installs: 1260, added: '2024-04-02', setup: 4, plan: 'Team', builtBy: 'Flowly',
    triggers: ['Invoice becomes overdue', 'Payment received', 'New bill created', 'Invoice marked paid'],
    actions: ['Create a bill', 'Create an invoice', 'Match a payment', 'Add a note to a contact', 'Export a period'],
    scopes: [['Read invoices and bills', 'Needed to match payments'], ['Create entries', 'Bills and invoices only, never deletes']],
    recipes: [
      { title: 'Supplier invoice to bill', saves: '3 h a week', steps: [['mailroom', 'Invoice email arrives'], ['ledgerly', 'Create a bill'], ['huddle', 'Approve if over €1,000']] },
      { title: 'Polite overdue reminders', saves: '2 h a week', steps: [['ledgerly', 'Invoice 7 days overdue'], ['mailroom', 'Send a reminder'], ['sheetwise', 'Log the chase']] },
      { title: 'Payment received thank-you', saves: '30 min a week', steps: [['ledgerly', 'Payment received'], ['mailroom', 'Send a thank-you'], ['dealpad', 'Update the deal']] },
    ],
  },
  {
    id: 'paydesk', name: 'Paydesk', category: 'finance', kind: 'Payments', mark: 'card', bg: '#FF9C7A', fg: '#4A1606',
    tagline: 'Card payments, refunds and payment links that update everything else.',
    about: [
      'When a customer pays through Paydesk, Flowly marks the invoice paid, sends the receipt in your words and lets the team know. Failed payments get a gentle retry email instead of an awkward phone call.',
      'Refunds can be started from a flow, always behind an approval step that shows the amount and the reason.',
    ],
    installs: 940, added: '2024-06-18', setup: 3, plan: 'Team', builtBy: 'Flowly',
    triggers: ['Payment succeeded', 'Payment failed', 'Refund issued', 'Subscription renewed'],
    actions: ['Create a payment link', 'Start a refund (with approval)', 'Find a customer', 'Add a note to a payment'],
    scopes: [['Read payments', 'To keep other tools in sync'], ['Create payment links', 'Only from flow steps']],
    recipes: [
      { title: 'Retry failed payments', saves: '1 h a week', steps: [['paydesk', 'Payment failed'], ['mailroom', 'Send an update link'], ['huddle', 'Tell the account owner']] },
      { title: 'Deposit before booking', saves: '2 h a week', steps: [['bookable', 'Appointment requested'], ['paydesk', 'Send a deposit link'], ['calendo', 'Confirm once paid']] },
    ],
  },
  {
    id: 'driftbox', name: 'Driftbox', category: 'docs', kind: 'File storage', mark: 'box', bg: '#1D6FB8', fg: '#FFFFFF',
    tagline: 'Every attachment filed in the right folder with a name you can find.',
    about: [
      'Flowly saves attachments, signed contracts and exported reports into Driftbox using a naming pattern you set once, like “Client / Year / Month”. Nobody has to remember where things go.',
      'Flows can also create a folder structure for each new client and share it with the right people.',
    ],
    installs: 1120, added: '2024-03-11', setup: 2, plan: 'Starter', builtBy: 'Flowly',
    triggers: ['New file in a folder', 'File shared with you', 'File renamed'],
    actions: ['Save a file', 'Create a folder from a template', 'Share a folder', 'Move or rename a file'],
    scopes: [['Read files', 'Only folders you pick'], ['Write files', 'Only into folders you pick']],
    recipes: [
      { title: 'Client folder on signing', saves: '20 min per client', steps: [['signly', 'Contract signed'], ['driftbox', 'Create client folders'], ['mailroom', 'Share with the client']] },
      { title: 'Receipts into the right month', saves: '1 h a week', steps: [['mailroom', 'Receipt email'], ['driftbox', 'Save to Receipts / Month'], ['ledgerly', 'Attach to the expense']] },
    ],
  },
  {
    id: 'formbase', name: 'Formbase', category: 'sales', kind: 'Forms', mark: 'form', bg: '#FFF2C2', fg: '#8A6400',
    tagline: 'Turn every form answer into the next step, right away.',
    about: [
      'Website enquiries, intake questionnaires and feedback surveys all land in Formbase. Flowly reads each answer, sorts it, and starts the right follow-up while the person is still thinking about you.',
      'Answers can be checked before anything happens: a missing phone number triggers a polite follow-up instead of a dead lead.',
    ],
    installs: 980, added: '2024-05-06', setup: 1, plan: 'Starter', builtBy: 'Flowly',
    triggers: ['New form response', 'Response with a specific answer', 'Survey score below a number'],
    actions: ['Read a response', 'Pre-fill a form link', 'Close a form'],
    scopes: [['Read responses', 'For the forms you connect']],
    recipes: [
      { title: 'Website enquiry to call', saves: '2 h a week', steps: [['formbase', 'Enquiry submitted'], ['dealpad', 'Create a lead'], ['calendo', 'Send a booking link']] },
      { title: 'Unhappy customer alert', saves: '1 h a week', steps: [['formbase', 'Score below 7'], ['huddle', 'Alert the manager'], ['ticketry', 'Open a ticket']] },
    ],
  },
  {
    id: 'signly', name: 'Signly', category: 'docs', kind: 'E-signatures', mark: 'sign', bg: '#2E1F7A', fg: '#C9B8FF',
    tagline: 'Send contracts for signature and start onboarding the moment they are signed.',
    about: [
      'Signly handles the signature. Flowly handles everything around it: filling the contract from the deal, sending it, reminding gently, and starting onboarding the second the last signature lands.',
      'Signed copies are filed automatically and the deal is moved to “Won” without anyone opening the CRM.',
    ],
    installs: 760, added: '2024-07-22', setup: 3, plan: 'Team', builtBy: 'Partner',
    triggers: ['Document signed by all', 'Document viewed', 'Signature declined'],
    actions: ['Send a document from a template', 'Send a reminder', 'Download the signed copy'],
    scopes: [['Send documents', 'From templates you choose'], ['Read status', 'To trigger next steps']],
    recipes: [
      { title: 'New client onboarding', saves: '2 h per client', steps: [['signly', 'Proposal signed'], ['flowly', 'Draft welcome email'], ['taskyard', 'Create 7 kickoff tasks']] },
      { title: 'Nudge unsigned contracts', saves: '45 min a week', steps: [['signly', 'Unsigned after 3 days'], ['mailroom', 'Send a reminder'], ['huddle', 'Tell the deal owner']] },
    ],
  },
  {
    id: 'dealpad', name: 'Dealpad', category: 'sales', kind: 'CRM', mark: 'funnel', bg: '#8EE3B8', fg: '#072A22',
    tagline: 'A CRM that fills itself in from email, forms and calls.',
    about: [
      'Sales notes are the first thing to slip when a team is busy. Flowly creates contacts from new enquiries, logs emails against the right deal and moves deals forward when a proposal is signed.',
      'Stale deals get flagged in a weekly digest with a suggested next step for each.',
    ],
    installs: 870, added: '2024-04-15', setup: 3, plan: 'Team', builtBy: 'Flowly',
    triggers: ['Deal moves stage', 'Deal untouched for a while', 'New contact created'],
    actions: ['Create or update a contact', 'Create a deal', 'Move a deal', 'Log an activity'],
    scopes: [['Read contacts and deals', 'To avoid duplicates'], ['Write contacts and deals', 'Only from flow steps']],
    recipes: [
      { title: 'Stale deal digest', saves: '1 h a week', steps: [['calendo', 'Mondays at 09:00'], ['dealpad', 'Deals quiet for 14 days'], ['huddle', 'Post with next steps']] },
      { title: 'Won deal hand-off', saves: '1 h per client', steps: [['dealpad', 'Deal marked won'], ['taskyard', 'Create the project'], ['mailroom', 'Introduce the team']] },
    ],
  },
  {
    id: 'ticketry', name: 'Ticketry', category: 'operations', kind: 'Helpdesk', mark: 'ticket', bg: '#FFE6DD', fg: '#B5461F',
    tagline: 'Sort, answer and escalate support tickets before anyone opens them.',
    about: [
      'Flowly reads new tickets, tags them by topic and urgency, and answers the simple ones from your help articles. Anything tricky is routed to the right person with a two-line summary.',
      'Customers get an update when their ticket changes status, so the “any news?” emails stop.',
    ],
    installs: 640, added: '2024-08-05', setup: 3, plan: 'Team', builtBy: 'Partner',
    triggers: ['New ticket', 'Ticket waiting too long', 'Ticket status changed'],
    actions: ['Tag a ticket', 'Assign a ticket', 'Reply from a saved answer', 'Close a ticket'],
    scopes: [['Read tickets', 'To sort and summarise'], ['Reply and tag', 'Only from flow steps']],
    recipes: [
      { title: 'Repair status updates', saves: '5 h a week', steps: [['ticketry', 'Status changed'], ['textline', 'Text the customer'], ['sheetwise', 'Log the update']] },
      { title: 'Urgent ticket escalation', saves: '1 h a week', steps: [['ticketry', 'Tagged urgent'], ['huddle', 'Alert the on-call person'], ['calendo', 'Hold 30 minutes']] },
    ],
  },
  {
    id: 'shiftboard', name: 'Shiftboard', category: 'scheduling', kind: 'Rotas and timesheets', mark: 'shift', bg: '#072A22', fg: '#FFD23F',
    tagline: 'Rotas, timesheets and reminders that chase people so you don’t have to.',
    about: [
      'Shiftboard holds who works when. Flowly reminds people to submit hours, totals them on Friday and flags anyone over their contract before payroll runs.',
      'When someone calls in sick, a flow can offer the shift to the people who are free, first come first served.',
    ],
    installs: 590, added: '2024-09-10', setup: 2, plan: 'Team', builtBy: 'Partner',
    triggers: ['Timesheet missing', 'Shift unfilled', 'Week closed'],
    actions: ['Send a reminder', 'Offer a shift', 'Export hours', 'Approve a timesheet'],
    scopes: [['Read rotas and hours', 'For totals and reminders'], ['Offer shifts', 'Only from flow steps']],
    recipes: [
      { title: 'Monday timesheet chase', saves: '6 h a week', steps: [['shiftboard', 'Timesheet missing'], ['huddle', 'Nudge the person'], ['sheetwise', 'Post the totals']] },
      { title: 'Fill a sick shift', saves: '1 h each time', steps: [['shiftboard', 'Shift unfilled'], ['textline', 'Text free staff'], ['shiftboard', 'Assign first yes']] },
    ],
  },
  {
    id: 'stockroom', name: 'Stockroom', category: 'operations', kind: 'Inventory', mark: 'stack', bg: '#E2F2FF', fg: '#1D6FB8',
    tagline: 'Reorder before you run out, without counting twice.',
    about: [
      'Stockroom tracks what is on the shelf. Flowly watches the counts, drafts purchase orders when items drop below your limit, and sends them to the right supplier once someone approves.',
      'When the delivery arrives, the counts are updated from the packing slip email.',
    ],
    installs: 410, added: '2025-01-20', setup: 3, plan: 'Team', builtBy: 'Partner',
    triggers: ['Stock below a limit', 'Delivery received', 'Item out of stock'],
    actions: ['Update a count', 'Draft a purchase order', 'Mark an item unavailable'],
    scopes: [['Read stock', 'To watch limits'], ['Update counts', 'Only from flow steps']],
    recipes: [
      { title: 'Flour reorder', saves: '2 h a week', steps: [['stockroom', 'Flour below 40 kg'], ['huddle', 'Ask the baker to approve'], ['mailroom', 'Send the order']] },
      { title: 'Sold out on the shop', saves: '30 min a week', steps: [['stockroom', 'Item out of stock'], ['shopfront', 'Hide the product'], ['huddle', 'Tell the team']] },
    ],
  },
  {
    id: 'notewell', name: 'Notewell', category: 'docs', kind: 'Docs and wikis', mark: 'page', bg: '#F3F6EF', fg: '#0D3B32',
    tagline: 'Meeting notes, reports and handbooks written for you, filed where they belong.',
    about: [
      'Flowly writes into Notewell: weekly reports from your numbers, meeting notes from the call summary, and a page for each new client with everything the team needs to know.',
      'Your help articles in Notewell are also what Flowly reads when it answers a customer question, so keeping them current pays off twice.',
    ],
    installs: 520, added: '2024-10-01', setup: 2, plan: 'Starter', builtBy: 'Flowly',
    triggers: ['Page updated', 'New page in a space', 'Comment mentions you'],
    actions: ['Create a page from a template', 'Append to a page', 'Find a page'],
    scopes: [['Read pages', 'In spaces you connect'], ['Create pages', 'Only from flow steps']],
    recipes: [
      { title: 'Friday report', saves: '2 h a week', steps: [['sheetwise', 'Friday at 15:00'], ['notewell', 'Write the weekly report'], ['huddle', 'Share the link']] },
      { title: 'Client handbook page', saves: '30 min per client', steps: [['dealpad', 'Deal won'], ['notewell', 'Create the client page'], ['taskyard', 'Link it to the project']] },
    ],
  },
  {
    id: 'bookable', name: 'Bookable', category: 'scheduling', kind: 'Appointments', mark: 'mark', bg: '#5B3FD1', fg: '#FFFFFF',
    tagline: 'Online booking for clinics, studios and shops, with the reminders done.',
    about: [
      'Bookable takes appointments; Flowly makes sure people turn up. Confirmations, reminders the day before, intake forms and a rebooking link when plans change all go out on their own.',
      'Practices use it to cut no-shows and to stop the front desk from spending mornings on the phone.',
    ],
    installs: 690, added: '2024-11-12', setup: 2, plan: 'Starter', builtBy: 'Partner',
    triggers: ['Appointment booked', 'Appointment tomorrow', 'Appointment cancelled', 'No-show recorded'],
    actions: ['Confirm an appointment', 'Offer open slots', 'Cancel with a message'],
    scopes: [['Read appointments', 'To send reminders'], ['Change appointments', 'Only from flow steps']],
    recipes: [
      { title: 'Reminder the day before', saves: '4 h a week', steps: [['bookable', 'Appointment tomorrow'], ['textline', 'Send a reminder'], ['bookable', 'Confirm on reply']] },
      { title: 'Intake before the visit', saves: '2 h a week', steps: [['bookable', 'Appointment booked'], ['formbase', 'Send the intake form'], ['notewell', 'Add to the patient page']] },
    ],
  },
  {
    id: 'textline', name: 'Textline', category: 'communication', kind: 'SMS', mark: 'sms', bg: '#2BB673', fg: '#FFFFFF',
    tagline: 'Short text messages for the updates people actually read.',
    about: [
      'Some updates belong in a text: your bike is ready, your appointment is tomorrow, your order is on its way. Flowly sends them from your business number and reads the replies.',
      'Replies like “yes”, “no” or “move it” can drive the next step without anyone checking the phone.',
    ],
    installs: 580, added: '2025-02-03', setup: 2, plan: 'Team', builtBy: 'Partner',
    triggers: ['Text received', 'Reply contains a word'],
    actions: ['Send a text', 'Send a text and wait for a reply'],
    scopes: [['Send texts', 'From your business number'], ['Read replies', 'To continue flows']],
    recipes: [
      { title: 'Ready for pickup', saves: '3 h a week', steps: [['ticketry', 'Repair marked done'], ['textline', 'Text the customer'], ['paydesk', 'Include a pay link']] },
    ],
  },
  {
    id: 'shopfront', name: 'Shopfront', category: 'sales', kind: 'Online store', mark: 'shop', bg: '#FFD23F', fg: '#B5461F',
    tagline: 'Orders, stock and customers kept in step with the rest of the business.',
    about: [
      'When an order comes in through Shopfront, Flowly updates stock, books the courier, sends a personal thank-you to first-time buyers and asks for a review a week after delivery.',
      'Wholesale orders over an amount you set can pause for a quick look before they are confirmed.',
    ],
    installs: 470, added: '2025-03-17', setup: 3, plan: 'Team', builtBy: 'Partner',
    triggers: ['New order', 'Order refunded', 'First order from a customer'],
    actions: ['Update a product', 'Hide or show a product', 'Add an order note'],
    scopes: [['Read orders', 'To start follow-ups'], ['Edit products', 'Only from flow steps']],
    recipes: [
      { title: 'First-order thank-you', saves: '1 h a week', steps: [['shopfront', 'First order'], ['flowly', 'Write a short note'], ['mailroom', 'Send from the owner']] },
      { title: 'Review request', saves: '1 h a week', steps: [['shopfront', 'Delivered 7 days ago'], ['reviewly', 'Send a review link'], ['sheetwise', 'Log the request']] },
    ],
  },
  {
    id: 'taskyard', name: 'Taskyard', category: 'operations', kind: 'Projects and tasks', mark: 'kanban', bg: '#A9D8FF', fg: '#072A22',
    tagline: 'Projects that set themselves up, with tasks assigned and dated.',
    about: [
      'Every new client or job tends to need the same checklist. Flowly creates the project in Taskyard from a template, assigns the tasks to the right people and sets due dates from the kickoff date.',
      'When the last task closes, the flow can raise the invoice and ask the client for feedback.',
    ],
    installs: 1010, added: '2024-04-02', setup: 2, plan: 'Starter', builtBy: 'Flowly',
    triggers: ['Task completed', 'All tasks done', 'Task overdue'],
    actions: ['Create a project from a template', 'Create a task', 'Assign a task', 'Move a task'],
    scopes: [['Read projects', 'To follow progress'], ['Create tasks', 'Only from flow steps']],
    recipes: [
      { title: 'Kickoff checklist', saves: '1 h per client', steps: [['signly', 'Proposal signed'], ['taskyard', 'Create 7 kickoff tasks'], ['calendo', 'Book the kickoff']] },
      { title: 'Invoice on delivery', saves: '1 h per project', steps: [['taskyard', 'All tasks done'], ['ledgerly', 'Raise the invoice'], ['formbase', 'Ask for feedback']] },
    ],
  },
  {
    id: 'hireloop', name: 'Hireloop', category: 'operations', kind: 'Recruiting', mark: 'loop', bg: '#FF9C7A', fg: '#072A22',
    tagline: 'Every applicant gets a reply, and every new hire a proper first day.',
    about: [
      'Hiring at a small company usually means applicants who never hear back. Flowly acknowledges every application, books interviews from the shortlist and sends a kind no when a role is filled.',
      'Once someone accepts, their accounts, first-week calendar and welcome pack are prepared before day one.',
    ],
    installs: 330, added: '2025-06-09', setup: 3, plan: 'Team', builtBy: 'Partner',
    triggers: ['New applicant', 'Candidate moved stage', 'Offer accepted'],
    actions: ['Move a candidate', 'Send a message', 'Schedule an interview'],
    scopes: [['Read applicants', 'For the roles you connect'], ['Message candidates', 'Only from flow steps']],
    recipes: [
      { title: 'First-day welcome', saves: '3 h per hire', steps: [['hireloop', 'Offer accepted'], ['calendo', 'Book first-week sessions'], ['taskyard', 'Create the setup list']] },
    ],
  },
  {
    id: 'payrollo', name: 'Payrollo', category: 'finance', kind: 'Payroll', mark: 'coins', bg: '#ECE6FF', fg: '#5B3FD1',
    tagline: 'Hours and expenses ready for payroll, checked before the run.',
    about: [
      'Flowly gathers approved hours from Shiftboard and expenses from Ledgerly, checks them against contracts and sends one clean file to Payrollo before the cut-off.',
      'Anything unusual, like overtime above a limit, waits for a manager to look at it.',
    ],
    installs: 290, added: '2025-08-25', setup: 4, plan: 'Business', builtBy: 'Partner',
    triggers: ['Payroll cut-off in 2 days', 'Payslips issued'],
    actions: ['Upload hours', 'Add an expense claim', 'Notify employees'],
    scopes: [['Upload payroll data', 'Hours and expenses only']],
    recipes: [
      { title: 'Payroll prep', saves: '4 h a month', steps: [['payrollo', 'Cut-off in 2 days'], ['shiftboard', 'Export approved hours'], ['huddle', 'Ask for a final check']] },
    ],
  },
  {
    id: 'reviewly', name: 'Reviewly', category: 'operations', kind: 'Reviews', mark: 'star', bg: '#0F3E66', fg: '#FFD23F',
    tagline: 'Ask for reviews at the right moment and answer every one.',
    about: [
      'Happy customers rarely leave reviews unless asked. Flowly asks at the right moment, after the job is done and the invoice is paid, and drafts a reply to every new review for you to approve.',
      'Low ratings go straight to the owner with the full history of that customer.',
    ],
    installs: 360, added: '2025-05-12', setup: 2, plan: 'Team', builtBy: 'Partner',
    triggers: ['New review', 'Rating below a number'],
    actions: ['Send a review request', 'Post a reply (with approval)'],
    scopes: [['Read reviews', 'For your business profile'], ['Post replies', 'Only after approval']],
    recipes: [
      { title: 'Reply to every review', saves: '1 h a week', steps: [['reviewly', 'New review'], ['flowly', 'Draft a reply'], ['huddle', 'Approve and post']] },
    ],
  },
  {
    id: 'meetroom', name: 'Meetroom', category: 'scheduling', kind: 'Video calls', mark: 'cam', bg: '#D5F5E3', fg: '#16774C',
    tagline: 'Call links, summaries and action items, without anyone taking notes.',
    about: [
      'Flowly adds a Meetroom link to every booked call and, when the call ends, turns the summary into action items in Taskyard and a short recap email to everyone who joined.',
      'Recordings are only read when you allow it, and the summaries stay in your workspace.',
    ],
    installs: 450, added: '2025-04-07', setup: 2, plan: 'Team', builtBy: 'Partner',
    triggers: ['Call ended', 'Summary ready'],
    actions: ['Create a call link', 'Get the call summary'],
    scopes: [['Create meetings', 'For events Flowly books'], ['Read summaries', 'Only when you turn it on']],
    recipes: [
      { title: 'Recap after every call', saves: '2 h a week', steps: [['meetroom', 'Summary ready'], ['taskyard', 'Create action items'], ['mailroom', 'Send the recap']] },
    ],
  },
  {
    id: 'quotecraft', name: 'Quotecraft', category: 'sales', kind: 'Proposals and quotes', mark: 'quote', bg: '#B5461F', fg: '#FFF2C2',
    tagline: 'Quotes that go out the same day and follow up on their own.',
    about: [
      'Flowly builds Quotecraft proposals from the enquiry and your price list, so a quote goes out the same day. Big quotes wait for approval; the rest go straight to the client.',
      'If a quote is opened but not accepted, a polite follow-up goes out after a few days.',
    ],
    installs: 520, added: '2025-07-14', setup: 3, plan: 'Team', builtBy: 'Partner',
    triggers: ['Quote viewed', 'Quote accepted', 'Quote expiring'],
    actions: ['Create a quote from a template', 'Send a quote', 'Mark as won or lost'],
    scopes: [['Create quotes', 'From your templates'], ['Read status', 'To start follow-ups']],
    recipes: [
      { title: 'Same-day quotes', saves: '4 h a week', steps: [['formbase', 'Enquiry submitted'], ['quotecraft', 'Build the quote'], ['huddle', 'Approve if over €5,000']] },
    ],
  },
  {
    id: 'webhooks', name: 'Webhooks', category: 'operations', kind: 'Developer tools', mark: 'hook', bg: '#0F2A23', fg: '#8EE3B8',
    tagline: 'Send and receive JSON from anything with a URL.',
    about: [
      'For the tools that are not in the directory yet. Every flow can start from a unique webhook address, and any step can call an outside URL with the data from earlier steps.',
      'Requests are signed, retried with backoff and logged in full, so you can see exactly what was sent and what came back.',
    ],
    installs: 380, added: '2024-03-11', setup: 5, plan: 'Team', builtBy: 'Flowly',
    triggers: ['Webhook received'],
    actions: ['Call a URL', 'Send JSON', 'Wait for a callback'],
    scopes: [['Outgoing requests', 'Only to addresses you add']],
    recipes: [
      { title: 'Sync with an in-house tool', saves: 'Varies', steps: [['webhooks', 'Webhook received'], ['sheetwise', 'Update the row'], ['webhooks', 'Call back with the result']] },
    ],
  },
];

export const flowlyApp = { id: 'flowly', name: 'Flowly', bg: '#0D3B32', fg: '#8EE3B8', mark: 'waves' };
export const appById = (id) => integrations.find((a) => a.id === id);

export const plans = [
  {
    id: 'starter', name: 'Starter', for: 'For trying Flowly on one or two routines.', m: 0, y: 0, seatsMax: 3, runs: 500,
    cta: 'Start free', features: ['Up to 3 team members', '5 active flows', '500 runs a month', '7 days of run history', 'Email support'],
  },
  {
    id: 'team', name: 'Team', for: 'For small teams running the business on Flowly.', m: 24, y: 19, seatsMax: 50, runs: 10000, popular: true,
    cta: 'Start 14-day trial', features: ['Unlimited flows', '10,000 runs a month', 'Approvals in chat and email', 'One year of run history', 'Priority support'],
  },
  {
    id: 'business', name: 'Business', for: 'For growing teams with security reviews.', m: 49, y: 39, seatsMax: 500, runs: 100000,
    cta: 'Talk to us', features: ['100,000 runs a month', 'Single sign-on and audit log', 'Custom data retention', 'Onboarding call with our team', 'Invoice billing'],
  },
];

export const compare = [
  { group: 'Flows', rows: [
    ['Active flows', '5', 'Unlimited', 'Unlimited'],
    ['Runs included each month', '500', '10,000', '100,000'],
    ['Extra runs', 'Not available', '€8 per 1,000', '€5 per 1,000'],
    ['Describe a flow in plain words', true, true, true],
    ['Test against last week’s data', true, true, true],
    ['Branches and conditions', false, true, true],
  ] },
  { group: 'People', rows: [
    ['Team members', 'Up to 3', 'Up to 50', 'Unlimited'],
    ['Approvals in chat and email', false, true, true],
    ['Roles and permissions', false, 'Basic', 'Custom roles'],
  ] },
  { group: 'Security and support', rows: [
    ['EU data residency (Frankfurt)', true, true, true],
    ['Run history', '7 days', '1 year', 'Custom'],
    ['Single sign-on', false, false, true],
    ['Audit log', false, false, true],
    ['Support', 'Email', 'Priority email and chat', 'Named contact'],
  ] },
];

export const billingFaq = [
  ['What counts as a run?', 'One run is one trip through a flow, however many steps it has. A flow that files an invoice, asks for approval and posts in chat is still one run.'],
  ['What happens if we go over our runs?', 'Nothing stops. On Team and Business, extra runs are billed at the end of the month at the rate in the table. On Starter, flows pause until the next month and we email you first.'],
  ['Do approvers need a paid seat?', 'No. Anyone can approve a step from chat or email without a Flowly seat. Seats are only for people who build or edit flows.'],
  ['Can we switch between monthly and yearly?', 'Yes, at any time. Moving to yearly is charged pro rata straight away. Moving to monthly takes effect at the end of your yearly term.'],
  ['Do you offer discounts for charities and schools?', 'Registered charities and schools get Team at half price. Email hello@flowly.app with your registration number.'],
];

export const releases = [
  { v: '3.8', date: '2026-12-02', tag: 'new', title: 'Approve any step from your team chat', body: 'Approval steps can now post a card in Huddle with the full draft, the amount and two buttons. Approvers no longer need to open Flowly, or have a seat.', points: ['Works in channels and direct messages', 'Approvers see the exact text that will be sent', 'Reminders after 2 hours, escalation after 6'], visual: 'approve' },
  { v: '3.7.2', date: '2026-11-21', tag: 'fixed', title: 'Webhook retries no longer double-send', body: 'A small number of webhook steps retried after a timeout even though the first call had succeeded. Retries now carry an idempotency key, so the receiving tool can ignore duplicates.', points: ['Affected 0.04% of webhook runs in November', 'Every affected team was emailed on 19 November'] },
  { v: '3.7', date: '2026-11-10', tag: 'new', title: 'Test a flow against last week', body: 'Before switching a flow on, replay it against the real events from the last seven days. You see every step, every draft and every change it would have made, without anything leaving your workspace.', points: ['Side-by-side view of what would happen', 'Mark a step as wrong and Flowly suggests a fix'], visual: 'replay' },
  { v: '3.6.4', date: '2026-10-28', tag: 'improved', title: 'Run history loads four times faster', body: 'We rebuilt how run history is stored. Busy workspaces with more than 50,000 runs a month now open the history page in under a second.', points: ['Search by any field a run touched', 'Filter by flow, person or outcome'] },
  { v: '3.6', date: '2026-10-07', tag: 'new', title: 'Stockroom and Hireloop join the directory', body: 'Two of the most requested integrations. Reorder stock behind an approval step, and make sure every applicant hears back.', points: ['12 new triggers and actions', 'Recipes for bakeries, shops and agencies'] },
  { v: '3.5.1', date: '2026-09-19', tag: 'improved', title: 'Drafts sound more like you', body: 'Flowly now learns your tone from the last 50 emails your team sent, not just the first ones. You can also pin example emails to a flow.', points: ['Per-flow tone examples', 'A “shorter” and “warmer” button on every draft'] },
  { v: '3.5', date: '2026-09-02', tag: 'new', title: 'Branches you can read', body: 'Conditions now read as plain sentences, like “If the project is over €5,000”. Branches are drawn side by side in the canvas, with a count of how many runs went each way.', points: ['Up to six branches per condition', 'Runs-per-branch counts on the canvas'], visual: 'branch' },
  { v: '3.4.3', date: '2026-08-14', tag: 'fixed', title: 'Calendar steps respect time zones', body: 'Booking steps sometimes used the flow owner’s time zone instead of the guest’s. Every Calendo step now shows the time zone it will use before you save.', points: [] },
  { v: '3.4', date: '2026-07-22', tag: 'improved', title: 'Weekly savings report', body: 'Every Monday, flow owners get a one-page report: runs, hours saved, anything that needed a human, and one suggestion for a routine to automate next.', points: ['Turn it off per person', 'Share it to a Huddle channel'] },
  { v: '3.3', date: '2026-06-30', tag: 'new', title: 'Single sign-on for Business', body: 'Business workspaces can now require sign-in through their identity provider, with automatic account setup for new staff and removal when they leave.', points: ['SAML and OpenID Connect', 'Audit log of every sign-in'] },
];

export const stories = [
  {
    id: 'marlow', company: 'Marlow & Finch', industry: 'Design studio', city: 'Rotterdam', team: 14,
    img: '1524758631624-e2822e304c36', person: 'Lena Hartmann', role: 'Operations lead', face: '1544005313-94ddf0286df2',
    quote: 'We used to lose every Monday morning chasing timesheets. Now Flowly nudges people, totals the hours and posts the summary in our channel before I’ve had my coffee.',
    before: '6 h', after: '20 min', metric: 'on Monday admin', flows: 18,
    story: 'Marlow & Finch started with timesheets, then onboarding: a signed proposal now creates the client folder, kickoff tasks and a welcome email that Lena approves in chat.',
  },
  {
    id: 'harbor', company: 'Harbor Dental', industry: 'Dental practice', city: 'Utrecht', team: 22,
    img: '1629909613654-28e377c37b09', person: 'Tom Brennan', role: 'Practice manager', face: '1472099645785-5658abf4ff4e',
    quote: 'The approval step sold me. Anything that goes to a patient waits for a human click. Everything else just happens.',
    before: '31%', after: '9%', metric: 'missed appointments', flows: 11,
    story: 'Reminders, intake forms and rebooking links go out on their own. The front desk spends mornings with patients instead of on the phone.',
  },
  {
    id: 'northloop', company: 'Northloop Cycles', industry: 'Bike shop and repairs', city: 'Haarlem', team: 6,
    img: '1485965120184-e220f721d03e', person: 'Marco Alves', role: 'Owner', face: '1507003211169-0a1dd7228f2d',
    quote: 'I described our repair intake in two sentences and it built the whole flow. Customers get status updates without me picking up the phone.',
    before: '40', after: '6', metric: 'status calls a week', flows: 7,
    story: 'Every repair ticket now texts the customer when it changes status, with a payment link when the bike is ready.',
  },
  {
    id: 'brightside', company: 'Brightside Bakery', industry: 'Bakery, two shops', city: 'Leiden', team: 19,
    img: '1509440159596-0249088772ff', person: 'Priya Raman', role: 'Co-owner', face: '1531123897727-8f129e1688ce',
    quote: 'Supplier invoices used to sit in my inbox for a week. Now they are in the books the same morning, and I only see the big ones.',
    before: '9 days', after: 'same day', metric: 'to book a supplier invoice', flows: 9,
    story: 'Invoices are read from email, matched to purchase orders and filed. Anything over €1,000 waits for Priya’s approval in chat.',
  },
  {
    id: 'kestrel', company: 'Kestrel Legal', industry: 'Law firm', city: 'The Hague', team: 31,
    img: '1497366216548-37526070297c', person: 'Sanne de Wit', role: 'Office manager', face: '1573496359142-b8d87734a5a2',
    quote: 'We needed something our security review would sign off on. Frankfurt hosting and the audit log got us there in one meeting.',
    before: '3 days', after: '4 hours', metric: 'to open a new matter', flows: 23,
    story: 'Conflict checks, engagement letters and matter folders are prepared the moment a new client is approved.',
  },
  {
    id: 'pinecrest', company: 'Pinecrest Realty', industry: 'Estate agency', city: 'Amersfoort', team: 12,
    img: '1556740758-90de374c12ad', person: 'Ruben Okafor', role: 'Managing agent', face: '1500648767791-00dcc994a43e',
    quote: 'Every viewing request gets an answer within two minutes now, at nine at night too. That alone pays for it.',
    before: '5 h', after: '2 min', metric: 'to answer a viewing request', flows: 8,
    story: 'Viewing requests are answered with open slots, booked into the agent’s calendar and followed up the next morning.',
  },
];

export const unsplash = (id, w, q = 75, h) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ''}&q=${q}`;
