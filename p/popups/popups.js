'use strict';
/* PHO-665 Labs page. Part 1 is read from Phoenix main (see SHA); Part 2 draws option A; Part 3 maps one to the other. */
const SHA = '04b52db';
const $ = (s) => document.querySelector(s);
const LAPW = 1440, LAPH = 900, PHW = 390, PHH = 844;

/* ── Part 1: every pop-up today ───────────────────────────────────────────── */
const GROUPS = {
  sideDim: { t: 'Side panels over a dimmed page', n: 'The shared SidePanel (documents/pieces.tsx): 520 wide, the page dimmed behind it; a sheet 94% tall on a phone. Built once, used by Documents, Products, Settings, Tracks and Training, but it lives outside the kit and misses focus return, the focus trap and the home-bar padding (PHO-559).' },
  beside: { t: 'Side panels beside the page', n: 'No dim: the list behind stays live. Each one is built by hand, with its own bar, its own width and its own phone shape.' },
  sheetSide: { t: 'The kit’s sheet, drawn as a side panel', n: 'kit/Sheet.tsx: 440 wide on a laptop, the page dimmed; a bottom sheet that fits its content, up to 85%, on a phone. Its title and × scroll away with the body.' },
  centerSheet: { t: 'The kit’s sheet, centered', n: 'The same kit/Sheet.tsx with `centered`: 440 in the middle of the window (640 with `wide`). The member’s own pop-up and the owner paying Zana.' },
  dialog: { t: 'Centered dialogs', n: 'The shared CenterDialog (people/pieces.tsx): 460 in the middle, a bottom sheet that fits its content on a phone. Many open over a side panel today. Locked, it is the window turned to a member: 640, the page blurred, the whole screen on a phone.' },
  wizard: { t: 'Wizards', n: 'kit/Wizard.tsx: 600 × 660 in the middle, the whole screen on a phone. Never scrolls; what does not fit is another step.' },
  other: { t: 'Other centered and full-window views, by hand', n: 'Each with its own size, outside every shared piece.' },
  popover: { t: 'Popovers attached to their button', n: 'The shared Popover (people/pieces.tsx): 420, under its button, no dim on a laptop; a bottom sheet on a phone. Drawn inside its parent, so a scrolling panel can clip it.' },
  interim: { t: 'Interim screens', n: 'Panel.tsx, the screens built before the final look: a 352 side column and a 360 centered pop-up. §15 governs them until each is rebuilt.' },
};
const PH = { side94: 'Sheet, 94% tall', fit85: 'Sheet that fits, up to 85%', full: 'Whole screen', underbar: 'Whole screen under the top bar', s88: 'Sheet, 88% tall', fit: 'Sheet that fits its content' };

