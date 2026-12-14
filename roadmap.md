# Roadmap — MVP integrations (plan 2026-11-30)
## Member / admin Settings split — 2026-12-13
- [x] Personal Settings stays personal for every account; House controls moved to Admin Settings
- [x] Shared CRM, Zoom, roles, connectors and builder panels keep their personal and House controls separate
- [x] Desktop/phone screenshots and nine focused tests pass; member-role responses block Admin Settings and hide its links. No real saves or provider tests sent.
## Cohort process, rotation chart and popups — 2026-12-12
- [x] Cohorts Examples: process moved into the side panel under Member Engagement; new rotation ring replaces the bar chart
- [x] Cohort, program and Cashflow member popups: Escape closes, labelled close button and tabs, process card and rotation ring inside
- [x] Cashflow: rotation ring above the turn chart (a turn opens that member) and process card at the top of the side panel
- Checked at 1435, 820 and 393 in dark mode, no page errors or sideways scroll. Not checked: light mode; a saved cohort's Rotation tab with the ring (no saved cohorts exist yet); Programs Hub (/programs) left as is — it is a list of links with no process or rotation
## Queue — 2026-12-09
- [x] Profile gallery grid flexes to fill the right panel by item count (1, 2, 3, 4, 5-6, 7+ swipes); measured at 1109 and 820 with 2/3/4/6/9 tiles, 1435 before the iPad fix. Not checked: light mode, visitor view
- [x] Profile right panel: one frame/box/size for every style with same-size loading placeholder
- [x] Connect menu no longer stays open on laptop/desktop: closes on choosing, page change, page scroll and half a second after the mouse leaves; checked 32 cases at 1109 and 1435. Not checked: other top-bar menus (Motion, Account) for the same close-on-scroll behaviour; iPad at 820 shows the bottom menu instead, not this menu
- [x] DataVault AI Partnership Brief v1 (15 pages, Word + PDF in Files): discussion document only; nothing built or agreed; no prices proposed; legal points are flags for advisers
- [x] Top 6 full popup: loading/error/retry, numbered places, tap rearrange/remove, save/read-back, visitor view; checked laptop/iPad dark/light, persistence add/reorder/remove and restored original list.
- [x] In-page menus/filters one-line pass: shared rule + 15 rows, measured 438 page loads (docs/design/NAV-CONSOLE-MEASUREMENTS.md). Open: Lead Engine / Affiliate workspace rows (in-row dropdown needs a portal), Inbox quick filters at iPad width; 360 Campaign Builder / Build a Biz slow first load on phone (>20 s in some runs) not traced
- [x] Member profile perfection: fixed first moment/shortcut cut off at load, completion figure mismatch (72% vs 76%), blank flash for signed-in visitors, white-on-white Back arrow in light mode, unlabeled follow buttons, false embed warnings; audit 52 views before/after. Open: example figures on real profiles (question asked), owner photo is a Google link that sometimes fails to load, Top 6 save and Connect/Collab sends not exercised (would write real records), music pill untested (no track saved)
- [~] Platform-wide design polish, pass 1 done: wire/elevation/radius/type/motion tokens + wire-finish.css, banner edge stroke, lit card edge, tabular numbers, glass menus, DESIGN-SYSTEM.md. Open: page-by-page passes (feed cards, inbox bubbles, notifications, live room, wallet, settings, admin), full 25-page before set, light-mode active-tab contrast on Directory, hover-lift and grid-motif answers pending; 7 older failing tests (site index count, landing copy, leadership nav, GIF attach, auth pathways, private access, spotlight banner, two meeting suites) unrelated to today's changes
## Host Console first in Meetings Admin — 2026-12-09 (plan: .lovable/plan/host-console-first-in-the-meetings-admin-tab-2026-12-09.md)
- [x] Admin tab lands on Host Console (People); Host Console first in the Admin list and link row; House Command second
## Admin controls for the public pages — 2026-12-09 (plan: .lovable/plan/finish-the-admin-controls-that-run-the-public-pages-2026-12-09.md)
- [x] Page-by-page controls table for the 110 published pages (docs/ADMIN-PAGE-CONTROLS-MATRIX.md); 24 have a console entry
- [x] Console changes are recorded server actions (status, who can see, featured, archive, report review); rolled-back check passed for admin, member and bad values
- [x] Console added for Events, Cohorts, Agency catalog (Brand Builder / 360 / Build a Biz), Social feed, Blog; Directory reuses Profiles
- [x] Manage icon in the breadcrumb row on covered pages; edit-dock command on all of them; Review and Page tabs
- [ ] People actions (approve, decline, remove a seat or guest) from the console — still done in each page's manager
- [ ] Manage control on iPad and phone widths, where the breadcrumb row is not shown
- [ ] Remaining 86 published pages have no record console (text, sections and widgets only)
- Not exercised: a real status change through the console in the running app (server action checked directly and rolled back); each separate manager's own saves
## Profile Moments, fixed description box and button layout — 2026-12-09 (plan: .lovable/plan/profile-header-moments-fixed-description-box-and-button-layo-2026-12-09.md)
- [x] "Highlights" reads "Moments" in the panel, style picker, editor and messages
- [x] First moment open by default; box never closes; one box size in all three styles
- [x] Box bottom equals shortcut-row bottom at 1435, 1280 and 1024 (measured, own profile, all three styles; sample profile as visitor)
- [x] Message beside Video / Email / Call; centred Connect | Collab pair under a separator on laptop and iPad; phone unchanged
- [x] iPad shows the Moments panel under the shortcut row
- Not exercised: a real feature video playing in the shorter player, and the Feature video / Gallery styles at iPad width
## Profile header split down the middle — 2026-12-09 (plan: .lovable/plan/profile-header-split-directly-down-the-middle-2026-12-09.md)
- [x] Dividing line at the exact centre of the header at 1435, 1280 and 1024 wide (measured), own and sample profile
- [x] Left half tightened on narrow laptops so name and Video / Email / Call stay on one line; iPad and phone unchanged
- [x] Three right-panel styles fit the wider half at 1435 and 1024; light mode checked on Highlights (viewing only, no saves)
## Profile Final as the main member profile — 2026-12-09 (plan: .lovable/plan/make-profile-final-the-main-member-profile-2026-12-09.md)
- [x] Every member profile uses the Profile Final header on laptop/desktop; phone and iPad unchanged
- [x] Profile Final menu entries removed; old addresses forward to the profile; earlier header stored at /profile-original
- [x] Browser check at laptop width of own profile, public link signed out, sample profile, redirect and backup page; iPad and phone headers unchanged; light mode not rechecked
## Profile Final header polish, panel styles and Top 6 — 2026-12-09 (plan: .lovable/plan/profile-final-header-polish-three-right-panel-styles-and-top-2026-12-09.md)
- [x] Burning ID badge Contact Info button, lighter title bar, faint fire spots on the separator
- [x] Owner picks Highlights, Feature video or Gallery for the right panel; saved per profile
- [x] See my Top 6: three per row with names, arrange handle, remove, member search
- [x] Seven rule tests pass; laptop browser check of all three styles and Top 6 with isolated responses (no real profile writes); iPad/phone header unchanged; build OK
- Not exercised: a real video upload and playback, mouse drag (keyboard rearrange was checked), and real saves to the two new tables