// map kinds: over | beside | wide | dialog | member | wizard | step | popover | picker | keep | interim
const P = [
  // side panels over a dimmed page (SidePanel 520)
  { g: 'sideDim', name: 'Edit text', from: 'A Document’s page', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'Change (how it’s signed, who owes it, sign again)', from: 'A Document’s page', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'New document', sub: 'The wizard’s steps inside the panel', from: 'Documents', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'A person, from a Document’s page', sub: 'Sign on this device', from: 'A Document’s page', w: 520, ph: PH.side94, b: 'shared', m: { k: 'beside', nw: 520, how: 'Becomes her one person panel, signing as a step inside it.', q: 5 } },
  { g: 'sideDim', name: 'A product', sub: 'Edit, Tax on this product, Stop selling: steps of one panel', from: 'Money › Products', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'New product', sub: 'kit Wizard in its panel shape', from: 'Money › Products', w: 520, ph: PH.side94, b: 'kit', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'A class type, new or edit', from: 'Settings › Classes', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'A Settings row (its field and Save)', from: 'Settings', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'A track', from: 'Settings › Tracks', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'Move a track’s people', from: 'Settings › Tracks', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'Week 3 (a program’s week)', from: 'Training › a program', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'New phase or Edit phase', from: 'Training › a program', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'Who has this program', from: 'Training › a program', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'A part’s details', from: 'Training › a day', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'Video link', from: 'Training › a day', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'Day link', from: 'Training › a day', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'From library', from: 'Training › a day', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'Who it reaches', from: 'Training › a day', w: 520, ph: PH.side94, b: 'shared', m: { k: 'over', nw: 520, how: 'Moves to the kit’s panel; no change of size.' } },
  { g: 'sideDim', name: 'Program settings', sub: 'Sections in two columns', from: 'Training › a program', w: 720, ph: PH.side94, b: 'shared', m: { k: 'wide', nw: 720, how: 'The one wide panel; no change of size.' } },

  // beside the page, by hand
  { g: 'beside', name: 'María’s person panel', sub: '↑ ↓, Full page, ⋯ and ×; a person from a roster replaces the roster inside it', from: 'People, a class roster, Money, Today', w: 520, ph: PH.underbar, b: 'hand', m: { k: 'beside', nw: 520, how: 'Moves to the kit’s panel, beside the page. Same width. Gains focus return, the trap and the home-bar padding.', q: 4 } },
  { g: 'beside', name: 'A class and its roster', sub: 'Edit class opens inside it', from: 'Schedule, Today, a person’s class', w: 520, ph: PH.underbar, b: 'hand', m: { k: 'beside', nw: 520, how: 'Moves to the kit’s panel, beside the page. Same width.', q: 4 } },
  { g: 'beside', name: 'A payment', sub: 'Squeezes the Money list beside it; Receipt, Refund', from: 'Money, Today', w: 440, ph: PH.s88, b: 'hand', m: { k: 'beside', nw: 520, how: 'Moves to the kit’s panel, beside the list, 80 wider.', q: 1, named: true } },
  { g: 'beside', name: 'Collect', sub: 'Who, what, how, done; over the person panel when opened from her', from: 'A person panel, Money, Owed, Today', w: 480, ph: PH.full, b: 'hand', m: { k: 'step', nw: 520, how: 'From a person: a step inside her panel, ‹ María; the edge never moves. From Money or Today: its own panel over the page at 520. “Discard this sale?” becomes the unsaved footer.', named: true } },

  // kit sheet, side
  { g: 'sheetSide', name: 'Add person', from: 'People', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'Add lead', from: 'People › Leads', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'Add staff', from: 'People › Staff', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'Invite people', from: 'People', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'Post a bulletin or Change the bulletin', from: 'Today', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'Add a method', from: 'Settings › Payments', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'A payment method', from: 'Settings › Payments', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'A business and its acts', from: 'Zana HQ › Businesses', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'Give or change a program', from: 'A person’s Training page', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'A signed copy', from: 'A person’s Documents page', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone; title and × stay put.' } },
  { g: 'sheetSide', name: 'Her plan', sub: 'Stop renewal and All payments as steps, ‹ Your plan', from: 'Member app › Home', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: 'Stays a side panel (not buying), 80 wider.', named: true } },
  { g: 'sheetSide', name: 'Your score', from: 'Member app › Training', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'over', nw: 520, how: '80 wider; a sheet 94% tall on a phone.' } },

  // kit sheet, centered
  { g: 'centerSheet', name: 'Her pop-up: a class, Book, Buy, checkout, Cancel, the bulletin', from: 'Member app', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'member', nw: 460, how: 'Stays centered, at the dialog’s 460: 20 wider. Checkout keeps its sticky foot under her tabs.', q: 7 } },
  { g: 'centerSheet', name: 'Change your card or Update your card', from: 'Settings › Zana plan', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'member', nw: 460, how: 'Stays centered at 460: the owner paying Zana is her own buying.', q: 6 } },
  { g: 'centerSheet', name: 'Cancel Zana plan', from: 'Settings › Zana plan', w: 440, ph: PH.fit85, b: 'kit', m: { k: 'dialog', nw: 460, how: 'A question: the dialog, 20 wider.' } },
  { g: 'centerSheet', name: 'A widget’s All or Details', sub: 'A class, person or payment opens beside it as a side panel; the list fades', from: 'Today', w: 640, ph: PH.fit85, b: 'kit', m: { k: 'keep', nw: 600, how: 'No kind under A holds a list with a panel beside it.', q: 2 } },

  // centered dialogs
  { g: 'dialog', name: 'You have changes that aren’t on your page yet', from: 'Business page editor', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'A question; no change.' } },
  { g: 'dialog', name: 'Your unpublished changes are here', from: 'Business page editor', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'A question; no change.' } },
  { g: 'dialog', name: 'Email 4 people?', from: 'A Document’s page', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'A question; no change.' } },
  { g: 'dialog', name: 'Discard this sale?', from: 'Over Collect', w: 460, ph: PH.fit, b: 'shared', m: { k: 'step', nw: 520, how: 'Becomes the unsaved footer inside Collect: Unsaved changes · Keep editing / Discard. No second box.' } },
  { g: 'dialog', name: 'Paid on another day?', sub: 'A date and a time', from: 'Over Collect', w: 460, ph: PH.fit, b: 'shared', m: { k: 'step', nw: 520, how: 'A small form, not a question: a step inside Collect, ‹ Collect.', q: 3 } },
  { g: 'dialog', name: 'Cancel a plan', from: 'Over María’s panel (Manage plan)', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'Her panel’s own question, over her panel; no change.' } },
  { g: 'dialog', name: 'Turn renewal back on', from: 'Over María’s panel', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'Her panel’s own question, over her panel; no change.' } },
  { g: 'dialog', name: 'Cancel a class', from: 'Schedule, over the class panel', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'A question; no change.' } },
  { g: 'dialog', name: 'Cancel several classes', from: 'Schedule', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'A question; no change.' } },
  { g: 'dialog', name: 'This class or this and following?', from: 'The class form', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'A question; no change.' } },
  { g: 'dialog', name: 'Saved (who was told)', from: 'The class form', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'A report after the save; stays a dialog.' } },
  { g: 'dialog', name: 'Repeats', sub: 'Two versions: new class, and a change to a repeating one', from: 'The class form', w: 460, ph: PH.fit, b: 'shared', m: { k: 'step', nw: 520, how: 'A small form, not a question: a step inside the class panel, ‹ New class.', q: 3 } },
  { g: 'dialog', name: 'Booking', from: 'The class form', w: 460, ph: PH.fit, b: 'shared', m: { k: 'step', nw: 520, how: 'A small form: a step inside the class panel.', q: 3 } },
  { g: 'dialog', name: 'With (the coach)', from: 'The class form', w: 460, ph: PH.fit, b: 'shared', m: { k: 'step', nw: 520, how: 'A small form: a step inside the class panel.', q: 3 } },
  { g: 'dialog', name: 'Meeting link', from: 'The class form', w: 460, ph: PH.fit, b: 'shared', m: { k: 'step', nw: 520, how: 'A small form: a step inside the class panel.', q: 3 } },
  { g: 'dialog', name: 'Pull out of a class', from: 'My schedule (coach)', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'A question; no change.' } },
  { g: 'dialog', name: 'Class type filter', from: 'Schedule on a phone', w: 460, ph: PH.fit, b: 'shared', m: { k: 'picker', nw: 420, how: 'A pick list, not a question: a picker, on the top layer.' } },
  { g: 'dialog', name: 'A refused check-in: the reason and the ways out', from: 'Over the class panel', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'The panel’s own question; no change.' } },
  { g: 'dialog', name: 'Which class to check in?', from: 'Over the class panel', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'The panel’s own question; no change.' } },
  { g: 'dialog', name: 'Give free access', from: 'Over the class panel', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'The panel’s own question; no change.' } },
  { g: 'dialog', name: 'Book someone (a walk-in)', sub: 'A search box', from: 'Over the class panel', w: 460, ph: PH.fit, b: 'shared', m: { k: 'step', nw: 520, how: 'A search, not a question: a step inside the class panel, ‹ 6:00 CrossFit.', q: 3 } },
  { g: 'dialog', name: 'Book or charge a walk-in (the one prompt)', from: 'Over the class panel', w: 460, ph: PH.fit, b: 'shared', m: { k: 'dialog', nw: 460, how: 'The panel’s own question; no change.' } },
  { g: 'dialog', name: 'The member’s window', sub: 'The screen turned to her to sign or pay; locked, page blurred', from: 'Collect, a Document’s page', w: 640, ph: PH.full, b: 'shared', m: { k: 'wizard', nw: 600, how: 'The wizard’s width: 40 narrower. Still locked, still the whole screen on a phone.', named: true } },

  // wizards
  { g: 'wizard', name: 'Get started', from: 'Today', w: 600, ph: PH.full, b: 'kit', m: { k: 'wizard', nw: 600, how: 'No change.' } },
  { g: 'wizard', name: 'Sign a document', sub: 'Inside Book or Buy', from: 'Member app', w: 600, ph: PH.full, b: 'kit', m: { k: 'wizard', nw: 600, how: 'No change.' } },
  { g: 'wizard', name: 'A document to sign', from: 'Member app › Me › Documents', w: 600, ph: PH.full, b: 'kit', m: { k: 'wizard', nw: 600, how: 'No change.' } },

  // other, by hand
  { g: 'other', name: 'Week picker for new classes', sub: '760; 1040 for Different by day. Its Days sheet (520) rises inside it', from: 'The class form', w: 1040, wl: '760 / 1040', ph: PH.full, b: 'hand', m: { k: 'keep', nw: 1040, how: 'A tool, not a pop-up: kept as ruled 2026-11-29, opening over the class panel.', q: 8 } },
  { g: 'other', name: 'All prices, or a legal page', sub: 'Painted in the business’s own look', from: 'The public Business page', w: 680, ph: PH.s88, b: 'hand', m: { k: 'keep', nw: 680, how: 'The business’s page, not Zana’s app: outside the rule.', q: 8 } },
  { g: 'other', name: 'A receipt', sub: 'The server’s page, for print', from: 'A payment, Collect', w: 1440, wl: 'Whole window', ph: PH.full, b: 'hand', m: { k: 'keep', nw: 1440, how: 'A print view, not a pop-up: outside the rule.', q: 8 } },

  // popovers
  { g: 'popover', name: 'Call', from: 'A person panel', w: 420, ph: PH.fit, b: 'shared', m: { k: 'popover', nw: 420, how: 'Moves to the top layer: never clipped by the panel.' } },
  { g: 'popover', name: 'Message', from: 'A person panel', w: 420, ph: PH.fit, b: 'shared', m: { k: 'popover', nw: 420, how: 'Moves to the top layer: never clipped by the panel.' } },
  { g: 'popover', name: 'Manage plan', from: 'A person panel', w: 420, ph: PH.fit, b: 'shared', m: { k: 'popover', nw: 420, how: 'Moves to the top layer: never clipped by the panel.' } },
  { g: 'popover', name: 'Switch to (how a plan is paid)', from: 'Settings › Payments', w: 420, ph: PH.fit, b: 'shared', m: { k: 'popover', nw: 420, how: 'Moves to the top layer.' } },
  { g: 'popover', name: 'Switch program', from: 'Training › a program', w: 420, ph: PH.fit, b: 'shared', m: { k: 'popover', nw: 420, how: 'Moves to the top layer.' } },

  // interim
  { g: 'interim', name: 'Your account', from: 'The face menu', w: 360, ph: PH.fit85, b: 'interim', m: { k: 'interim', nw: 520, how: 'When its screen is rebuilt: a side panel over the page, 160 wider.', q: 9 } },
  { g: 'interim', name: 'New Campaign', from: 'Campaigns', w: 352, ph: PH.fit85, b: 'interim', m: { k: 'interim', nw: 520, how: 'When its screen is rebuilt: a side panel over the page, 168 wider.', q: 9 } },
  { g: 'interim', name: 'Main source of a sale', from: 'Conversion report', w: 352, ph: PH.fit85, b: 'interim', m: { k: 'interim', nw: 520, how: 'When its screen is rebuilt: a side panel over the page, 168 wider.', q: 9 } },
  { g: 'interim', name: 'Add exercise', from: 'Exercises', w: 352, ph: PH.fit85, b: 'interim', m: { k: 'interim', nw: 520, how: 'When its screen is rebuilt: a side panel over the page, 168 wider.', q: 9 } },
  { g: 'interim', name: 'New join link', from: 'Join links', w: 352, ph: PH.fit85, b: 'interim', m: { k: 'interim', nw: 520, how: 'When its screen is rebuilt: a side panel over the page, 168 wider.', q: 9 } },
  { g: 'interim', name: 'A join link', from: 'Join links', w: 352, ph: PH.fit85, b: 'interim', m: { k: 'interim', nw: 520, how: 'When its screen is rebuilt: a side panel over the page, 168 wider.', q: 9 } },
];