## Profile hide settings in editors — 2026-12-09
- [x] Hide profile sections in owner/admin previews and editor navigation
- [x] Collapse hidden highlights, showcase sections/tabs and banners; retain compact restore controls
- [x] 33 focused tests pass; browser hide/restore checks at 1280, 940 and 393 with isolated responses, screenshots, and no real profile writes; build OK

## Shared Drive demo photography — 2026-12-09
- [x] Review all 61 shared files and curate 24 additional unique photographs (no duplicate exports or screenshot overlays)
- [x] Expand existing demo card/gallery pools without changing saved member media or page controls
- [x] Give the landing community media carousel six distinct photos; published videos still take precedence
- [x] Four photo-pool tests pass; laptop/phone landing carousel navigation and Moments image loading verified with screenshots; build OK

## Compact laptop illustration main pieces — 2026-12-09
- [x] Apply a shared laptop size scale to core blocks, tree headings, wheels and card spacing
- [x] Check 12 signed-in page/kit diagrams; dark/light screenshots; compare every kit size at 940/393 against the prior stylesheet (unchanged)
- [x] Run nine illustration/content tests and color guard
- Verification limit: Public V3 currently shows no growth illustration; full destination-click sweep was not completed (Agency view/loading changed between checks). Events diagram click did not open its existing popup; action logic remains untouched.
- Height target is approximate: long-text and six-row blocks remain 312–399px to preserve readable content and the original action rings.
- [x] Confirm compilation and save the approved change

## Opportunities RFPs and briefs — 2026-12-09
- [x] Start both panels folded, with independent heading controls and saved counts
- [x] Preserve existing content, form actions, and other pages' submission panels
- [x] Verify phone, iPad, desktop, both forms, and focused regression tests

## Illustration non-loss restoration — 2026-12-09
- [ ] Restore Member Journey phase buttons, all seven Agency system tabs and original empty-state designs
- [ ] Keep page diagrams optional and folded where they would displace primary content
- [ ] Remove global luxury overrides from unrelated panels, metrics, tabs and popup headers
- [ ] Audit all 33 touched files and browser-check every affected route on laptop and phone
- [ ] Add regression tests and run UI/build checks

## Agency console merged with V3 — 2026-12-09
- [x] Share the exact V3 hero, growth pitch, teams marketplace, overview, builders, catalog and data graphs with the console home
- [x] Keep the console header, working tabs, account records and inquiry actions
- [x] Verify laptop, tablet, phone and light mode; check V3 remains unchanged
- [x] Check team search, builder switching, visitor consultation booking and catalog navigation

## Profile Final — 2026-12-09 (plan: .lovable/plan/profile-final-laptop-and-desktop-2026-12-09.md)
- [x] New page Profile Final: identity back on the left, header split by a line, highlights on the right (laptop/desktop only)
- [x] Tier + level line, name, title bar, badge with city; fire info icon opens Contact Info; fire separator
- [x] Highlights: covers with titles, description and one custom button in place; owner add/edit/reorder/hide/remove; saved to the account
- [x] Listed in the account menu and the Connect menu; regular profile, phone and iPad unchanged
- [x] Checked signed in at laptop width: add, unsafe link refused, reload, contact popup, remove, sample profile in dark and light, phone
- [ ] Not exercised: cover photo/video upload, Message/Book/Shop buttons on a real profile, a signed-out visitor on a real profile
- [ ] Button choices are web link, Message me, Book me, Shop (opens the store); picking one specific listing is not built

## House video services: Zoom and Google Meet — 2026-12-08 (plan: .lovable/plan/house-meetings-zoom-and-google-meet-link-selector-and-full-s-2026-12-08.md)
- [x] Video services section in House Command: live connection cards, test, sync, Zoom host mapping and event log, links needing repair
- [x] Default video service with fallback order saved in House rules and used when scheduling House programming
- [x] Service badge and filter on Review queue, Live now and All meetings; Change video service in the meeting popup
- [x] House End/Cancel run on the real Zoom meeting or Google Calendar event; controls a service cannot do remotely are disabled with the reason; both results logged in Activity
- [x] Checked signed in on laptop, 940 window and phone: cards, default selector, connection test, Zoom filter, popup switcher, Live now tiles
- [ ] Waiting on Damu: House Zoom keys (Account ID, Client ID, Client Secret, webhook secret) and one sign-in to the House Google account
- [ ] Not exercised until those are linked: a real End/Cancel on Zoom or Meet, Change video service, Create link now, Sync now
- [ ] Scheduler still creates new Google Meet links on the host's own Google account; House-account Meet links are created from the House page; a later time change is not pushed to a House-account Meet event

## Global Calendar finish — 2026-12-08 (plan: .lovable/plan/global-calendar-perfect-the-ui-keep-every-original-design-el-2026-12-08.md)
- [x] Top bar: period title always visible, views and hubs on one line, search/ICS/New on the title row
- [x] Loading state; sample items only when nothing real is saved, labelled
- [x] Overview rings readable, panels inside the page edge; phone rings swipe in one row
- [x] Month: only needed weeks, shorter rows, "+N more" opens the day, phone dots with tap-to-list
- [x] Agenda/Timeline open at today with earlier items behind a toggle; Kanban wider one-row columns, upcoming first
- [x] One AM/PM time format, no fake midnight on deadlines; left panel scope buttons on one line
- [x] Checked laptop, 940 window, tablet, phone, light mode, entry popup from the month grid
- [ ] Not checked: the slide-out calendar panel from the side dock, Programming/Engagement hubs after the change, phone tap-a-day list, Quick add/ICS actions

## Event Tickets = Events in ticket cards — 2026-12-08 (plan: .lovable/plan/event-tickets-the-events-page-in-ticket-cards-2026-12-08.md)
- [x] Event Tickets opens the full Events page (header, diagram, tabs, filters, side panel, calendar, popups) with ticket cards; standalone mock list removed
- [x] Ticket carries the Events card's details and actions: saved time, seats bar, price, share/remind/calendar, settings menu, Details/Pricing/Pool panels, Get QR/Checkout/Unlock/Waitlist
- [x] Ticket cards on Upcoming, Exclusive, Past and the phone rows; tap opens the same popup on the same page
- [x] Biz & Member Tickets back on the directory tickets page; "Mock" tag removed from Event Tickets in the menu
- [x] Checked laptop, tablet, phone: tickets, pricing panel, settings menu, popup open/close, all tabs, directory tickets, Events cards unchanged
- [ ] My Events tab keeps its own list layout (it never used event cards), same as on Events
- [ ] Not exercised: a real Get QR / checkout / waitlist from a ticket, and a shared event link on the tickets address