const BUILT = { kit: ['kit', 'Kit'], shared: ['shared', 'Shared, outside the kit'], hand: ['hand', 'By hand'], interim: ['interim', 'Interim'] };
const KINDS = {
  beside: 'Side panel, beside the page', over: 'Side panel, over the page', wide: 'Wide panel', dialog: 'Dialog', member: 'Centered, her own buying',
  wizard: 'Wizard', step: 'A step inside its panel', popover: 'Popover', picker: 'Picker', keep: 'Kept outside the kinds', interim: 'Interim, until rebuilt',
};
const pct = (w) => (Math.min(w, LAPW) / LAPW) * 100;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

function stats() {
  const widths = new Set(P.filter((p) => p.w < LAPW).map((p) => p.w));
  P.filter((p) => p.wl === '760 / 1040').forEach(() => widths.add(760));
  const hand = P.filter((p) => p.b === 'hand').length;
  const pieces = 13;
  $('#sha').textContent = SHA;
  $('#stats').innerHTML = [
    [P.length, 'places that open a pop-up'],
    [widths.size, 'widths on a laptop, not counting menus and pickers'],
    [pieces, 'pieces that draw them'],
    [hand, 'pop-ups built by hand, outside every shared piece'],
  ].map(([n, l]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('');
}

function ruler(el, title, rows, centered) {
  el.innerHTML = `<div class="rt">${title}</div>` + rows.map(([w, label, cls]) => {
    const p = pct(w);
    const left = centered ? 6.667 + (93.333 - p) / 2 : 100 - p;
    return `<div class="rrow"><div class="rlab"><b>${w}</b>${label}</div><div class="track"><span class="bar ${cls}" style="left:${left}%;width:${p}%"></span></div></div>`;
  }).join('') + `<div class="legend"><span><i style="background:var(--ink)"></i>Kit</span><span><i style="background:#4A4A48"></i>Shared, outside the kit</span><span><i style="background:var(--red)"></i>By hand</span><span><i style="background:#9A9A96"></i>Interim</span></div>`;
}

function groups() {
  let html = '';
  for (const [g, meta] of Object.entries(GROUPS)) {
    const rows = P.filter((p) => p.g === g);
    html += `<div class="group"><h3>${meta.t} · ${rows.length}</h3><p class="gnote">${meta.n}</p><div class="tablewrap"><table class="inv"><thead><tr><th>Pop-up</th><th>Opens from</th><th>Laptop width</th><th>Phone</th><th>Built</th></tr></thead><tbody>` +
      rows.map((p) => {
        const [c, l] = BUILT[p.b];
        const left = g === 'beside' || g === 'sideDim' || g === 'sheetSide' || g === 'interim' && p.w === 352 ? 100 - pct(p.w) : 6.667 + (93.333 - pct(p.w)) / 2;
        return `<tr><td class="nm" data-l="">${esc(p.name)}${p.sub ? `<span class="sub">${esc(p.sub)}</span>` : ''}</td><td data-l="Opens from">${esc(p.from)}</td><td class="wcell" data-l="Laptop width"><b>${p.wl ?? p.w}</b><div class="mini"><span style="left:${p.w >= LAPW ? 0 : left}%;width:${pct(p.w)}%"></span></div></td><td data-l="Phone">${p.ph}</td><td data-l="Built"><span class="tag ${c}">${l}</span></td></tr>`;
      }).join('') + '</tbody></table></div></div>';
  }
  $('#groups').innerHTML = html;
  $('#notcounted').innerHTML = '<b>Not counted as pop-ups</b> (the brief calls them menus and pickers, not pop-ups): the kit’s ⋯ Menu in 15 places, the face menu (260), the phone’s section drop-down, and the date and time pickers (360, kit PickerPop). The kit’s Confirm is content a pop-up holds, not a container.';
}

/* ── drawing: devices and the kit's pieces ────────────────────────────────── */
const XI = '<svg viewBox="0 0 16 16" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>';
const BI = '<svg viewBox="0 0 16 16" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3L5 8l5 5"/></svg>';
const UP = '<svg viewBox="0 0 16 16" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 10L8 5.5l4.5 4.5"/></svg>';
const DN = '<svg viewBox="0 0 16 16" fill="none" stroke="#111" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 6L8 10.5 12.5 6"/></svg>';

function bar(title, o = {}) {
  return `<div class="pbar ${o.nol ? 'nol' : ''}">${o.back ? `<span class="backw">${BI}${esc(o.back)}</span>` : ''}${o.arrows ? `<span class="ib">${UP}</span><span class="ib">${DN}</span>` : ''}<h4>${esc(title)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</h4>${o.close === false ? '' : `<span class="ib">${XI}</span>`}</div>`;
}
function panel(o) {
  const style = [o.w ? `width:${o.w}px` : '', o.h ? `height:${o.h}px` : '', o.style ?? ''].filter(Boolean).join(';');
  return `<div class="pp ${o.cls}" style="${style}">${o.grab ? '<span class="grab"></span>' : ''}${bar(o.title, o)}<div class="pbody">${o.body ?? ''}</div>${o.foot ? `<div class="pfoot ${o.home ? 'home' : ''}">${o.foot}</div>` : o.home ? '<div class="pfoot home" style="border-top:0;padding-top:0"></div>' : ''}</div>`;
}
const PEOPLE = [['MR', 'María Rivera', 'Unlimited monthly'], ['CO', 'Carmen Ortiz', '10-class pack · 4 left'], ['BL', 'Beatriz Lugo', 'Nothing yet'], ['YB', 'Yolanda Burgos', 'Unlimited monthly · owes November'], ['DT', 'Daniela Torres', 'Yoga unlimited'], ['AC', 'Ana Colón', 'Drop-in'], ['LO', 'Luis Ortega', 'Unlimited monthly'], ['GP', 'Gabriela Pagán', '10-class pack · 9 left'], ['IV', 'Isabel Vázquez', 'Trial']];
function band(on) {
  return `<div class="lband"><span class="tile">PG</span>${['Today', 'Schedule', 'People', 'Training', 'Money', 'Settings'].map((x) => `<span class="bi ${x === on ? 'on' : ''}"><i></i>${x}</span>`).join('')}</div>`;
}
function rows(sel, n = 9) {
  return `<div class="lcard">${PEOPLE.slice(0, n).map(([f, nm, l], i) => `<div class="lrow ${i === sel ? 'on' : ''}"><span class="face">${f}</span><span class="who"><b>${nm}</b><span>${l}</span></span><span class="r">Today</span></div>`).join('')}</div>`;
}
function pagePeople(sel) {
  return band('People') + `<div class="lpage"><div class="pt"><span class="g">People</span><span class="btnx main">Add person</span></div>${rows(sel)}</div>`;
}
function pageSchedule() {
  const cls = [['6:00', 'CrossFit', '14 of 16'], ['7:00', 'CrossFit', '9 of 16'], ['9:30', 'Yoga', '6 of 12'], ['12:00', 'Open gym', '3'], ['17:30', 'CrossFit', '16 of 16'], ['18:30', 'Mobility', '5 of 10']];
  return band('Schedule') + `<div class="lpage"><div class="pt"><span class="g">Schedule</span><span class="btnx main">New class</span></div><div class="lcard">${cls.map(([t, n, c]) => `<div class="lrow"><span class="face" style="border-radius:10px;background:var(--fill)">${t.split(':')[0]}</span><span class="who"><b>${t} ${n}</b><span>with Carmen Ortiz</span></span><span class="r">${c}</span></div>`).join('')}</div></div>`;
}
function pageTraining() {
  return band('Training') + `<div class="lpage"><div class="pt"><span class="g">Strength block</span><span class="btnx">Program settings</span></div><div class="lcard">${['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'].map((w) => `<div class="lrow"><span class="who"><b>${w}</b><span>5 days written</span></span></div>`).join('')}</div></div>`;
}
function pageToday() {
  return band('Today') + `<div class="lpage"><div class="pt"><span class="g">Today</span></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:20px">${['Classes', 'Who’s in', 'Money', 'To do', 'Leads', 'At risk'].map((t) => `<div class="lcard" style="height:250px;padding:18px 20px"><b style="font-size:18px">${t}</b></div>`).join('')}</div></div>`;
}
function pageMember() {
  return `<div style="position:absolute;inset:0 0 auto;height:64px;background:var(--frame);display:flex;align-items:center;gap:28px;padding:0 48px;color:#A3A3A0;font-weight:600"><span class="tile" style="width:36px;height:36px;border-radius:10px;background:#fff;color:#111;display:grid;place-items:center">PG</span><span style="color:#fff">Home</span><span>Schedule</span><span>Me</span></div><div style="position:absolute;left:200px;right:200px;top:100px"><div class="pt" style="font-size:40px;font-weight:700;letter-spacing:-.03em">Schedule</div>${rows(-1, 6)}</div>`;
}

function lap(inner) {
  return `<div class="fit" data-w="${LAPW}" data-h="${LAPH}"><div class="dev lap" style="width:${LAPW}px;height:${LAPH}px">${inner}</div></div>`;
}
function phone(inner, title = 'People') {
  return `<div class="fit" data-w="${PHW}" data-h="${PHH}"><div class="dev ph" style="width:${PHW}px;height:${PHH}px"><span class="island"></span><div class="phd"><span class="tile">PG</span>${title} ▾</div><div class="phpage"><div class="pt">${title}</div>${rows(-1, 5)}</div>${inner}</div></div>`;
}
function fitAll() {
  document.querySelectorAll('.fit').forEach((f) => {
    const w = +f.dataset.w, h = +f.dataset.h;
    const s = f.clientWidth / w;
    f.style.height = `${h * s}px`;
    f.firstElementChild.style.transform = `scale(${s})`;
  });
}

/* ── Part 2: the kinds ────────────────────────────────────────────────────── */
const personBody = `<div class="btnrow"><span class="btnx">Call</span><span class="btnx">Message</span><span class="btnx">Book</span><span class="btnx">Collect</span></div><div class="grey"><span class="k">Plan</span><b>Unlimited monthly</b><br><span style="color:var(--t2)">Renews January 2 · $129.00</span></div><div class="grey"><span class="k">Next</span>6:00 CrossFit, tomorrow</div><div class="grey"><span class="k">Visits</span>11 this month</div>`;
const addPersonBody = (typed) => `<div class="fld"><label>Name</label><div class="in ${typed ? 'typed' : ''}">${typed ? 'Carmen Ortiz' : ''}</div></div><div class="fld"><label>Phone</label><div class="in"></div></div><div class="fld"><label>Email</label><div class="in"></div></div>`;
const collectBody = `<div style="font-size:17px;font-weight:600">What is María buying?</div><div class="tiles"><div class="tl on">Unlimited monthly<span>$129.00</span></div><div class="tl">10-class pack<span>$150.00</span></div><div class="tl">Drop-in<span>$20.00</span></div><div class="tl">Something else<span>Type an amount</span></div></div>`;

const KINDDRAW = [
  {
    t: 'Side panel, beside the page', size: '520',
    lap: lap(pagePeople(0) + panel({ cls: 'side', w: 520, title: 'María Rivera', sub: 'Member · Unlimited monthly', arrows: true, body: personBody })),
    ph: phone(panel({ cls: 'sheet', h: Math.round(PHH * 0.94), title: 'María Rivera', grab: true, body: personBody, home: true })),
    rule: '<p>For staff <b>looking at or working on one thing</b>: a person, a class and its roster, a payment.</p><dl><dt>No dim</dt><dd>It opened from a row, and the next row is one arrow away: the list stays live, ↑ ↓ walk it.</dd><dt>Closes</dt><dd>×, Escape, or a click on the list.</dd><dt>May open over it</dt><dd>Its own small question; menus and pickers.</dd><dt>Phone</dt><dd>A sheet 94% tall.</dd></dl>',
  },
  {
    t: 'Side panel, over the page', size: '520',
    lap: lap(pagePeople(-1) + '<div class="ldim"></div>' + panel({ cls: 'side', w: 520, title: 'Add person', body: addPersonBody(false), foot: '<span class="btnx main w">Add person</span>' })),
    ph: phone('<div class="ldim"></div>' + panel({ cls: 'sheet', h: Math.round(PHH * 0.94), title: 'Add person', grab: true, body: addPersonBody(false), foot: '<span class="btnx main w">Add person</span>', home: true })),
    rule: '<p>For <b>a form or a task</b>: Add person, a track, a class type, Post a bulletin.</p><dl><dt>Dimmed</dt><dd>The page waits behind it.</dd><dt>Closes</dt><dd>×, Escape or the dim; with typed work, the footer asks first.</dd><dt>May open over it</dt><dd>Its own small question; menus and pickers.</dd><dt>Phone</dt><dd>A sheet 94% tall.</dd></dl>',
  },
  {
    t: 'Wide panel', size: '720',
    lap: lap(pageTraining() + '<div class="ldim"></div>' + panel({ cls: 'side', w: 720, title: 'Program settings', body: [['Name', 'What members see'], ['Release', 'When each day shows'], ['Tracks', 'Who it is for'], ['Levels', 'Your own names']].map(([a, b]) => `<div class="two"><div><b>${a}</b><span>${b}</span></div><div class="fld"><div class="in"></div></div></div>`).join(''), foot: '<span class="btnx main w">Save</span>' })),
    ph: phone('<div class="ldim"></div>' + panel({ cls: 'sheet', h: Math.round(PHH * 0.94), title: 'Program settings', grab: true, body: ['Name', 'Release', 'Tracks'].map((a) => `<div class="fld"><label>${a}</label><div class="in"></div></div>`).join(''), foot: '<span class="btnx main w">Save</span>', home: true }), 'Training'),
    rule: '<p><b>Only for a form whose sections sit in two columns</b>: a title and hint beside each field. Program settings today.</p><dl><dt>Closes</dt><dd>As the side panel over the page.</dd><dt>Phone</dt><dd>The same 94% sheet, one column.</dd></dl>',
  },
  {
    t: 'Dialog', size: '460',
    lap: lap(pageSchedule() + '<div class="ldim"></div>' + panel({ cls: 'center', w: 460, title: 'Cancel 6:00 CrossFit?', sub: 'Tomorrow · with Carmen Ortiz', body: '<div class="grey">14 people will be told. Their credits come back.</div>', foot: '<div class="btnrow"><span class="btnx">Keep the class</span><span class="btnx red">Cancel the class</span></div>' })),
    ph: phone('<div class="ldim"></div>' + panel({ cls: 'sheet', title: 'Cancel 6:00 CrossFit?', sub: 'Tomorrow · with Carmen Ortiz', grab: true, body: '<div class="grey">14 people will be told. Their credits come back.</div>', foot: '<div class="btnrow"><span class="btnx">Keep the class</span><span class="btnx red">Cancel the class</span></div>', home: true }), 'Schedule'),
    rule: '<p>For <b>a question that must be answered before going on</b>. Also the member’s own booking and buying, centered as today.</p><dl><dt>Closes</dt><dd>×, Escape or the dim.</dd><dt>Over a panel</dt><dd>Yes, only to ask that panel’s own question.</dd><dt>Never</dt><dd>A dialog over a dialog.</dd><dt>Phone</dt><dd>A sheet that fits its content, up to 90%.</dd></dl>',
  },
  {
    t: 'Wizard', size: '600 × 660',
    lap: lap(pageToday() + '<div class="ldim"></div>' + panel({ cls: 'center wiz', w: 600, h: 660, title: 'Get paid · 1 of 3', back: '', body: '<div class="prog"><i class="on"></i><i class="on"></i><i></i><i></i><i></i><i></i><i></i></div><div style="font-size:24px;font-weight:700;margin-top:10px">How do you want to get paid?</div><div class="tiles"><div class="tl on">Card<span>With Stripe</span></div><div class="tl">Cash<span>At the desk</span></div><div class="tl">ATH Móvil<span>To your number</span></div><div class="tl">Transfer<span>To your bank</span></div></div>', foot: '<div class="btnrow"><span class="btnx">Do this later</span><span class="btnx main">Next</span></div>' }).replace('<span class="backw">' + BI + '</span>', `<span class="ib">${BI}</span>`)),
    ph: phone(panel({ cls: 'full', title: 'Get paid · 1 of 3', body: '<div class="prog"><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div><div style="font-size:22px;font-weight:700;margin-top:8px">How do you want to get paid?</div><div class="tiles"><div class="tl on">Card</div><div class="tl">Cash</div><div class="tl">ATH Móvil</div><div class="tl">Transfer</div></div>', foot: '<div class="btnrow"><span class="btnx">Do this later</span><span class="btnx main">Next</span></div>', home: true }).replace('class="pp full" style="', 'class="pp full" style="padding-top:50px;'), 'Today'),
    rule: '<p>For <b>a setup of several steps</b>: Get started, signing a Document inside Book or Buy, and the member’s window turned to her at the desk (640 today, 600 under A).</p><dl><dt>Closes</dt><dd>×, Escape or the dim; closing loses nothing.</dd><dt>Phone</dt><dd>The whole screen.</dd></dl>',
  },
  {
    t: 'Popovers and pickers', size: '420 / 360',
    lap: lap(pagePeople(0) + panel({ cls: 'side', w: 520, title: 'María Rivera', sub: 'Member · Unlimited monthly', arrows: true, body: personBody.replace('<div class="grey"><span class="k">Plan</span>', '<div class="grey" style="box-shadow:inset 0 0 0 2px #111"><span class="k">Plan · Manage plan ⌄</span>') }) + `<div class="pp pop" style="width:420px;right:120px;top:330px;padding:12px">${['Switch plan', 'Pause', 'Give free days', 'Send invoice', 'Cancel plan'].map((x, i) => `<div class="mitem ${i === 0 ? 'on' : ''}">${x}</div>`).join('')}</div><div class="edgelab" style="left:${LAPW - 520 - 260}px;top:610px;background:#111">On the top layer: past the panel’s edge, never clipped</div>`),
    ph: phone('<div class="ldim"></div>' + `<div class="pp sheet" style="padding:0 18px"><span class="grab"></span>${['Switch plan', 'Pause', 'Give free days', 'Send invoice', 'Cancel plan'].map((x) => `<div class="mitem">${x}</div>`).join('')}<div style="height:50px"></div></div>`),
    rule: '<p><b>Not pop-ups</b>: a menu attached to its button, a date or a time. They may open over anything.</p><dl><dt>Top layer</dt><dd>Drawn above every pop-up, never clipped by a scrolling panel.</dd><dt>Closes</dt><dd>Escape or a click away; Escape closes it before what it sits on.</dd><dt>Phone</dt><dd>A sheet that fits.</dd></dl>',
  },
];

function kinds() {
  $('#kinds').innerHTML = KINDDRAW.map((k) => `<div class="kind"><div class="kh"><h3>${k.t}</h3><span class="size">${k.size}</span></div><div class="kstage"><div><p class="devlab">Laptop · 1440</p>${k.lap}</div><div class="phcol"><p class="devlab">Phone · 390</p>${k.ph}</div><div class="rule">${k.rule}</div></div></div>`).join('');
}

const EDGE = LAPW - 520;
const edge = (label = 'María’s panel edge') => `<div class="edge" style="left:${EDGE}px"></div><div class="edgelab" style="left:${EDGE - 250}px">${label} · 520</div>`;
const NAVS = [
  {
    was: true,
    f: lap(pagePeople(0) + panel({ cls: 'side', w: 520, title: 'María Rivera', sub: 'Member · Unlimited monthly', arrows: true, body: personBody }) + '<div class="ldim"></div>' + panel({ cls: 'side', w: 480, title: 'Collect', sub: 'From her panel · María', back: ' ', body: collectBody, foot: '<span class="btnx main w">Next</span>' }).replace(`<span class="backw">${BI} </span>`, `<span class="ib">${BI}</span>`) + edge()),
    c: '<b>Today:</b> Collect opens as a second panel, 480 wide, over María’s 520. Her panel shows 40 px down the left side, the dim over it; the edge jumps each time something opens.',
  },
  {
    f: lap(pagePeople(0) + panel({ cls: 'side', w: 520, title: 'Collect', back: 'María', body: collectBody, foot: '<span class="btnx main w">Next</span>' }) + edge()),
    c: '<b>Under A:</b> Collect is a step inside her panel. The bar reads <b>‹ María</b>; back returns to her profile exactly as it was. The edge never moves.',
  },
  {
    f: lap(pagePeople(0) + panel({ cls: 'side', w: 520, title: 'Book María', back: 'María', body: ['Tomorrow', 'Thursday'].map((d) => `<div style="font-size:13px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:var(--t3)">${d}</div><div>${[['6:00 CrossFit', 'Unlimited monthly covers it'], ['9:30 Yoga', 'Unlimited monthly covers it'], ['17:30 CrossFit', 'Full · 16 of 16']].map(([a, b]) => `<div class="prow"><span class="who">${a}<span>${b}</span></span><span class="btnx" style="height:36px;font-size:15px">Book</span></div>`).join('')}</div>`).join('') }) + edge()),
    c: '<b>Already shipped this way:</b> Book from her profile (PHO-590, merged as #476) opens inside her panel, ‹ María. No change needed.',
  },
  {
    f: lap(pagePeople(0) + panel({ cls: 'side', w: 520, title: 'María Rivera', sub: 'Member · Unlimited monthly', arrows: true, body: personBody }) + '<div class="ldim"></div>' + panel({ cls: 'center', w: 460, title: 'Cancel María’s plan?', sub: 'María Rivera · Unlimited monthly', body: '<div class="grey">It ends now. Her next 3 bookings are cancelled. Zana tells her.</div>', foot: '<div class="btnrow"><span class="btnx">Keep the plan</span><span class="btnx red">Cancel the plan</span></div>' }) + edge()),
    c: '<b>A small question over a panel:</b> allowed, only to ask that panel’s own question. Escape closes the question first, then the panel. Never a dialog over a dialog.',
  },
  {
    f: lap(pagePeople(-1) + '<div class="ldim"></div>' + panel({ cls: 'side', w: 520, title: 'Add person', body: addPersonBody(true), foot: '<div class="unsaved"><b>Unsaved changes</b><span class="btnx">Keep editing</span><span class="btnx red">Discard</span></div>' })),
    c: '<b>Closing with typed work:</b> ×, Escape or the dim turn the footer into <b>Unsaved changes · Keep editing / Discard</b>, in place, with no second box. With nothing typed it closes at once. Collect’s “Discard this sale?” becomes this.',
  },
  {
    f: lap(pageToday() + '<div class="ldim" style="background:rgba(14,14,14,.4)"></div>' + `<div class="pp center" style="width:640px;left:${(LAPW - 520) / 2 + 48}px;opacity:.6">${bar('Classes today')}<div class="pbody">${['6:00 CrossFit', '7:00 CrossFit', '9:30 Yoga', '12:00 Open gym', '17:30 CrossFit'].map((x) => `<div class="prow"><span class="who">${x}<span>with Carmen Ortiz</span></span></div>`).join('')}</div></div>` + panel({ cls: 'side', w: 520, title: '6:00 CrossFit', sub: 'Tomorrow · 14 of 16', body: rows(-1, 5).replace('lcard', 'lcard" style="border:0;padding:0') })),
    c: '<b>Does not fit A as written:</b> a Today widget’s list (640, centered) with its class beside it, the list faded (§16 rule 17, ruled 2026-12-12, after the card’s sweep). See question 2.',
  },
];
function navs() {
  $('#navs').innerHTML = `<div class="navgrid">${NAVS.map((n) => `<figure class="${n.was ? 'was' : ''}">${n.f}<figcaption>${n.c}</figcaption></figure>`).join('')}</div>`;
}

const BEHAVIORS = [
  ['Escape closes the topmost', '×, Escape and the dim all close it; Escape closes the topmost thing first: a menu, then a question, then the panel.', 'Today: the shared side panel and Collect each catch Escape their own way.'],
  ['Focus moves in and comes back', 'Focus moves into it, Tab stays inside, and closing returns focus to what opened it.', 'Today: the shared side panel returns no focus and traps none (PHO-559).'],
  ['The page behind does not scroll', 'Only the pop-up scrolls while it is open.', 'Today: no scroll lock on the side panels.'],
  ['Only the body scrolls', 'The title bar and the footer are fixed.', 'Today: the title and × scroll away in the kit sheet and the centered dialog.'],
  ['A footer only with an act', 'The footer is drawn only when there is an act, its one black button across it.', ''],
  ['The footer clears the home bar', 'On a phone the footer pads for the home bar; the black button never sits under it.', 'Today: the shared side panel’s footer sits on the iPhone home bar (PHO-559).'],
  ['Menus on the top layer', 'Menus, popovers and pickers draw on a top layer, never clipped by a pop-up.', 'Today: the Popover draws inside its parent and can be clipped by a scrolling panel.'],
  ['The grab handle swipes it closed', 'On a phone, dragging the handle down closes the sheet (asking first if work is typed).', 'Today: the handle is decoration only.'],
  ['The keyboard shrinks the sheet', 'On a phone the keyboard shrinks the sheet; it never covers the footer.', ''],
];
function behaviors() {
  $('#behaviors').innerHTML = BEHAVIORS.map(([b, s, e]) => `<div class="bh"><b>${b}</b><span>${s}</span>${e ? `<em>${e}</em>` : ''}</div>`).join('');
  const sheetH = Math.round(PHH * 0.94);
  $('#phoneBehaviors').innerHTML = [
    [phone('<div class="ldim"></div>' + panel({ cls: 'sheet', h: sheetH, title: 'Add person', grab: true, body: addPersonBody(false), foot: '<span class="btnx main w">Add person</span>', home: true })), 'The grab handle on top swipes it closed; the footer pads for the home bar.'],
    [phone('<div class="ldim"></div>' + panel({ cls: 'sheet', h: PHH - 290 - 60, style: 'bottom:290px', title: 'Add person', body: addPersonBody(true), foot: '<span class="btnx main w">Add person</span>' }) + `<div class="kbd">${[10, 9, 7, 3].map((n) => `<div>${'<i></i>'.repeat(n)}</div>`).join('')}</div>`), 'The keyboard shrinks the sheet; the footer stays above it.'],
    [phone('<div class="ldim"></div>' + panel({ cls: 'sheet', title: 'Cancel 6:00 CrossFit?', grab: true, body: '<div class="grey">14 people will be told.</div>', foot: '<div class="btnrow"><span class="btnx">Keep</span><span class="btnx red">Cancel it</span></div>', home: true }), 'Schedule'), 'A dialog’s sheet fits its content, up to 90%.'],
  ].map(([f, c]) => `<figure>${f}<figcaption>${c}</figcaption></figure>`).join('');
}

/* ── Part 3: the map ──────────────────────────────────────────────────────── */
function map() {
  const merged = [];
  for (const p of P) {
    const key = [p.g, p.m.k, p.m.nw, p.m.how, p.m.q ?? '', p.w].join('|');
    const last = merged[merged.length - 1];
    if (last && last.key === key) last.items.push(p);
    else merged.push({ key, items: [p] });
  }
  const moves = (p) => p.w < LAPW && !['interim', 'keep', 'picker'].includes(p.m.k) && !(p.m.k === 'step' && p.g !== 'beside');
  const wider = P.filter((p) => moves(p) && p.m.nw > p.w).length;
  const narrower = P.filter((p) => moves(p) && p.m.nw < p.w).length;
  const inside = P.filter((p) => p.m.k === 'step' && p.g !== 'beside').length;
  const same = P.filter((p) => p.m.nw === p.w).length;
  const after = new Set(P.filter((p) => !['keep', 'interim', 'popover', 'picker'].includes(p.m.k)).map((p) => p.m.nw));
  $('#mapsum').innerHTML = [
    [wider, 'get wider'], [narrower, 'get narrower (the member’s window)'], [same, 'keep their width'], [inside, 'dialogs that become a step inside their panel'],
    [[...after].sort((a, b) => a - b).join(' · '), 'widths after, outside the kept exceptions'],
  ].map(([n, l]) => `<div class="stat"><b style="font-size:${String(n).length > 6 ? 22 : 32}px">${n}</b><span>${l}</span></div>`).join('');
  let html = '<thead><tr><th>Today</th><th>Width today</th><th>Under A</th><th>New width</th><th>Change</th><th>What changes</th></tr></thead><tbody>';
  let g = '';
  for (const m of merged) {
    const p = m.items[0];
    if (p.g !== g) { g = p.g; html += `<tr class="grp"><td colspan="6">${GROUPS[g].t}</td></tr>`; }
    const names = m.items.map((x) => esc(x.name)).join(' · ');
    const d = p.w >= LAPW || p.m.k === 'keep' || p.m.k === 'interim' || (p.m.k === 'step' && p.g !== 'beside') ? null : p.m.nw - p.w;
    const dl = d === null ? (p.m.k === 'interim' ? `<span class="delta up">+${p.m.nw - p.w}</span>` : '<span class="delta zero">—</span>') : d === 0 ? '<span class="delta zero">0</span>' : `<span class="delta ${d > 0 ? 'up' : 'down'}">${d > 0 ? '+' : '−'}${Math.abs(d)}</span>`;
    const nw = p.m.k === 'keep' ? (p.wl ?? p.w) + ' (kept)' : p.m.k === 'step' ? `inside its panel (${p.m.nw})` : p.m.nw;
    const flags = (p.m.q ? `<a class="flag" href="#q${p.m.q}">Q${p.m.q}</a>` : '') + (p.m.named ? '<span class="flag named">Named</span>' : '');
    html += `<tr><td class="nm" data-l="">${names}${m.items.length > 1 ? ` <span class="sub">${m.items.length} pop-ups</span>` : ''}</td><td class="num" data-l="Width today">${p.wl ?? p.w}</td><td data-l="Under A"><span class="kindtag">${KINDS[p.m.k]}</span></td><td class="num" data-l="New width">${nw}</td><td data-l="Change">${dl}</td><td data-l="What changes">${esc(p.m.how)}${flags}</td></tr>`;
  }
  $('#maptable').innerHTML = html + '</tbody>';
}

/* ── Questions ────────────────────────────────────────────────────────────── */
const QS = [
  { t: 'The payment panel: 520, or keep 440?', sc: 'The desk opens a payment on Money. Today its panel is 440 and the list squeezes beside it, still readable. Under A every side panel is 520, so the list loses another 80: at a 1280 laptop it keeps about 664 instead of 744.', pick: 'Go to 520 and judge it in the Build’s screenshots; keep 440 as the one named exception only if the list’s columns drop.', why: 'One width is the whole point of A; an exception decided before anyone has looked at it is a guess.', alt: 'Or: keep 440 now as a named exception.' },
  { t: 'Today’s widget lists: a centered list with a panel beside it', sc: 'On Today, the desk taps All on the Classes widget. Since 2026-12-12 (§16 rule 17, after the card’s sweep) that opens a centered list at 640, and a class tapped in it opens as a side panel beside it, the list faded. Option A has no kind for a list with a panel beside it, and no centered size at 640.', pick: 'Keep it as ruled on 12-12 and name it in the rule, at 600, the wizard’s width, so it adds no width.', why: 'It was ruled two days ago for a reason A does not answer: cycling through Today’s details without leaving Today.', alt: 'Or: the list becomes a side panel at 520 and a class opens inside it, ‹ Classes today (the rule 17 ruling superseded).' },
  { t: 'Small forms that open as a dialog over a panel', sc: 'The desk edits a class and taps Repeats. Today a centered 460 dialog opens over the class panel, holding a small form (days and an end). The same for Booking, With, Meeting link, Paid on another day? over Collect, and Book someone over a roster. Pick 2 allows a dialog over a panel “only to ask that panel’s own question”; these are forms, not questions.', pick: 'They become steps inside their panel, with ‹ back: ‹ New class, ‹ Collect, ‹ 6:00 CrossFit.', why: 'Pick 1 was “tasks inside the panel”; a dialog that holds fields is a task.', alt: 'Or: count a one-field form as a question and keep them as dialogs.' },
  { t: 'The person and class panels on a phone', sc: 'On a phone the desk opens María. Today her panel is the whole screen under the top bar, with ‹ as the way back, and a person opened from a roster replaces the roster. Option A says every panel is a sheet 94% tall on a phone.', pick: 'Keep the whole screen for the two panels beside the page (person, class); 94% sheet for every panel over the page.', why: 'They are walked through, one replacing the other with ‹, which a sheet with a peek of the page behind reads as stacking.', alt: 'Or: every panel is the 94% sheet, these two included.' },
  { t: 'Two person panels', sc: 'The desk opens María from People and gets her person panel (no dim, ↑ ↓, Full page). Opened from a Document’s page, she is a different, dimmed panel built on the shared SidePanel, with Sign on this device.', pick: 'One person panel: the Document’s page opens her real panel, and signing is a step inside it, ‹ María.', why: 'One concept, one piece; today a fix to her panel misses the Document’s copy.', alt: 'Or: keep the Document’s as its own task panel over the page.' },
  { t: 'The owner changing the card she pays Zana with', sc: 'The owner opens Settings › Zana plan and taps Change your card. Today a centered 440 sheet opens. Under A’s test, staff working on one thing get a side panel; a member’s own buying stays centered.', pick: 'It stays centered, at 460: paying Zana is her own buying, as a customer.', why: 'Rule 17 put buying in the center because a purchase as a side panel “feels off” (Daniel, 2026-11-24).', alt: 'Or: a side panel over the page, as staff work.' },
  { t: 'The member’s own pop-up: 440 or 460?', sc: 'A member taps a class to book it. Today her pop-up is a centered 440 sheet (the kit’s sheet), from the locked member design. Under A, centered sizes are the dialog’s 460 and the wizard’s 600.', pick: '460, the dialog’s width: 20 wider, her design file gets the new number in the same change.', why: 'Keeping 440 keeps a fourth width for one screen.', alt: 'Or: keep 440 for her and name it.' },
  { t: 'Three views outside the kinds', sc: 'The week picker for new classes is 760 to 1040 wide; the public Business page’s sheet (all prices, a legal page) is 680 in the business’s own look; a receipt opens as a full-window print view. None is a panel, dialog or wizard.', pick: 'Name all three outside the rule, as they are: a tool, the business’s own page, and a print view.', why: 'Each was ruled or built for a reason the sizes do not touch; squeezing a week of quarter hours into 600 breaks it.', alt: 'Or: fit the week picker to the wide panel’s 720 and the page sheet to 600.' },
  { t: 'The interim screens', sc: 'Your account, Campaigns, the Conversion report, Exercises and Join links still use the interim panel: a 352 side column and a 360 centered pop-up.', pick: 'Leave them until each screen is rebuilt; the KPI “hand-built pop-ups: 0” counts live final screens only.', why: '§15 already governs interim screens, and moving them first is work a rebuild throws away.', alt: 'Or: move them onto the kit’s panel in this Build.' },
];
function questions() {
  $('#qs').innerHTML = QS.map((q, i) => `<div class="q" id="q${i + 1}"><div class="qn">Question ${i + 1}</div><h3>${q.t}</h3><p class="sc">${q.sc}</p><div class="pick">My pick: ${q.pick}<span>${q.why}</span></div><p class="alt">${q.alt}</p></div>`).join('');
}

stats();
ruler($('#rulerSide'), 'Side panels, from the right edge', [
  [352, 'Interim side column', 'interim'],
  [440, 'Kit sheet as a side panel · a payment (by hand)', ''],
  [480, 'Collect (by hand)', 'hand'],
  [520, 'Shared side panel · María’s person panel and a class panel (by hand)', 'shared'],
  [720, 'Wide panel: Program settings', 'shared'],
], false);
ruler($('#rulerCenter'), 'Centered', [
  [360, 'Interim pop-up: Your account', 'interim'],
  [420, 'Popover, under its button', 'shared'],
  [440, 'Kit sheet centered: her pop-up, Zana plan', ''],
  [460, 'Centered dialog', 'shared'],
  [600, 'Wizard, 660 tall', ''],
  [640, 'The member’s window (locked) · a Today widget’s list', 'shared'],
  [680, 'The Business page’s sheet (by hand)', 'hand'],
  [760, 'Week picker (by hand)', 'hand'],
  [1040, 'Week picker, Different by day (by hand)', 'hand'],
], true);
groups();
kinds();
navs();
behaviors();
map();
questions();
fitAll();
window.addEventListener('resize', fitAll);
if (document.fonts) document.fonts.ready.then(fitAll);