## Landing versions — 2026-12-08
- [x] Visitors land on V2 (switch to V1, V3, V4 in the page header); V1 kept at its own address
- [x] V4 is the first page inside the platform each session (waiting on Damu's answer: inside the platform vs. first for visitors)
- [x] V3 rebuilt as the agency landing: ready-made Digital BPO Teams marketplace (sample specialists), agency overview with team cutout, four builders, Mastermind Data sample graphs; same blocks on the Agency home
- [x] Original V3 kept at /landing-v3-original; V1 and V3 source copies filed in docs/archive/landing
- [x] Checked laptop + phone: default version, switch, V3 sections, search/filter, originals, V4 first then feed, Agency home
- [ ] Not checked: tablet size, light mode, a signed-in member's V4 buttons

## Security: close all open findings and stop recurrence — 2026-12-08 (plan: .lovable/plan/security-close-all-50-open-findings-and-stop-them-coming-bac-2026-12-08.md)
- [x] Fresh full review run (55 items, 3 Critical); 42 fixed and marked, 4 recorded as accepted trade-offs with reasons
- [x] Database rules: no self-rewards, suspension/verified guard, suspended accounts lose staff powers, playbooks for buyers only, phone limits staff only, team mailbox staff only, empty admin grant removed, storage size limits
- [x] Shared guards: file gates (app + backend), role guard, recipient rules, no backup keys; 55 backend functions republished
- [x] check:security command in prebuild, baseline file, 7 rule tests, written rules, docs/SECURITY-ACCEPTED-RISKS.md
- [x] Confirmed live: signed-out calls refused on 8 functions; self points grant and self data credits refused as administrator; playbook catalog loads; images load on Social Feed and Directory
- [ ] 9 items still open, waiting on Damu's choice (accept as designed or tighten): member website fetch, WordPress test fetch, Gmail send to any address, catalog push by record key, public form view counts, public lead form contacts, referral click counts (2), admin HTML file preview
- [ ] Not exercised in the app: opening a vault file, meeting file, chat attachment, evidence file and developer file after the switch; checkout price allow-list; call recipient rule on a real line
- [ ] Next full review to confirm the fixed items stay closed (the last one read the code before these changes)
- [ ] 11 older failing tests in meetings, banner, leadership nav, alpha access and GIF upload are unrelated to this work and still fail
- [ ] Test record left in Compute runs ("someone/unknown-actor", failed) from the live check
## Global social feed — 2026-12-08
- [x] One shared thread: every member's posts, listings, events, opportunities, public media and articles, under real accounts; device copies and repeated saves collapse
- [x] Cards open the real record, message/profile/call the real member, send real reports; event date/place and listing price shown
- [x] Thread fills in as you scroll (8 posts at a time), so taps respond right away; checked laptop + phone
- [ ] Following sort does not yet include real members you follow (it matches the sample roster only)
## Contact panel header — 2026-12-08
- [x] Buttons beside the name behind a divider (icons on laptop/tablet, labelled on wide screens), Details/Profile switch centred, header about 40% shorter; checked desktop, laptop, tablet, phone
- [x] Luxury diagrams (wheel, tree, fan-out) lifted to sit right under the page header on Start Here, Rewards, Wallet, Agency home, Member + Partner Journey; added to Social Feed (wheel), Directory (wheel), Events (fan-out), Marketplace (tree), Academy (tree) from each page's own records; foldable, remembered per device, phones start folded; all 11 pages checked at 940px and phone
- [ ] Luxury diagrams: Plans page and Build Your Brand not rechecked this pass; Directory industry pick and Marketplace/Academy topic pick set the page's existing filter but the filtered list was not screenshotted
## Luxury infographic design pass — 2026-12-08 (plan: .lovable/plan/luxury-infographic-design-pass-from-the-luxurious-infographi-2026-12-08.md)
- [x] Element kit from the pack's own shapes (frames, plates, badges, pill titles, glass cards, ring icons, medallion, core block, sparkles, sweeps) in dark and light; private check page /style/lux
- [x] Wheel, Tree and Fan-out diagrams; checked on laptop and phone
- [x] Diagrams placed: Start Here, Build Your Brand, Agency home, Plans (shows once packages exist), Member + Partner Journey, Rewards, Wallet
- [x] Everyday finish on shared cards, section title bars, number tiles, in-page tabs, popup headers, step circles and empty states; core pages checked dark (laptop + phone) and light (laptop)
- [x] About shortcut on profiles switched from light blue to gold; Wallet page crash on unknown receipt kinds fixed
- [ ] Profile About wheel — held: focus areas already have their own Focuses shortcut, needs Damu's call on duplicating them
- [ ] Public landing "How it works" diagrams — held: landing compositions are protected by an earlier decision, needs Damu's call on which landing version gets them
- [x] Six flyer sections built from the flyer's own layers (Flyer Feature, Spotlight Hero, Arch Trio, Poster Strip, Catalogue Spread, Ticket Stub); Lookbook page at /lookbook; real featured solution flyer on Agency home; checked laptop + phone
- [ ] Flyer sections on Home feed, Marketplace, Events, Academy, Lead Exchange, Rewards and Cohorts fed by each page's real records; Drops page; Lookbook link in the menu
## Selected security fixes — 2026-12-08
- [x] Treat stored mention handles as text, never executable markup
- [x] Move Member Journey retention plans to the protected archive store
- [x] 18 regression tests passed; anonymous reads expose no rows, invalid access is blocked and verified archive code succeeds; publish build and private-text output check passed
## Phone menu arrows — 2026-12-08
- [x] Slim shared arrow lanes and chevrons while preserving swipe and tap navigation
- [x] Checked Opportunities, Events, Academy and Directory at 360/393/430px, iPad and laptop; screenshots and 13 scrolling regression tests passed
## Opportunity card layout — 2026-12-08
- [x] Tighten phone card spacing and align poster, save and View controls without changing record data
- [x] Checked 360/393/430px phones, iPad and laptop; original detail opens and guest Save requires sign-in
## Shared text editors — 2026-12-08
- [x] Map shared body, messaging and section editors, their callers, formatting controls and cursor helper
- [ ] Apply targeted fixes and check phone/laptop writing and published text — waits on Damu's main-problem choice
## Native calls, chat and phone hardening — 2026-12-08 (plan: .lovable/plan/native-phone-video-chat-and-telecom-full-hardening-plan-2026-12-08.md)
- [x] Phase 1 access: seats, rooms, call records, messages, receipts, server blocks, private channels (trialled as ordinary members; channels checked live)
- [x] Phase 2: live call/message rules recorded in database history; fake carrier function removed
- [x] Phase 3 calls: abandoned-call settle + hourly pass, heartbeat, confirmed status saves, 20s reconnect, server room invitations
- [x] Phase 4 chat: fixed member-to-member sending, queue lock + set-aside, stable paging, unread fixes, full-history search function, notification retries
- [x] Phase 5 carrier line: numbers, texts, bridged calls, incoming calls/menu/voicemail, signed webhooks, consent/STOP/quiet hours/caps, My numbers screen
- [x] Phase 6: 1:1 call recording with in-call consent
- [ ] Two-device call, recording and group-room run on the private channels — waits on a second signed-in test account (needs owner approval)
- [ ] Carrier actions against a real account — waits on SignalWire or Twilio keys; relay for strict networks waits on relay keys
- [ ] Browser softphone leg for phone-number calls (carrier browser SDK) and real per-message pricing
- [ ] Group-room recording; hide the old REC flag on the group stage
- [ ] Inbox search box wired to messages_search; daily clean-up of abandoned chat uploads
- [ ] Old phone tabs (Carrier dialer, SMS, Voicemail, Power Dialer) still use device-only data — retire or point at the carrier line
## Paid courses — 2026-12-07 (plan: .lovable/plan/paid-courses-rules-screens-and-real-checkout-2026-12-07.md)
- [x] Phase 1 server rules: seller check, sale guards, group pay refusal, sales summary
- [x] Phase 2 buyer screens: Free/price tags, Buy access through the cart, locked lessons, real counts
- [x] Phase 3 seller screens: Access & sales tab (price, readiness, sales, gift access)
- [x] Phase 4 refunds and House oversight (paid courses, approve/remove sellers)
- [x] Phase 5 tests: 9 rule tests + server trial runs (buy, double-buy, group pay, refund, gift, seller approval) all pass
- [ ] Signed-in on-screen run: buy with a funded wallet, refund, and the Access & sales tab — waits on a signed-in member/seller session in the preview

## Slim layout pass — 2026-12-07 (plan: .lovable/plan/slim-sexy-layout-pass-…)
- [x] Shared page banner: title + script + button on one line (phone), copy beside title (iPad/laptop); About moved into the phone trail row
- [x] Events: side-by-side phone cards, shorter laptop cards, panels closed by default, slim featured strip and stats line
- [x] Academy: slim course cards, no blank video placeholders
- [x] Meetings, Cohorts and Groups cards slimmed; Groups/Cohorts on the short banner; Meetings "View as" out of the banner (sleek pass 3)
- [ ] Sleek pass 3 leftovers: long boxes on Rewards, Members, Wallet, Agency; laptop event card; merge Cohorts ticker + XP strips; box-inside-box sweep; iPad pass
- [ ] Sweep feed, groups, wallet, directory, business pages; extract shared CompactListCard + MODULE-STANDARDS entry
- [x] Before/after measurement table: docs/design/SLIM-LAYOUT-MEASUREMENTS.md

## Audit fixes (code-truth audit 2026-12-06, docs/audit/) — ranked
- [ ] 1. Stop free paid event tickets / minted seller balance (event_purchase non-wallet rail) — waits on owner go-ahead (money)
- [ ] 2. Add Stripe webhook signing secret so card payments settle — waits on owner key
- [ ] 3. Enforce paid listing tier in the database (listings insert rule) — waits on owner go-ahead (access)
- [ ] 4. Export live access/money/2FA functions into repo migrations — waits on go-ahead
- [ ] 5. Make bookings and reward redemption save on the server
- [ ] 6. Remove false success messages (Agency Create Pool, Academy enroll/unenroll/review, Rewards redeem/adjust)
- [ ] 7. Agency / Build a Biz checkout calls a function members cannot run
- [ ] 8. Business directory and Social Hub interactions use real data
- [ ] 9. Zoom/TURN/KLIPY/LinkedIn/TikTok/HighLevel-webhook keys — wait on owner keys
- [x] 11a. Deep scan criticals fixed 2026-12-07: affiliate credit from fake purchases, self-created commissions, public archived planning pages
- [ ] 11. Deep scan warnings: password-reset abuse, booking service publishing, AI draft injection, suspended media, referral click inflation — waits on owner go-ahead
- [ ] 10. Fix Zoom health check, hidden sync errors, partner key lookup, partial-refund math

## Profile ecosystem metrics — 2026-12-06
- [x] Replace the hero row with Connections, Followers, Opportunities, Offers and Helpful using saved activity and truthful privacy/loading states
- [x] Verify counting rules and laptop/desktop/tablet/phone presentation with screenshots; 10 tests passed, owner zeros and public privacy checked
- [ ] Include completed lead exchanges in Helpful — blocked by the absence of saved member-to-member completion records; sample/local exchange activity is intentionally excluded

## Real Zoom meeting execution — 2026-12-06
- [x] Audit the existing API, webhook, scheduling and host controls against Zoom documentation; full scope/conditions in docs/meetings/ZOOM-SERVICE-AUDIT.md
- [x] Connect missing registration, webinar, recordings, reports, settings and documented live controls in the existing meeting workspace; unsupported SDK/transport controls do not claim execution
- [x] Add focused service/availability regression tests, deploy Zoom API/OAuth/webhook, verify live absent-credential refusal and token privacy, check all eight Zoom workspace tabs and capture desktop/phone/tablet screenshots
- [ ] Live Zoom create/edit/registration/recording/webhook round trip — waits on House Zoom S2S credentials, OAuth app/member connection, webhook signing token and a controlled live session
- [ ] Fully embedded SDK host controls and archive/automation transport activation — wait on SDK app/host authorization and user-owned execution infrastructure
- [x] Resolve stalled Zoom connection checks using the current SDK-issued session event, cleared on sign-out; fresh real-account browser checks now show the actual missing-credential result

## Animated social video banners — 2026-12-06
- [ ] Confirm placement (existing headers, feed, or both); awaiting Damu's choice
- [ ] Review the motion storyboard, render approved videos, and add them without replacing owner-edited content
- [ ] Verify playback and layout on desktop, tablet and phone

## Inbox contacts rail and rich chat — 2026-12-06
- [x] Contacts start as a compact avatar-and-name rail; selecting a contact opens the conversation and the expand control restores the full list
- [x] Preserve rich editor formatting, replies and embeds in live thread rendering; polish message motion and phone fit
- [x] Run focused formatting tests and verify desktop/phone Inbox interactions with screenshots
## Live meeting controls — 2026-12-05
- [x] Keep Show controls available independently of the optional status strip; verified on a signed-in phone live room, including Mute and host Room controls; in-page, group/1:1 pop-outs and native stage retain their own restore paths
## Selected security findings — 2026-12-05
- [x] Fix private media/catalog access, removed meeting access, second-factor bypass and forged barter rewards through server privacy/session checks and independent reward evidence
- [x] Validate host calendar ownership, bound/redact sync fields and protect referral visitor identity with signed receipts; preserve eight intentional variable-payment/authorized-message controls as explained non-applicable findings
- [x] Deploy six affected functions; 38 targeted tests pass, seven live private media requests denied, signed-in security service/navigation verified, basic scan clear; update only the 16 selected statuses (8 fixed, 8 explained ignores). Unrelated existing privateAccess test failure remains outside scope; no full payment/email/barter or enabled-second-factor live round trip certified
## Developer file hub — 2026-12-05
- [x] Publish 29 latest S4 system, hiring v11, phase v9, source and MVP/API evidence files in Latest Developer Files — S4; retain original groups
- [x] Configure a private hashed password for approved developers; verify accepted/rejected password, ordinary-member denial, saved 29-file read-back, signed-in Playbook preview and 721×593 library screenshot; existing downloads-off setting preserved
## Full Architecture and Playbook editions — 2026-12-05
- [x] Deliver consolidated v17 DOCX/PDF editions with complete v15 content retained and current code-evidence chapters integrated
- [x] Inspect all 270 PDF pages, verify original text/media preservation, update the suite register and rebuild System/Master archives (S4)

## Ultimate technical-partner workflow documents — 2026-12-04
- [x] Preserve the original hiring pack and system/phase documents; issue additive current editions (168 original hiring files byte-preserved)
- [x] Export the current published MVP list with source evidence and honest verification status (110 tags; 99 member-eligible; 110 source-resolved, acceptance not inferred)
- [x] Deliver the technical-partner workflow, build-status and system companions in a versioned master archive and Files collection (Suite S3; 54 new PDF pages visually inspected; no code remediation claimed)

## MVP finish plan (40-credit budget, 2026-12-01)
- [ ] Phase 1 — Money/sign-up: Stripe secret slot (owner), Pricing & Plans, server points redemption, Pathfinder event discount, Build a Biz order personal>partner>admin>House (rule lives only in DB function get_my_build_a_biz_rate), HighLevel cannot change tiers, Affiliates/Referrals codes
- [ ] Phase 2 — Live crashes (M_ID, toLowerCase, sign-in return link) + Home/Community/Wallet/Academy speed
- [ ] Phase 3 — Core member loop clean-up (real rows first, browser saves → account rows, Inbox links, event delete)
- [ ] Phase 4 — Marketplace/Agency/Growth clean-up
- [ ] Phase 5 — Mastermind CRM, My Space, Groups Manage
- [ ] Phase 6 — Signed-in 121-page sweep, status matrix update, publish
- Blocker: database unreachable 10:2x UTC; restart requested

## Slim global finish — all devices
- [x] Introduce shared element-density tokens without changing readable type or fixed chrome
- [x] Slim shared cards, controls, tables, banners and popup spacing; preserve density opt-outs
- [x] Capture Landing and Entry across laptop, desktop, iPad portrait/landscape and phone in both themes; verify laptop/phone email disclosure and validation
- [ ] Verify signed-in Feed, Directory, Profile, Agency, Wallet, Academy, Events, Inbox, Admin, Settings and a record popup — blocked by unavailable account connection and plan-access loading; no full-platform visual completion claimed
- [x] Run 30 existing navigation regression tests; preview compilation confirmed OK

## MVP navigation and lighter desktop/laptop
- [x] Repair confirmed shared navigation ownership, breadcrumbs, MVP filtering and repeated Back visits
- [x] Compact desktop banners and merge page information into the trail
- [x] Tuck desktop tools into one launcher without losing communication listeners
- [x] Run 50 targeted tests and capture eight key pages on five device sizes; guest launcher and Support verified
- [ ] Complete real member/admin 121-page flows — account checks remain in loading state; guest pages also encounter plan loading
- [x] Save the 121-page verification status table in Files
- [ ] Add status table to Develop — authorized page does not finish loading in this session

## Global Payments document option
- [x] Add the researched PayFac Developer option to a content-preserving v14 processor-plan DOCX/PDF
- [x] Verify every page visually and deliver the revised companions

## Naming guide revision
- [x] Preserve v1 and create v2 DOCX/PDF with the requested term-based names, related alternatives, checked availability and registrar caveats
- [x] Visually inspect every revised document page and deliver both companions

## Naming guide v3 — UnoMastermind
- [x] Add unomastermind.ai to the naming doc as a v3 addendum, with .io/.com checks and brand screening
- [x] Visually inspect all 18 v3 pages and deliver both companions

## Native communications baseline
- [ ] Optional SignalWire activation stays separate from direct native calls — awaits House/member SignalWire connection
- [x] Assess open-source scalable video: LiveKit supports DigitalOcean VMs; Cloudways lacks root access, so media hosting needs a separately controlled server
- [x] Phone opens native member voice/video/messages through shared call/message actions
- [x] Network candidate test in member communication settings and Web phone
- [x] Own-server relay credentials take priority over optional Cloudflare
- [ ] Relay deployment + external-network call test — needs a user-owned server
- [ ] Group media server, larger rooms, screen-share/recording validation — needs a user-owned server
- [x] Native voicemail capture and authorized playback through existing private message attachments, with missed-call references
- [ ] Domain email send/receive and member aliases — needs domain choice and verified sender transport; free outbound email is not guaranteed
- [x] Durable account-scoped native offline outbox with stable message UUID retries
- [ ] Consented background push — pending subscription storage, VAPID sender and dedicated messaging worker; no background delivery claimed
- [x] Owner Inbox private voice upload/playback, second-account authorized attachment read, offline text read-back once
- [ ] Full two-device communication round-trip verification — needs completed test-member onboarding, independent Wi-Fi/mobile devices and working email sender

- [x] MVP page → service matrix + MVP filter in Integrations
- [x] integration-action server step, allowlist, activity log, health counts
- [ ] House Stripe secret: the saved "secret" key is a publishable key — waits on Damu pasting the real secret key
- [ ] Keys/sign-ins still needed: Twilio or SignalWire, Slack, Resend, KLIPY, WordPress, Zoom, Google Calendar/Drive, Moov, social schedulers
- [ ] Signed-in webhooks (Stripe, HighLevel, Zoom, Twilio) for new actions; write actions (SMS, Slack alert) need a UI form
- [ ] Wire "Run" actions into the MVP pages themselves (contacts, phone, help) once keys exist

## Key file legend
- [x] Inventory key documents and archives; distinguish latest standalone files from stale bundle contents
- [x] Produce and visually verify the categorized DOCX/PDF legend
- [x] Group referenced files in Key File Legend collection

## MVP Pages Guide
- [x] DOCX/PDF of MVP side + top menu pages, sub-pages/tabs, plain descriptions and content

## New workspace Gmail / Calendar
- [x] Decided: House Gmail for platform; members connect own Gmail inbox + calendar/booking, synced to HighLevel when they have a subaccount
- [ ] Workspace Google client for member Gmail/Calendar — waits on workspace admin creating it in App User Connectors settings
- [ ] Member connect + booking/availability sync to HighLevel (build after client exists)
- [ ] House Gmail reconnect + test send

## HighLevel sub-account inbox (plan 2026-12-03)
- [x] Per-sub-account access, no House-key fallback, verified token save, data-type catalog + per-location check
- [ ] Waiting on Damu: a Private Integration token from each sub-account (or HighLevel app install) + refreshed House token
- [x] Admin "All sub-accounts" inbox: combined rows retain location identity, per-account replies/history/read state, partial-failure warnings; live admin picker + aggregate responses verified
- [ ] Per-type sync selection, per-location webhooks, member ↔ sub-account assignments
- [ ] Live all-account conversation/reply round trip — waits on working sub-account access (all three locations reported access errors during the 2026-12-03 admin check)
- [ ] New signups stuck on "Working…" — fresh signup works on live site; waiting on whether Shuntae can retry
- [x] Business Watch & Work showcase

## Approved 2026-12-07: banner buttons, Network / Networth, menu document
- [x] Part 1: one compact banner button size on phones, every page (signed-in-only pages not yet measured)
- [x] Part 2: menu views become Network / Networth (split rule, side menu, phone dual switch above Explore, small Create/Recent console, Menu Manager per-page side). Top/iPad/bottom bars deliberately not split.
- [x] Part 3: "Menu & Public Pages" module on Site Index + Word/PDF document with menu screenshots (screenshots are a dated capture; re-capture after menu changes)

## Builders: entered = saved = shown (plan 2026-12-07)
- [x] Phase 1 Events: saved program loads back, popup/card read it, time zone, category, cents, required venue/stream, RSVP quick view
- [x] Phase 2 Feed Full builder, Barter post, Marketplace popup
- [x] Phase 3 Course popup, Booking popup custom locations (hosts still open: popup lists sample hosts; needs booking flow to accept real host accounts), Cohort times, Newsletter round-trip, Form Studio snapshot error
- [x] Phase 4 Trace remaining builders (Quick Listing, Product, Contribute, Session/House Session, Mastermind Room, Calendar composer, Mentorship, Cohort submit, Agency/Brand/Campaign/Team/Solution, Group, Pool detail)
- [ ] Phase 5 Every-device check of each builder and popup (checked so far: event popup phone+laptop, barter builder phone, Full builder laptop)
- [ ] Open from the trace: Contribute drafts and @mentions are not stored; Co-Op pool submissions have nowhere to save; marketplace popup Insights/History tabs still sample on member listings

## Remove sample ROI page footers
- [x] Remove all ten member-facing placements and their empty wrappers; label the private journey sample widgets.
- [x] Checked nine member-facing pages plus membership embeds at laptop/phone sizes; original Barter checked in source and laptop (phone load unverified); private journey labels checked on both sizes; archive tests pass.

## Control Tower gaps (after 8 Dec pass)
- [ ] Payment processors: platform-wide view through a safe summary (no saved settings exposed).
- [ ] Partner deliverable advance from the Tower (server action not open to admins yet).
- [ ] Meeting host reassign and cohort roster/join decisions inside the Tower (today: Meetings and Cohorts pages).
- [ ] Reviewed actions for groups, events approval, academy and listings (today: direct admin edits with a logged reason).
- [ ] Signed-in click-through of every changed Tower list on laptop and phone.
- [ ] Provider keys (owner): card settlement, Zoom, HighLevel inbound, Google sign-in, social networks.

## Proposal inquiries (open)
- Request buttons outside Brand Builder (360 Dream Team canvas, Campaign Builder request popup, public landing brand build, account live-chat) still save a proposal directly without the linked Support Desk ticket or saved form details; move them to `submitInquiry`.
- A real inquiry has not been sent end to end since the form was extended (the check stopped before saving); send one and confirm it appears in Proposals and the Support Desk.
- House replies still start from a template only; pre-filling the reply from the member's picked options is not built.

## Profile shortcuts and global page errors (8 Dec)
- [x] Remove member-profile metric boxes and their surrounding panel; laptop/phone screenshot checked.
- [x] Slow member-profile shortcut drift, manual pause, selection stop, reduced-motion guard; four tests and laptop/phone movement/pause/selection checks passed.
- [ ] Finish all-page error-screen checks: member desktop passed (259 static routes); sequential guest/phone scan running. 48 record-path probes found no error screen; /u/1 and /profile/1/listings loading not confirmed. Event-host bad-link rejection fixed and checked.
- [x] Sign-in return fragment scroll fix: harmless synthetic return checked in browser; fragment parsing regression tests added.

## Cohort popouts: build and service execution pass (8 Dec 2026)
- [x] One popout for saved and sample cohorts; real apply/withdraw through the audited cohort service; real roster, facilitator and saved figures; samples labelled; fake submit and endorse removed
- [ ] Exercise a real application end to end once a live cohort exists (no saved cohort yet; checks ran with the save step stubbed)
- [ ] Optional, only if asked: saved endorsements with a House points rule; saved pool/fee/payout schedule per cohort; retire the sample cohort list

## Whole luxury pack and Agency conversion — 8 Dec 2026
- [x] Shared Agency growth pitch: fan-out, pillars tree, eight-step wheel, three-step strip; six builders/systems linked to existing pages
- [x] Product cards and pill headings; shared with V3 and Agency console, original copies unchanged
- [x] Page diagrams: Build a Biz, 360 current build, CRM, Data, AI Studio, Agent Builder, AI Delivery, Cohorts Programs and Meetings; existing diagrams retained
- [x] Brand Sprint step strip and shared empty-list gem art
- [x] Six diagram-content tests and colour guard passed
- [x] Laptop/tablet/phone: V3 pitch, CRM, Build a Biz, AI Studio and Cohorts diagrams in both themes; V3 Start my build anchor and Brand Builder link; Cohort program popup
- [x] Pack tree, wheel and three-step strip captured on tablet/phone; Mastermind product cards captured on phone
- [x] Signed-in laptop Agency console: pitch in both themes and Start my build opens consultation popup
- Verification limits: Agency console tablet/phone checks stalled in the existing page and could not be completed; Data, saved-agent, AI Delivery, campaign-mix and Brand Sprint diagrams were typechecked but not exercised with populated records. No consultation was submitted.

## Public-page laptop design capture — 2026-12-08
- [x] Enumerate static public routes and explicitly include all landing versions and Entry
- [x] First screenshot pass across 174 addresses; aliases identified
- [x] Finish failed screenshot retries and capture additional main-tab destinations (182 addresses, 153 distinct pages, 269 PNGs)
- [x] Export and check 153 layered raster PSDs; all segmented composites equal their source screenshot; actual Events PSD independently flattened and matched
- [x] Package indexed screenshot folders, coverage notes and four PSD ZIPs in Files collection; raster-only limitations documented

## Compact luxury illustrations — 2026-12-08
- [x] Compact shared wheel, tree, fan-out, sections and Agency kit spacing; retain shapes, colorway and actions
- [x] Captured Connect and Agency landing/console wheel, tree and fan on laptop, tablet and phone in both themes; Connect fold/reopen, keyboard and labelled Groups action passed
- [x] Six existing illustration tests, palette check, whitespace check and latest app compilation passed; shared usages checked for size exceptions

## Sign-up and phone-only sign-up (9 Dec)
- [x] Phone-only sign-up on Entry (code by text, account created on confirm)
- [x] Existing-email sign-up says so; reset email falls back to built-in link; no two-step lockout when the service is down
- [x] Text delivery order: free web text (carrier email-to-text) first, House HighLevel text as backup (Damu, 9 Dec)
- [ ] Waiting on Damu: reconnect a sending mailbox (Gmail sender disconnected since 30 Nov) so web text and app email can send; House HighLevel key must allow texting for the backup
- [ ] After a sender works: confirm a real phone-only sign-up end to end with a real number
- [x] Skip onboarding shown as a top banner on setup page, popup and sign-up steps (9 Dec)

- [ ] Export the full agency pages into a remixed project (asked 9 Dec, while business profiles were being finished). Waits on: this chat cannot create or write into another project; needs the owner to remix, then trim there.
- [ ] Saves must show without a refresh on every page (asked 9 Dec). Done: profile-by-link header refresh; shared refresh after any table save in the same tab (liveHub write echo). Open: pages that load once without useLiveTable or table-keyed queries, and saves made through RPCs/functions, still need a per-page pass; waits on Damu naming the saves he saw stick.
