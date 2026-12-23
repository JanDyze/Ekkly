# Changelog

The version lives in `package.json` and reaches the app as `__APP_VERSION__`
(see `vite.config.js`); the foot of the Settings page shows it.

While the app is pre-1.0 the module set is still moving — finances has been out
and is back — so **breaking changes ride on a minor bump**. 1.0.0 is for when
the modules a church depends on stop being added and removed.

Dates are the commit dates of the work, not tag dates: versions 0.1.0 through
0.6.0 are reconstructed from history, which had no tags. Tag them retroactively
with `git tag -a v0.6.0 <sha>` if it ever matters; the shas are listed here.

## [0.37.32] — 2026-12-24

Attendance asks only for what somebody can still remember, and no longer
takes a week nobody counted for a week nobody came.

### Added

- **Leave out the older ones.** To record has the last two weeks first and
  everything older folded under them, with one tap to leave it all out. Each
  can be taken back.

### Changed

- **Not seen lately goes by gatherings that were counted.** Someone is on it
  after missing two or more of a kind they come to, and each says how many. A
  church that stopped counting for a while was told most of its people had
  gone.
- The home asks for the latest gathering not counted, not the oldest.
- The recorder has one way back, in the top bar.

### Fixed

- The calendar's list says "6:00 PM", as everywhere else, not "18:00".
- Attendance's home showed 40 people not seen lately when there were more.
- The recorder no longer scrolls sideways on a computer.

## [0.37.31] — 2026-12-24

Schedules: people say when they are away, and the schedule says who it means.

### Added

- **Sundays I'm away.** In My turns, tap the Sundays you cannot serve. Whoever
  plans sees it while choosing people, on the Sunday and on the calendar, and
  is told on Schedules' home when someone already on a Sunday cannot make it.
  Only the date is kept, never a reason.

### Changed

- **Two people with the same name are told apart** wherever the schedule is
  read: "Jayson C." and "Jayson R.", not "Jayson" twice.
- On the calendar, what still needs someone is marked at the end of the row
  ("1 open, 1 away") instead of being the first thing cut off.
- Clearing a Sunday asks first, and closing an editor with unsaved changes
  asks before they are lost.

### Fixed

- On a computer, planning a Sunday opened its editor underneath the page. It
  opens over it now.
- A Sunday's date is no longer cut short on a phone.

## [0.37.30] — 2026-12-24

People, gone through screen by screen: every month's birthdays, and records
that are quicker to read and fill in.

### Added

- **Birthdays for any month.** Birthdays has the twelve months across the top,
  so January's celebrants can be known in December. **Send to a chat** puts
  the names and days in a message for the group chat, never anybody's age.
- **Add what is missing from a phone.** A record with no number, email,
  birthday or address has **Add** beside each, opening the right step.

### Changed

- A person's attendance opens on the latest months, not the oldest.
- A record on a phone has one back arrow, not two, with Edit beside the name.
- Back from a person goes to where they were opened from: Birthdays, a
  ministry or the records to fill in, rather than always to Everyone.
- Not in a ministry lists the children last, after those who might be asked.
- The sheet for adding many people shows its example in the first row only.

### Fixed

- The names in the top bar were cut to a letter or two on a phone.
- What YUNIT says on the page-not-found screen no longer runs off a phone.

## [0.37.29] — 2026-12-24

The schedule goes to the group chat in one tap, attendance goes to Excel, and
the whole app was read through for the quiet kind of mistake.

### Added

- **Send the schedule to a chat.** A published month, or one Sunday, has
  **Send to a chat**: who is doing what, as a message ready for Messenger,
  Viber or WhatsApp. On a phone it opens the share sheet; on a computer it is
  copied. A draft cannot be sent, and roles nobody has are left out.
- **Attendance in Excel.** By month, in Attendance, has a spreadsheet for each
  year: every gathering, how often each person came, and for each gathering
  that repeats, who was at which one.
- **2027's Philippine holidays** are on the calendar.

### Changed

- **Updates are a much smaller download.** The parts of the app that rarely
  change are kept on the phone between updates, so a new version is about a
  third of what it was.
- **Leaving a page with something unsaved asks first**: lyrics being edited,
  people typed into the add sheet, answers in Missing details. Questions like
  these are Ekkly's own dialog now, not the browser's.

### Fixed

- **The calendar no longer stops on 31 December.** Weekly services and
  birthdays now show for last year and next year too, so January can be
  planned in December.
- **Deleting an agenda item no longer moves notes onto the wrong item.** The
  notes and decisions under the items below it move up with them, and it asks
  before deleting. The same goes for reordering an agenda while editing.
- **Two people working on the same minutes, line-up or series** no longer
  write over each other's part.
- **Attendance marked just before leaving the page is saved**, and an edited
  service is no longer offered for counting twice.
- **A CSV of people keeps its accents**: "Niño" arrives as Niño and is matched
  to the Niño already on the roll.
- **The books agree with themselves** when an entry is dated before the
  opening balance: it no longer moves the running balance, and the statement
  says how much of the month was already in the opening figure. The
  spreadsheet lists transfers in a column of their own.
- **The activity email reports the finances correctly**, in pesos and from the
  current ledger.
- **Phones of people who have left the church** no longer receive its
  notifications.
- **Only administrators can change someone's ministries through Claude or
  YUNIT**, as in the app, since a ministry carries permissions.
- **Changing the calendar needs permission to manage events** on every screen
  that offers it, and a double tap on Save no longer saves twice.
- Birthdays on 29 February are kept on 1 March in other years.
- Gatherings kept private stay private on the public page when one date of
  the series is edited.

### Removed

- Code and packages nothing used, among them the old development server and
  four libraries, clearing the critical security warnings in what the app
  ships with.

## [0.37.28] — 2026-11-11

The home keeps its shape when the screen changes size.

### Fixed

- **Turning a tablet or resizing the window no longer breaks the home.** With
  the home open on a narrow screen, widening it to a computer's width (turning
  an iPad on its side, making a browser window bigger) left the home half
  rearranged: the computer's columns squeezed onto a phone's width, the church
  missing, and nothing right again until the page was reloaded. The home now
  switches cleanly both ways.
- **The church no longer disappears after a trip through the narrow layout.**
  Going from a wide window to a narrow one and back could leave the church
  gone from the foot of its column. It now stays where you put it.

## [0.37.27] — 2026-11-11

New minutes and small-group sessions start on the right day, early in the
morning too.

### Fixed

- **New minutes and sessions are dated today, whatever the hour.** Before 8am
  in the Philippines, starting new minutes or logging a small-group session
  filled in yesterday's date. They now take today's date from your phone or
  computer.
- **A session logged on its meeting morning counts as logged.** It was dated
  the day before, so the group stayed in Needs attention as never logged.

## [0.37.26] — 2026-11-11

The day's verse is back on the home, and the church can be moved again.

### Fixed

- **The verse for today shows on a phone again.** Since 9 November the home
  on a phone showed the church on its hill with no verse beside it. It is back,
  and it still steps aside when the apps fill the screen.
- **The church at the foot of the home can be picked up on a computer.**
  Pressing the church to drag it to another column did nothing, while pressing
  the empty ground to its left picked it up. It is taken by the church itself
  again.

## [0.37.25] — 2026-11-11

Picking an event's icon on a computer works properly again.

### Fixed

- **The icon picker opens over the whole screen.** On a computer, choosing an
  icon for an event opened the picker under the bar along the top: the bar
  stayed bright and clickable, and on a laptop the top of the picker, with its
  title and close button, was hidden behind it. It now covers the bar like
  every other window.
- **Escape closes only the window on top.** Pressing Escape in the icon picker
  also closed the event you were writing and threw away what you had typed.
  Now it closes just the picker, and a second Escape closes the event. The
  same goes for any window opened over another, such as a confirmation over a
  form.

## [0.37.24] — 2026-11-11

The name on the front door's top bar is a size smaller.

### Changed

- **The Ekkly name beside the logo on the front door is a little smaller**, so
  it sits evenly with the links and buttons across the bar. The window mark
  beside it keeps its size.

## [0.37.23] — 2026-11-11

The front door's top bar is tidier.

### Changed

- **The logo stands alone on the left, and everything else is on the right.**
  What's inside, How it works, Pricing and Questions moved over beside the
  light and dark switch, Console and Get started, with a thin line between the
  links and the controls. Every link and button on the bar is now the same
  height and shape, so the bar reads as one row ending on Get started. On a
  phone it still shows just Pricing, the switch and Get started.

## [0.37.22] — 2026-11-09

The Bible's back button goes home, as every other app's does.

### Changed

- **The Bible's back button always goes to the home of all apps.** It used to
  return to whichever page the Bible was opened from, so opening it from the
  All apps page and pressing back left you on All apps. It is now the same
  link the bar over every other app uses, to the home, however you arrived and
  however many chapters you have read.

## [0.37.21] — 2026-11-09

The Bible's back button looks like every other app's return.

### Changed

- **The Bible's back button now wears the Bible's picture.** It is drawn the
  way the bar over every other app draws its return: a small chevron, then the
  app's own picture, in place of a plain arrow. It still goes back to where you
  came from, or to all your apps if you came in by the address.

## [0.37.20] — 2026-11-09

The Bible has a way back.

### Added

- **A back arrow on the Bible page.** The page has its own header and no bar
  above it, so there was nothing on it that led out. The arrow sits at the
  left of the header, the same arrow every other page uses, and takes you back
  to where you opened the Bible from, or to all your apps if you came in by
  the address. Jumping to a chapter from the book picker or a search does not
  make it step back through those chapters one by one: it leaves the Bible.

## [0.37.19] — 2026-11-09

Adding a small group works on a computer again, and the form looks like the others.

### Fixed

- **The New group form can be used on a computer.** Pressing + on the Groups
  page used to open the form half-hidden below the screen, so a group could
  not be added. It now opens beside the list, the way a new task or prayer
  concern does, and Edit on a group's own page opens the same form beside the
  group. On a phone it is still a sheet from the foot of the screen.

### Changed

- **The group form matches the rest of Ekkly.** The same card and fields as
  Tasks and Prayer, the meeting day and the leader picked from Ekkly's own
  list instead of the browser's grey one, Save and Delete along the foot, and
  Enter in the group's name saves it. Enter in the members' search box only
  searches.

## [0.37.18] — 2026-11-05

Needs attention on the home gathers what is waiting in every app.

### Added

- **Needs attention on a computer's home now lists what each app is
  waiting on**, not only your overdue tasks, accounts to link and gatherings
  to count. A month's line-up still a draft, Sundays with open roles,
  people asking to join, newcomers nobody has reached yet, things not
  returned or waiting for repair, a small group's session not logged,
  meetings still rough notes, action items that never became tasks, and
  late tasks given to nobody each get a row of their own. Each shows only
  to whoever can act on it, and opens where it is dealt with. Finances stays
  in its own app, since gathering the whole book every time the home opens
  would cost the church too much.

## [0.37.17] — 2026-11-04

The roadmaps become a game map: chunky 3D pieces and popups.

### Changed

- **Every piece has depth.** Steps, sidetracks, goals and buttons stand on
  a darker edge of their goal's colour and press down when tapped; the road
  has a kerb; each goal stands on a raised island with its name on a raised
  sign and a badge of how far along it is ("2/4", "Done!"). A finished step
  shows a check, and a reached goal throws up three stars.
- **Tap a piece for a popup** beside it: a step's name, where it stands, its
  stars and notes, with **Mark done** (which asks how it went, with three
  stars, right there), **Edit** and **Sidetrack**; a goal's progress bar,
  next step and **Open the road**. The full sheets for typing pop open too,
  with chunky buttons in the goal's colour.
- **The bar on a goal's road** shows a progress bar in the goal's colour.
- A short road sits in the middle of the screen rather than at its foot.

## [0.37.16] — 2026-11-04

The roadmaps really stop sliding.

### Fixed

- **Goals no longer slide into place as a roadmap opens**, nor the goal at
  the top of a road. Every button in the app eases any change over a fifth
  of a second, and that took in where these are placed, so they slid from a
  first guess at the screen's width to their real place.

## [0.37.15] — 2026-11-04

Nothing slides on the roadmaps.

### Changed

- **The roadmaps no longer slide.** Going into a goal and back is a plain
  fade, the sheets for a step and a goal fade in where they stand instead of
  sliding up, and steps, goals and the flag are simply in their new place
  when something changes, rather than gliding there.

## [0.37.14] — 2026-11-04

Calmer movement on the roadmaps.

### Changed

- **Opening a goal fades into its road**, and going back fades out to the map
  of goals, instead of cutting from one to the other.
- **A road opens at the flag** rather than at Start, so there is no long
  scroll up the road each time. Finishing a step only moves the map if the
  flag would otherwise go out of sight.

## [0.37.13] — 2026-11-04

Roadmaps get a page of their own, and colour.

### Changed

- **Roadmaps open on a page of their own**, `/platform/roadmaps`, the whole
  screen under a slim bar, instead of squeezed beside the console's list. A
  goal's road has its own address too (`/platform/roadmaps/<goal>`), so back
  and a shared link land on it. The console's Roadmaps opens the page.
- **Every goal has a colour of its own**, from Ekkly's palette: its circle on
  the map of goals, and on its road the stretch travelled, the steps done and
  the flag.
- **Less on the screen.** A goal on the map is a big circle with its steps
  done inside and its name under it, nothing more. On a road, step names are
  plain words beside the stops, with no boxes or dates, and only the step
  you are on says "Here now".

### Fixed

- The maps no longer wobble as they open.

## [0.37.12] — 2026-11-04

Roadmaps fit on one screen.

### Fixed

- **Roadmaps no longer scroll twice.** The map takes exactly the room left
  under the console's bar, so only the map scrolls, never the page around it;
  and the goal cards are a little more compact, so a few rows of goals fit
  without scrolling at all.

## [0.37.11] — 2026-11-04

Every goal on one map, joined where one leads into another.

### Added

- **All goals, in the console's Roadmaps.** The section now opens on a map of
  every goal: each one a card with how far along its road it is and its next
  step, and roads between the goals that lead into each other — your own
  church using it, then selling it to a church, then a hundred churches, with
  the mobile app running alongside. Open a goal to see its road as before.
- **"Comes after"** on a goal says which goals lead into it, and places it on
  the map. A goal can follow several, and several can follow one.

## [0.37.10] — 2026-11-04

The console's roadmaps keep the level map, in Ekkly's own look.

### Changed

- **Roadmaps are drawn in Ekkly's colours, not as a candy land.** Same idea —
  a road winding up to the goal, numbered steps with stars, sidetracks off to
  the side, a flag where things stand — but flat: the road travelled and the
  steps done in the brand's colour, the rest grey, and the goal a trophy at
  the top. One roadmap per goal, chosen at the top.

### Added

- `scripts/seed-mock-roadmap.mjs` puts four mock roadmaps in the console
  (`--write`), and takes exactly those out again (`--remove --write`).

## [0.37.9] — 2026-11-04

Ekkly's own roadmap, drawn as a candy map in the platform console.

### Added

- **Roadmaps, in the platform console** (Platform → Roadmaps). Name an end
  goal and the road to it winds up the screen like a level map: each step a
  numbered sweet with up to three stars for how it went, the sidetracks taken
  as wrapped sweets on dotted trails off the road (back on the road if
  finished, a dead end if dropped), a flag over where things stand now, and
  the goal as a lollipop at the top. Everything is changed from the map
  itself, and every change is written to the console's Activity. Only the
  people who run Ekkly see it; churches see nothing new.

## [0.37.8] — 2026-10-31

YUNIT's round button on a phone just opens the chat.

### Changed

- **Tapping YUNIT's round button on a phone no longer makes him grin with
  three lines round him** every time. He simply opens the conversation.

## [0.37.7] — 2026-10-31

YUNIT on a phone is now a small round chat button.

### Changed

- **On a phone, YUNIT floats in a round button** at the bottom-right corner
  of the home instead of standing in a strip of his own with a "Talk to
  YUNIT" button. The apps get that room back; tap him to talk to him.

## [0.37.6] — 2026-10-29

YUNIT no longer covers the apps on a phone's home.

### Fixed

- **On a phone, the apps on the home no longer slide behind YUNIT** and his
  "Talk to YUNIT" button. The apps now scroll in their own place, ending
  above where he stands, so every app can be seen and tapped.

## [0.37.5] — 2026-10-27

Calmer: no more turning card between pages, and Simple view at a normal size.

### Changed

- **Pages no longer turn over like a card** when one opens another. Every
  page simply appears.
- **Simple view's text is a size smaller**: titles, figures and lists read at
  the app's normal sizes instead of a step or two up.

### Fixed

- The edge of Simple view's figure cards and lists no longer looks cut off
  until the card is focused.

## [0.37.4] — 2026-10-24

### Changed

- The Gallery opens on a computer the way the other apps now do: the latest
  albums, and for whoever puts photos up, the albums still waiting for them.
- "See the app as Treasurer sees it" reads right for every ministry, teams
  included (it said "as a Media").

## [0.37.3] — 2026-10-24

On a computer, ten more apps open the way People does: what needs you at the
top, and each section's own list in columns beneath.

### Changed

- **Events, Finances, Prayer, Minutes, Inventory, Songs, Teaching, Small
  groups, Attendance and Schedules** each open on a computer with their main
  card, tiles for what needs you, and three columns of their sections' own
  lists — the coming fortnight, the months' totals, the action items and
  decisions, what is out on loan — instead of a board of cards.

## [0.37.2] — 2026-10-24

A church's installed app carries its own name and logo, and everyone can keep
their own record up to date.

### Added

- **Your church's own app on the home screen.** Adding Ekkly to a phone now
  gives it the church's name, colour and logo rather than Ekkly's.
- **Keep your own record up to date.** Anyone can open their own record and
  fill in their photo, birthday and how to reach them. What they serve in
  stays with those who look after People.

### Fixed

- A person's record no longer asks for attendance, or a small group's
  meetings, from someone whose ministry does not include them.

## [0.37.1] — 2026-10-24

Roles are set one ministry at a time, and an administrator can see the app
exactly as a ministry does before trusting it to them.

### Added

- **See the app as a ministry** (Settings → Roles): an administrator is
  shown Ekkly as that ministry's people are, with a bar across the top to
  stop. Nothing is changed for anyone else.

### Changed

- **Roles** is set one ministry at a time: each part of the app is Nothing,
  See or Change, under a sentence saying what the ministry can do. It used to
  be a grid of tick-boxes that scrolled sideways.
- Settings uses the whole width, without the people list down the side.
- Account links say what each person's link gives them (their ministries,
  or Administrator), and the buttons beside them say what they do.

## [0.37.0] — 2026-10-24

What each ministry may see is now kept by the database itself, not only by
which screens the app shows. A church's books, prayer concerns, minutes and
everyone's phone numbers are read only by the people whose ministry gives
them leave.

### Changed

- **Each ministry sees only what it is given, all the way down.** The books,
  prayer concerns, minutes, follow-up notes, attendance, inventory, lessons
  and small group sessions are refused to anyone whose ministry does not
  include them, however they ask.
- **Phone numbers, emails and addresses** are seen only by those who may
  see People, and by the person themselves. Names, birthdays and photos are
  still seen by everyone in the church.
- **Only an administrator gives someone a ministry**, links an account to a
  record, or changes what a ministry may do, since each of those is access.
  Others editing a person see their ministries without changing them.
- The activity log is read by administrators only.

## [0.36.1] — 2026-10-24

Simple view now reaches every app, and the keyboard's focus ring is drawn
properly on every card and list. A task given to you is yours to see, even
where your ministry cannot see the whole list.

### Added

- **Simple view in every app.** Each app's home is a plain dashboard there:
  its figures, what needs you, what is good to know and its live list, with
  its main action (New event, New request, New item) beside its name.
- A test sign-in for whoever builds Ekkly, shown only on a development
  server, to see the app as each ministry sees it.

### Changed

- **My tasks opens for anyone given a task**, without leave to read the
  church's other tasks, and the home's task card shows them too.
- The focus ring follows a list's rounded corners instead of being cut off,
  sits outside a link that is only words, and shows on buttons in the
  church's colour.

### Fixed

- Simple view's figures and lists no longer run off the edge of a phone.
- An error on every app page from the home's app list.

## [0.36.0] — 2026-10-22

Tickets: anyone in the church can now report a bug, suggest an idea, ask a
question or say thank you, and read the answer. Alongside it, a Simple view
for people who would rather Ekkly looked like the systems they already know,
and a calmer home and app frame.

### Added

- **Tickets**, an app every church has: send a bug, an idea, praise, a
  complaint or a question, and read the answer as a conversation. Questions,
  complaints and praise go to the church's administrators (who are notified);
  bugs and ideas come to the Ekkly team. **Alt+T** on any page sends one
  without leaving it, already knowing which page it was.
- **Simple view** (Preferences): a sidebar of every app, a dashboard for the
  home and for People, and plain tables with View, Edit and Delete. Nothing
  decorative. Turning it on or off on the home closes and opens like a
  church window.
- **More for the home**, each off until turned on under "Show on my home":
  Next Sunday, Praying for, Latest photos, Small groups, Birthdays and Quick
  links.
- **Where you are, in the top bar**: People › Ministries › Worship, on every
  screen of an app, each step a link back up.
- **Ctrl+G** searches the screen you are on; Ctrl+F still searches everything.
- **People on a computer** has a home of its own: the roll and what needs you
  along the top, the sections as columns. A person's record lays its sections
  out as tables. Overview's figures open the people behind them.
- **Tasks**: one line can say more than the title ("Print bulletins Friday
  @Ana #Worship"), and Ekkly shows what it understood before adding it.
  Someone given a task after it was made is notified; nobody else is.
- **"My profile"** opens your own record even if you cannot see the roll.
- **During the Sunday service** YUNIT wears a tie and makes no sound at all.

### Changed

- **People is at /people** now. Old /members links still work.
- **The To-do page became Tickets**; /todo leads there.
- **One animation between pages**: a card turning over as it opens. The
  other slides and the blocks rising into place are gone, so every screen
  arrives the same way. Preferences > Transitions turns it off.
- **An app's header stays put** and only what is under it scrolls; the way
  back up is the top bar's mark.
- **The home fits one screen without squeezing.** Each list shows the rows
  that fit whole and says how many more. A new home shows only what you act
  on, and panels move only after choosing **Rearrange home** in the account
  menu, where each one can be taken off with its ×.
- **Dropdowns and dates are Ekkly's own** everywhere, the same on every
  phone, with Today, Tomorrow and Next week above the calendar.
- **With live sky on**, every page is lit as the sky over the church is.
- **YUNIT's lamb** on the lost page has a crown of coloured wool.

### Fixed

- A person added without their sex or civil status is no longer shown as
  male and single; they are flagged as missing it instead. The same goes for
  people added through Claude.
- A newborn's age of 0 is kept rather than dropped.

## [0.35.50] — 2026-10-17

### Fixed

- **The way back now shows on a person's record, a song and a meeting's
  minutes too** ("People › Everyone"), which have headers of their own and
  were left without it.

## [0.35.49] — 2026-10-17

### Added

- **The way back, over the title.** On a computer, a page two steps or more
  into an app — a ministry, a Sunday, a sermon, a session, a lesson — shows
  the way you came over its name ("People › Ministries"), each part a link.

## [0.35.48] — 2026-10-17

### Changed

- **YUNIT swirls when he vanishes and when he reappears**, a soft spinning
  sound falling as he goes and rising as he comes back (with his sounds on).
- **He appears straight behind the card** he hides behind, already peeking,
  instead of appearing beside it and sliding behind.

## [0.35.47] — 2026-10-17

### Changed

- **A Sunday in Schedules shows every team side by side on a computer:**
  worship, the songs, preaching, ushers and welcome each a column, the whole
  Sunday on one screen.

## [0.35.46] — 2026-10-17

The last seven apps laid out for a computer, so no app in Ekkly looks like a
phone on a big screen any more: Prayer, Presentation, Schedules, Small groups,
Songs, Teaching and Videos.

### Changed

- **Lists are cards across the screen:** prayer concerns, services, every
  Schedules team's Sundays, sessions, songs, sermons, Sunday school's classes,
  lessons and what is taught each Sunday.
- **Small groups' covers stand four across,** and **a group's page** has the
  group and its members on the left and its sessions on the right.
- **A sermon** has the message down the left and the rest of that Sunday
  beside it.
- **Videos** keeps the video on the left, in view, with what is in it — or
  every choice about how it looks and sounds — beside it.
- On a phone, nothing changes.

## [0.35.45] — 2026-10-17

Seven more apps laid out for a computer: Tasks, Attendance, Events, Finances,
Gallery, Inventory and Minutes.

### Changed

- **Tasks is a table on a computer:** tick the box at a row's start, with who
  has it, the ministry, when it is due and how pressing it is in columns,
  late ones in red, and the task opening beside the list.
- **The book is a ledger:** money in, money out and the balance after each
  entry in columns of their own. The statement keeps a page's width.
- **Lists are cards across the screen** in these apps: gatherings by month,
  what is still to count, what is coming up, every week's services, the
  meetings, action items and decisions, every item, what is borrowed or
  broken, and the albums still needing photos.
- **An album's photos fill the width,** and **an item's page** has its
  picture on the left and its record on the right.
- On a phone, nothing changes.

## [0.35.44] — 2026-10-17

### Changed

- **YUNIT peeks with his head alone.** The hand he held a card's edge with is
  gone: only the side of his head and one eye show round the card.

## [0.35.43] — 2026-10-17

People on a computer is laid out for a computer, not stretched from a phone.

### Changed

- **Everyone is a table.** A person a row, with their status, age, birthday,
  ministries and tags in columns, grouped as the phone groups them. Search,
  sort, select and a switch between the table and cards of faces sit along the
  top. Columns step aside on a narrower screen.
- **A person's record spreads across the screen:** what is missing along the
  top, then their card, their details and their place in the church side by
  side, with their attendance under them.
- **The other lists are cards across the width:** birthdays, missing info, a
  ministry's people and those in none. Overview's three breakdowns stand side
  by side, and the ministries are four or more across.
- On a phone, nothing changes.

## [0.35.42] — 2026-10-17

YUNIT's hide-and-seek is a proper peek now, and he gets there by vanishing
rather than rolling across your home.

### Changed

- **He travels as a ball that vanishes.** He curls up, shrinks away to
  nothing where he stands, and appears beside the card he hides behind,
  growing back as a ball before he uncurls. Coming home he does the same.
- **A real peek.** Behind a card only the side of his head and one eye show,
  and his fingers curl round the card's edge as if he is holding it.

### Removed

- **He no longer hides behind his own speech bubble** or ducks out of sight.

## [0.35.41] — 2026-10-17

On a computer, every part of an app keeps the rest of the app beside it.

### Changed

- **Sections down the left.** Inside any app on a computer, the app's other
  sections stand down the left of the screen as the same cards its home shows,
  the one you are in ringed in its colour. Going from Birthdays to Ministries,
  or from the Calendar to Worship, is one click instead of back and in again.
- **The way home to the app** is at the top of them, in the church's colour.
- On a phone, nothing changes.

## [0.35.40] — 2026-10-17

On a computer, every app opens the way your home does: everything on one
screen, laid out in panels, with nothing hidden behind a swipe.

### Changed

- **Every app's home on a computer is a board.** Its main card, in the
  church's colour, stands at the top left with the app's sections under it.
  Beside them, what needs you and what is good to know, each as the same card
  you see on a phone, two or three across. The page never scrolls; a panel
  with more in it scrolls inside itself.
- **A list from inside each app stands on the right**, so the thing you would
  open first is already there: the coming birthdays in People, the next
  Sunday's line-up in Schedules, the next two weeks in Events, your open
  tasks, the last counts in Attendance, the latest entries in the book, the
  newest albums, what is out on loan, the latest meetings, the prayer list,
  the coming services, this week's small groups, the coming Sundays' songs
  and messages, and what this month's video announces.
- On a phone, nothing changes.

## [0.35.39] — 2026-10-17

YUNIT moves onto your home with a voice of his own, the church becomes the
ground your home stands on, and a lost page is a little parable.

### Added

- **YUNIT lives on your home.** He stands in a panel of his own, bigger, with
  a button to talk to him, and tells you what needs you, one thing at a time.
  Put him in any column or on the church's hill, and his words sit above him
  with his buttons beside him.
- **His own voice and faces.** He says "ooh", "whoa", "ta-da" and more, softly
  and quietly, snores when he dozes and baas as a sheep. He looks amazed,
  pleased, or cross: tap him too many times and he goes red and grumbles, and
  won't answer until he has calmed down.
- **He plays when left alone.** Now and then he jumps, waves or looks about,
  hides behind his bubble and pops out "Ta-da!", or curls into a ball, rolls
  behind one of your cards and peeks out with a "psst" until you click him.
- **He follows the sky.** With the live sky on, he carries a lantern at night,
  wears a yellow raincoat and holds an umbrella into the rain, and after the
  rain a rainbow shows across the sky: God's promise.
- **The day's card turns over** to show your quick actions. Click it or its
  flip button. On a phone, the "+" opens them as a sheet.
- **Quiet doodles in quiet panels.** Attention, Community and This week keep
  their height, and when there is little or nothing in them they show a small
  drawing (a cup of tea, a bench, a hammock) instead of empty space.
- **Ctrl+F (⌘F on a Mac) opens search.**
- **YUNIT the Sheep** is now every page that can't be found: he has looked
  everywhere, walks about, baas, and a "?" tells the parable of the lost
  sheep.
- **The Sunday front door** at `/v2` ends with the good news itself, the
  people in it are drawn with real hands, and parts of it are read aloud.
- **All apps** is laid out like an app store.

### Changed

- **The church is the ground of your home.** On a computer it runs the full
  width along the foot of the page, and you choose which column it sits
  under, so it is never cut off. A panel over it stays out of its way.
- **A column holds three cards at most**, not counting the church or YUNIT.
  Dropping a fourth says "This column is full" across the column, and a
  column already too full is tidied for you.
- **Moving a card shows where it will go.** While you drag, the other cards
  slide aside around a dashed outline of it, and it glides into place.
- **There are no clouds** anywhere in Ekkly's skies.

## [0.35.38] — 2026-10-15

A second front door to try beside the first, at `/v2`.

### Added

- **A Sunday, told as you scroll.** The new front door opens on the church on
  its hill in the morning. Scrolling opens its doors and walks you in, then
  goes through the service: the ushers counting as the pews fill, the band
  with the words on the screen, the sermon, prayer with the lights down, the
  offering baskets going along the rows, the notices, and the meeting after.
  Each part says what the people there still do and what Ekkly keeps for them,
  with the apps that do it. At the end you step back out, night falls, the
  doors shut and the window lights up, and that is where you can ask for your
  church. A bulletin beside it (under it, on a phone) keeps the order of
  service and the church's clock, and any part of it takes you there. Anyone
  who has asked their device for less motion sees each part still, without
  the camera moving between them.

## [0.35.37] — 2026-10-15

### Fixed

- **The hills by the church no longer end in straight edges.** The hills
  behind it now run on behind its side wing, and the mound it stands on
  rises out of the ground, on your phone and on a computer.

## [0.35.36] — 2026-10-15

### Added

- **The day's verse is a card of its own** on your home on a computer, under
  Community to begin with, and you can drag it anywhere like the other
  panels. It opens the chapter in the Bible. On a phone it stays on the
  church's picture.

### Changed

- **Apps fade away as they scroll down behind the church**, so only the sky
  shows behind the hill, instead of tiles showing through it with hard edges.

## [0.35.35] — 2026-10-15

### Added

- **Your apps scroll behind the church.** When your apps scroll — with every
  app on your phone's home, or on a computer — they slide down behind the
  hill and the church instead of stopping above them, and the hill rises a
  little as you go, as if you were walking toward it. Nothing is hidden until
  you scroll.

## [0.35.34] — 2026-10-15

### Added

- **Show every app on your home**, on a phone or a computer: **App cards >
  Show every app** puts all your apps on the home instead of five and **More
  apps**. They scroll in their own space, so the home still fits the screen.

### Fixed

- **A crowded column on your home no longer squeezes a panel to nothing.**
  With most panels in one column, Community showed only its title and the
  app tiles were flattened; now every panel keeps a few rows and scrolls
  inside itself.
- **A column you empty goes away**, even the left one: the church and the
  day's verse now stand at the foot of whichever column is leftmost.
- **Home layout** (to put the panels back) is now in the account menu on a
  computer, beside App cards, where it can be found.

## [0.35.33] — 2026-10-15

### Changed

- **A panel you drag on your home stays solid** instead of turning
  see-through: it lifts a little on a shadow and follows your pointer, and
  the place it left shows as an empty outline. Escape puts it back.

## [0.35.32] — 2026-10-15

### Added

- **Arrange your home on a computer.** Drag any panel — your greeting, your
  apps, Needs attention, Community or This week — to another place in its
  column or into another column. A line shows where it will land, and your
  arrangement follows you to any device. **Preferences > Home layout** puts
  everything back. The phone's home is unchanged.

## [0.35.31] — 2026-10-15

The home on a computer is calmer, and its quick actions are yours to choose.
The phone's home is unchanged.

### Added

- **Choose your own quick actions.** The **+** beside the greeting opens
  them; **Edit** lets you pick up to six from everything you are allowed to
  do — now including **New prayer concern**, **New Sunday school class** and
  **Add to inventory** — and **Back to the defaults** undoes it. Your choice
  follows you to any device.
- **New prayer concern** opens Prayer with the form already open.

### Changed

- **The greeting card shows just the day and the greeting**; the quick
  actions moved behind its **+**.
- **Each item in Needs attention is one tap**: the whole row opens it, with
  no button. The details under the headline are one quiet line.
- **Lists scroll inside their own card** when they hold more than fits; the
  page itself never scrolls. The "N more" links and the side panel are gone.

## [0.35.30] — 2026-10-14

The home on a computer is three columns: your day and apps, the work, and
the week. The phone's home is unchanged.

### Changed

- **The greeting card is at the top of the left column**, above your apps,
  with the date, the weather, and the quick actions (**Add person**,
  **Attendance**, **New event**, **New task**). The day's verse sits over the
  church at the foot of the column, as on a phone.
- **Three columns, a quarter, a half and a quarter:** your day and apps on
  the left, Needs attention with Community under it in the middle, and This
  week on the right. With the greeting out of the way, each list has the
  full height of the screen, so more of it shows.
- On a smaller screen the quick actions show as icons (point at one for its
  name), and app names that would be cut short go onto two lines instead.

## [0.35.29] — 2026-10-14

### Changed

- **A calmer sky behind the home on a computer:** the large window drawn in
  the sky is gone, so it no longer shows through behind your apps and lists.
  The phone's home is unchanged.

## [0.35.28] — 2026-10-14

The home on a computer fits on one screen again, with your apps down the
side. The phone's home is unchanged.

### Changed

- **Your apps are down the left side** of the home on a computer, drawn in
  the card style your church chose, just as on a phone, with the church on its
  hill under them.
- **The home no longer scrolls.** Needs attention, This week and Community
  each show what fits on the screen. **N more need attention** and
  Community's **N more** open the whole list in a panel from the side; the
  week's **N more this week** opens Events.
- On a smaller screen, Community sits under This week, and the quick actions
  in the banner show as icons (their names appear when you point at them).

## [0.35.27] — 2026-10-14

The home on a computer is laid out by what matters most. The phone's home is
unchanged.

### Changed

- **Needs attention** is the widest part of the home: one list of what is
  waiting on you, the most pressing first. Each item says how pressing it is
  (red when it is late, amber when it is waiting), what it is about, and has
  one button for what to do — **Review**, **Record**, **Open tasks**,
  **Choose songs**.
- **One item per issue.** Three gatherings with no attendance are one item
  with the three gatherings under it, each opening the recorder for that one;
  the same for accounts waiting to be linked and tasks that are overdue. A
  long list shows the first few and **+N more**.
- **Community** sits under it, quieter: birthdays, who is serving, who came
  for the first time, and tasks due today.
- **This week** is shorter: a small label for each day, the time and the
  title of each event lined up, the first six events and **View all** for the
  rest, and **Open calendar** at the top.
- **The home scrolls like a normal page** when there is more than fits, with
  the sky staying behind it. Nothing scrolls inside a box of its own any
  more, and nothing is cut off.
- Overdue tasks and tasks due today are separate again: overdue ones need
  attention, the ones due today are in Community.

## [0.35.26] — 2026-10-14

The home on a computer gets quick actions and a clearer week. The phone's
home is unchanged.

### Added

- **Quick actions** in the banner at the top of the home on a computer:
  **Add a person**, **Record attendance**, **New event** and **New task**, each
  opening straight onto its form. You only see the ones you are allowed to do.

### Changed

- **This week reads like a calendar:** each day's date sits down the left,
  today's in your church's colour, with what is on beside it.
- **Overdue tasks and tasks due today share one card** on a computer, so the
  ones due today are no longer hidden behind the late ones.
- The day's verse sits under your greeting, so the greeting always shows in
  full.

## [0.35.25] — 2026-10-14

### Fixed

- **When an opened card on your home closes,** the cards under it move back
  up once. They used to slide up, then slide up a second time.

## [0.35.24] — 2026-10-14

### Changed

- **A card on your home opens in one smooth movement** after you rest the
  pointer on it for just over a second: the small card fades as the full one
  grows in beneath it, rather than the words jumping from one size to the
  other.

## [0.35.23] — 2026-10-14

### Changed

- **A card on your home opens after you rest the pointer on it for two
  seconds,** rather than straight away, so passing over the cards no longer
  opens them.

## [0.35.22] — 2026-10-13

### Changed

- **A card on your home opens in its place** when you rest the pointer on it:
  the cards under it move down to make room while it grows into the full card,
  and move back up when you move on. It used to open over them.

## [0.35.21] — 2026-10-13

### Fixed

- **A long list on your home scrolls again** on a computer. With more cards
  than fit, the rest could not be reached. A card you have opened by resting
  on it now closes as soon as you scroll.

## [0.35.20] — 2026-10-13

### Changed

- **Resting the pointer on a card on your home now opens the card itself:**
  it grows smoothly, where it stands, into the full card your phone shows —
  the whole headline, the faces, the list of tasks — and closes again when
  you move on. It used to show a copy floating over it.

## [0.35.19] — 2026-10-13

The home on a computer, redrawn around your church: its colour first, then
three columns of cards that look like your phone's.

### Changed

- **Your home opens with a banner in your church's colour:** its logo, the
  day and the weather, your greeting, and the day's verse.
- **Today is three columns again,** with nothing to scroll: **Needs you**,
  **Good to know**, and **This week**. Each item is a card like your phone's,
  in small: amber when it is waiting on you, your church's colour for a
  birthday, white for the rest, with its label, its headline and a picture of
  what it is about: the people's faces, an event's photo, or its own drawing.
- **Rest the pointer on a card** to see it full size, as your phone shows it.
- **New pictures** for tasks that are late or due today, gatherings still to
  count, accounts to link, and songs not yet chosen.

### Removed

- The grid of full-size cards on a computer, which could scroll.

## [0.35.18] — 2026-10-13

The home on a computer uses the same cards as the phone.

### Changed

- **Today on a computer shows the same cards as your phone,** side by side:
  the faces, the birthday card, the dates and pictures, and your day's card in
  the church's colour leading them, with the day's verse on it. They had been
  shortened to plain lines there, which looked like a lesser version of the
  phone.
- **Your apps keep the card style your church chose,** kept to one line so
  they sit in a single row.
- **More room on wide screens:** the home uses more of the width, with less
  empty sky either side.

### Removed

- The separate "This week" column on a computer. Coming events are cards
  again, as on the phone.

## [0.35.17] — 2026-10-13

A tidier home on a computer: less to look at, the same things to do.

### Changed

- **Your apps are a quiet row** of their pictures and names across the sky,
  instead of six white boxes, and every name shows in full.
- **One search, in the top bar.** The second search box on the home is gone;
  the magnifying glass and Ctrl K still search everything.
- **Each line in Today is one picture and its words.** The small picture of
  the app it opens is gone from the right, so more of each line can be read.
- **The week ahead is a narrower column,** giving Today more room.
- **Your greeting is crisper,** without the glow behind it.

## [0.35.16] — 2026-10-13

### Changed

- **The home shows the weather in a word, without the temperature,** on the
  phone and the computer: the sky's picture and "Rain", "Sunny" or "Cloudy".
  On a narrow phone the word now shows too.

## [0.35.15] — 2026-10-13

New clouds in the sky behind the home.

### Changed

- **The clouds are redrawn** as soft stacks of rounded shapes, white with a
  cooler shade underneath, on the phone and the computer alike. The old ones
  were lumpy and cut off flat along the bottom. They still follow the time of
  day and the weather.

## [0.35.14] — 2026-10-13

The picture behind the home looks right on a computer.

### Fixed

- **The church on its hill is always whole** on a wide screen. On some
  computers the top of the church and its cross were cut off.
- **Clouds are a sensible size on a computer.** On a cloudy or rainy day one
  stretched halfway across the screen behind the church; they are now the size
  they are on a phone.

## [0.35.13] — 2026-10-13

The home on a computer fits one screen again.

### Changed

- **Nothing on the home scrolls on a computer.** Your apps sit in one slim
  row, and Today is three columns side by side: **Needs you**, **Good to
  know**, and **This week** with the day's verse. Each is only as tall as what
  is in it.
- **The church on its hill is back** below them, across the whole width of the
  screen, in whatever room is left.
- **Lines in Today keep their words:** they no longer give room to faces (the
  line names who it is about), and the button to put one away appears over its
  app's picture when you point at it.

## [0.35.12] — 2026-10-13

The home on a computer, made calm: one list of what matters, read top to
bottom.

### Changed

- **Your greeting is written across the sky** at the top of the home on a
  computer, with the day, the weather over the church and the church's name,
  and search beside it.
- **Your apps come next,** in one row, since the home is how you get between
  them.
- **Today is one list,** in two parts: **Needs you** first (accounts to link,
  overdue tasks, gatherings to count), then **Good to know** (birthdays, your
  turn serving, new faces), each with how many. Every item is there, as a
  quiet line rather than a box of its own, so the few that need you stand out.
- **The week ahead sits beside Today** as a short agenda of only the days
  with something on, with the day's verse under it. What is on is said there
  and not again in Today.
- The church on its hill is a strip at the foot of the page.

## [0.35.11] — 2026-10-13

On a computer, the home fills the screen with the week ahead.

### Added

- **This week, under your apps on a computer:** the coming seven days side
  by side, today first, each with what is on and when, and the day you are
  serving marked. Click a day or anything on it to open it in Events, or Open
  calendar for the month.

### Changed

- **With only a few things waiting today,** they fill the space beside the
  day card instead of leaving a gap under them.
- **The church on its hill and the day's verse** are a strip at the foot of
  the home on a computer, where the week now sits above them.

## [0.35.10] — 2026-10-13

On a computer, everything for today is on show at once.

### Changed

- **Today on a computer is the day card with a list beside it.** Every other
  card is a line in that list, most important first: what it is, the detail
  that matters, the faces it is about, and the app it opens. However many
  there are, they are all there, in two columns once there are five or more.
  No more arrows or counting through pages.
- **Birthdays share one line on a computer:** "3 birthdays today: Maria, Ben
  and Joy", opening the day's birthdays in People.
- **When nothing is waiting on you,** the list says so.

## [0.35.9] — 2026-10-13

The Today row on a computer says plainly what is in it.

### Changed

- **The day card leads the Today row** and stays put. The other cards sit
  beside it two at a time, and when there are more, the row says which you
  are seeing ("1–2 of 4") with arrows to the rest. The row no longer loops
  round or shifts cards along one place at a time, so what you were reading
  never moves under you.

## [0.35.8] — 2026-10-13

The Today cards on a computer stay one tidy row.

### Changed

- **More than three Today cards now turn through the row** instead of opening
  a second row under it. The day card keeps its place at the end, and the
  others take turns beside it: use the arrows or dots under the row, the arrow
  keys, a drag, or a sideways swipe on a trackpad. "Show more" is gone.

## [0.35.7] — 2026-10-13

The home makes use of a computer's screen: everything that matters today side
by side, and search right where you start.

### Changed

- **On a computer, the Today cards sit side by side** instead of in a deck you
  swipe, so you see what needs you at a glance. Three fit in a row; when there
  are more, "Show more" opens the rest, and each can still be put away.
- **A search field leads the home on a computer.** Click it, or press Ctrl K
  (⌘K on a Mac), to find people, songs, events, tasks and more.
- **Your apps run in one row** under the cards on a computer, and the church
  on its hill and the day's verse have room of their own at the foot. On a
  short screen the home scrolls rather than hide the verse.
- On a phone, the home is unchanged.

## [0.35.6] — 2026-10-12

Finding someone in People is one tap, the crowd in Tap to count is simpler,
and the screens inside an app are quieter to read.

### Added

- **YUNIT answers when you tap him,** with a sound and a small buzz for each
  thing he does: a wave, a jump, a wink and the rest, and a startled one when
  you wake him. His speaker switch turns these off too.
- **Icons beside each way to sort,** in People and in the attendance
  checker, so the choices read at a glance.
- **Select people** in Everyone's "…" menu, so picking several people to tag
  or put in a ministry no longer needs a long press to find.

### Changed

- **Search in Everyone sits at the foot of the screen,** a dark capsule with
  the sort and the list or grid beside it. One tap and you are typing, and
  while you scroll down it narrows into a round search button, widening
  again on the way up. The plus button with its menu is gone: + Person is at
  the top, and Add several and Export are under the "…".
- **Choosing several people** uses the same capsule at the foot of the screen,
  and the menu you get by holding someone looks like the "…" menu.
- **Under Everyone's title** it says how the list is sorted.
- **Switching between list and grid,** the faces on screen glide to their new
  places.
- **The crowd in Tap to count** is the simplest kind of person now: a round
  head on a rounded body, in bright colours, big while there are few and
  smaller only when the room fills. They stand on one floor, the ones in
  front covering those behind, and stay still once they have landed.
- **The screens inside an app have a plain background.** The church's
  windows and pews stay on each app's home, where they no longer sit behind
  lists you are trying to read.
- **The All apps page** has the back arrow beside the search, with no title
  above it, so the apps start higher.
- **Opening a section of an app** slides in rather than turning over like a
  card; the card turn is kept for opening an app from your home.
- **Deleting someone** asks in plainer words.

### Removed

- The round plus button on Everyone (see Changed).

## [0.35.5] — 2026-10-12

The crowd in Tap to count is people again, all sorts of them.

### Changed

- **People, in silhouette,** in shades of your church's colour: tall and
  short, broad and slight, men and women, toddlers and children, a teen with
  a backpack, grandparents with a cane or a handbag, someone in a wheelchair,
  and people in the middle of something: waving, hands raised, carrying a
  baby, on the phone, reading, under an umbrella, a worker in a hard hat, a
  guitarist. They still land with a little bounce and shift about while you
  count, and stay still for anyone who has turned motion down.

## [0.35.4] — 2026-10-12

A livelier crowd, a meeting's head count kept, and a way to quiet YUNIT.

### Changed

- **The crowd in Tap to count is made of characters now:** jelly beans,
  round one-eyed fellows, tall ones with antennae, square ones in glasses and
  little blobs in beanies, every one different. Each lands with a squash and
  then bobs, wiggles, hops or sways while you count. They stay still for
  anyone who has turned motion down on their phone.

### Fixed

- **A meeting's head count is kept.** Counting heads at a meeting now saves
  the count with the meeting's names, as it already did for a service.

### Added

- **YUNIT's sounds can be turned off** with the speaker beside New chat. The
  phone remembers, and the small buzz stays.

## [0.35.3] — 2026-10-11

The room fills up as you count it, and YUNIT can be heard and felt.

### Changed

- **Counting heads fills the room.** Each tap in Tap to count drops a person
  from where your finger landed into a crowd that piles up behind the number:
  men, women, boys, girls, toddlers and grandparents, every one different. The
  crowd shrinks to fit as it grows, "One fewer" lifts the last one away, and
  "Start again" lets everyone drop out of the room.

### Added

- **YUNIT makes a sound and a small buzz** when you send him a message, when
  his answer arrives, when a change is done or turned down, when something
  fails, and when you start over.

## [0.35.2] — 2026-10-11

A clicker for the usher at the back, and a check that the room and the roll
agree.

### Added

- **Tap to count,** on the attendance screen's button: a clicker for counting
  heads in the room. Every tap counts one more, with a person popping up where
  your finger landed, a short sound and a buzz. "One fewer" takes back a
  mistake and "Start again" sets it to 0 after asking. The sound can be turned
  off, and the phone remembers.
- **The head count is checked against the names.** Under the count it says
  whether the two agree, or how many more or fewer are in the room than are
  marked, so visitors nobody has added, or a name ticked by mistake, stand
  out. The count is saved with the attendance, beside the names, and shows on
  the line under the gathering's title.

## [0.35.1] — 2026-10-11

A fix for a strip that could sit across the foot of the screen.

### Fixed

- **No more empty band along the bottom of the screen** when Ekkly opens on
  a phone. It came from the phone measuring the screen a little short as the
  app opened, and only went away after the bottom bar had been turned on and
  off again in Preferences. Every screen now reaches the foot from the start.

## [0.35.0] — 2026-10-11

Inventory joins the apps, every app now shows what it does when held, and a
rainbow follows the rain.

### Added

- **Inventory,** a new app for what the church owns. Photograph a thing and
  its background is taken out on the phone itself — no photo leaves for
  anywhere but the church's own storage — with the photo as taken beside it
  to keep instead. Lend it with a date it is due back, see what is out and
  what is late, mark what needs repair, and find anything by where it is
  kept. Members can see what they have borrowed.
- **Every app shows what it does when held:** Small groups, Attendance,
  Events, Songs, Schedules, Finances, Tasks, YUNIT, Presentation, Videos and
  Inventory join People, Teaching, the Bible, Minutes, Prayer, the Gallery
  and Links. Each story is a minute of the app at work, with made-up people
  and drawn photos.
- **A rainbow after the rain.** When the rain over the church has just
  stopped and the sun is up, a soft rainbow rises behind the church on the
  home, and the weather on the Good morning card says "After the rain".

### Changed

- **YUNIT is told plainly what he is for:** the church's records and
  busywork, never anyone's ministry. Brought a burden rather than a task, he
  answers kindly and points to the person's pastor or small group leader.

## [0.34.1] — 2026-10-11

Five more apps show what they do when held.

### Added

- **Holding the Bible, Minutes, Prayer concerns, the Gallery or Links**
  plays its short story, as People and Teaching do: choosing a translation
  and finding a verse by its words; notes typed in the meeting and written up
  by YUNIT; a request written down, prayed for and answered; a Sunday's
  photos put up in one go; a link saved and shared in a tap.

## [0.34.0] — 2026-10-11

Every app now opens the same way — on what needs doing this week, then its
rooms — Teaching joins them, and holding an app shows you what it does.

### Added

- **Teaching,** a new app: write the message ahead (the notes the preacher
  sees on Sunday, on the same sermon Schedules plans), plan each Sunday school
  class's lesson for its teacher, and keep good lesson plans to teach again.
  It asks the preacher with nothing written yet, and the teacher with no
  lesson, before Sunday comes.
- **Minutes is an app.** It opens on this week's meeting before it starts,
  the meetings still in rough notes, and the action items that never became
  anyone's task. **Decisions** gathers everything the meetings settled,
  searchable — "when did we agree to that?" is one search.
- **Small groups is an app.** A leader's group meeting today, or a session
  this week never logged, comes first; then every group, every session
  church-wide, the members in no group, and the blank forms to print.
- **Prayer concerns is an app:** what is pressing, what is new this week,
  what was answered (worth giving thanks for together), and the concerns with
  no news lately.
- **Songs is an app** (the Song list's new name): this Sunday's songs and any
  missing words or keys, songs added but never sung, the most sung, and the
  songs still without lyrics.
- **The Gallery is an app:** this week's gatherings with no photos yet, new
  photos since you last looked, and an album from a year ago this week.
- **Hold an app to see what it does.** Holding an app's tile plays a short
  story of it — People and Teaching first, the rest following. Slide up to
  keep it open, then Close or Open. It works on the home, on every app on the
  All apps page (apps not on your plan yet included), and on the bottom bar.
- **YUNIT can look up and change anything the church keeps,** its own
  details included (ask him to set the address), for anyone signed in, until
  a panel for choosing what he may do arrives. Every change is still a card
  you confirm, under your name. Billing, who may do what, and the logs stay
  closed to him.
- **Tapping the verse on the home** opens it in the Bible, highlighted.

### Changed

- **Presentation and Videos** open on what needs doing too: slides that
  would come up blank this Sunday, a reading or notices still to add; the
  video for the month's first gathering, and plans that changed since it was
  made.
- **Inside every app, you are inside a church:** Ekkly's windows on the back
  wall and the pews below, barely there behind the screens. A section's
  picture now keeps its colours in the header.
- **Ekkly's own window** — its arch, its four panes, its light falling
  through — now stands behind the Good evening card, the home's sky and the
  hold preview.
- **Rain on the home falls,** fine and scattered at three depths, and the
  weather's grey veil is lighter, so the picture stays behind your apps.
- **The verse stays readable** whatever the sky behind it, in light mode or
  dark.
- **All apps** is a page of its own, with a spotlight on one app, the five
  on your home to drag into order, and every app to search.

### Fixed

- **The live sky found Manila** for an address like "Calapan City"; it now
  finds the city, and changing the church's address changes the weather at
  once.

## [0.33.4] — 2026-10-10

Meet YUNIT, the assistant, on a page of his own; Tasks becomes an app; and
opening an app now turns its card over into the page.

### Added

- **YUNIT,** the assistant (the new name for EKRIS), has his own page. Ask him
  anything about the church's records: he looks them up and answers with a
  short reply and cards for what he found, and reacts as you talk — listening
  while you type, thinking, pleased, puzzled or sorry. He can suggest
  changes, removing a record included, but nothing happens until you read
  his card and press Confirm.
- **Tasks is an app of its own.** It opens on what needs doing — what is
  late (yours first), what is due today, yours this week, and what nobody
  has been given — with Mine, Everyone's, By ministry and Done one tap away.
  A task added under Mine is yours; one added under a ministry is filed
  there.
- **Opening an app or a section, its card turns over as it grows into the
  page,** its picture and name flying into the header, and the page's
  contents rising in after it. Coming back, the page turns back into its
  card.
- **Preferences › Transitions:** Full, Simple (plain slides) or Off, for
  anyone who would rather less moved.
- **The weather where the church is** on the Good morning card, when Live
  sky is on.
- **Ministries and Small groups** are two tabs in People, rather than one
  long page.

### Changed

- **The Good morning card** leads with the greeting, large, with the date
  above it and the church's logo and name at its foot.
- **The sections inside an app are drawn in your card style,** the same way
  the apps on your home are.
- **A flatter look:** cards and sheets are set off by a fine edge rather than
  a shadow.
- **The apps drawer fills the screen.**
- **With compact cards, the verse sits on the picture** beside the church,
  whole where it fits, with its translation in small under the reference.
- **Holding an app** shows Ekkly's panes of light behind it, and the arched
  outline that read as a door is gone from every card.

## [0.33.3] — 2026-10-10

Search everything by what you mean, a sky over the home that follows the
weather and the time of day, the bottom bar as it used to be, and small
groups beside ministries in People.

### Added

- **Search everything,** from the magnifying glass in the top bar (or Ctrl+K
  on a computer): people, songs, events, tasks, minutes, small groups and the
  apps themselves, in one list, best first. Turn on **search by meaning** and
  it finds what you mean, not only the words — "songs about grace" finds
  Amazing Grace. It downloads 23 MB once, asks first, then works offline, and
  nothing you search leaves your phone. Names still come first by their
  letters. Meaning works in English; Tagalog is found by its words.
- **Live sky.** The picture behind the home follows the time of day over your
  church — dawn, day, dusk and night, from that day's sunrise and sunset —
  and its weather: cloud, rain, a storm or fog. On by default; Preferences ›
  Live sky turns it off, and the picture goes back to following light and
  dark mode.
- **Small groups in People.** Under Ministries, how many members are in a
  small group, each group with its people, and who is in none. A card on
  the People home says how many members are in no group yet, for whoever
  can place them.

### Changed

- **The bottom bar is the one it used to be:** a floating island with four of
  your apps either side of Ekkly's round mark, which opens every app. Still
  off unless you turn it on.
- **Holding an app on the home shows what is inside it** — its sections,
  each with its own picture — on the app's own colour, instead of a pitch
  for it.

## [0.33.2] — 2026-10-10

The home becomes a picture: a church on its hill under the sky, its window
Ekkly's own and lit at night, with the day's verse beside it. How the apps on
it are drawn is now the church's choice, and anyone's own; the cards at the top
fan out like a hand; and the bottom bar is back for whoever wants it.

### Added

- **Six ways to draw the apps on the home** — accent lines, illustrated,
  compact, orbit, list and masonry. An administrator picks the church's in
  Settings › Home; anyone can pick their own under Preferences › App cards,
  and "Church's choice" puts them back on the church's. Each app wears its
  own colour, and the styles with room give it a short line ("Our church
  family", "Tithes and funds").
- **A picture behind the home,** drawn by hand so every colour in it can be
  changed: a sky with Ekkly's panes of light and clouds, and a church on its
  hill in the room under the apps, always whole. Its window is Ekkly's mark;
  in dark mode it glows, and its light falls down the front.
- **The day's verse on a card beside the church.** A tap still opens the
  chapter in the Bible.
- **A bottom bar, if you want one.** Preferences › Bottom bar puts Home, the
  first three apps on your home and More along the foot of every screen on a
  phone. Off unless you turn it on.
- **Settings in the account drawer.** Settings is no longer an app on the
  home; administrators open it from the avatar, beside Preferences.
- **A tapped app or section flies into the screen it opens** — its picture
  and name travel up into the header, and back down on the way out.

### Changed

- **The cards at the top fan out like a hand of cards,** rounder, with a
  soft shadow and their label in a pill. The next card swings up as you drag.
- **The home and each app's home no longer scroll.** They were laid out to
  fit one screen and a little room at the foot tipped them over.
- **Sections inside an app are named and nothing else,** with a count on the
  corner only when something in them is waiting on you. What used to be
  repeated on the tiles is in the cards above or the section itself; each
  tile now carries its drawing large in the corner on a wash of the church's
  colour.
- **The account drawer is simpler and wider.** Appearance and sounds wait
  behind one Preferences row.
- **The back arrow in the top bar goes back to all apps again,** and a
  section's back arrow to the screen above it unless you came from inside
  the same app. Following wherever you had been sent people round in circles.
- **Add people suggests Maria Magdalena as well as Juan Bautista,** whichever
  matches the person, and the downloadable sheet is laid out as a form in the
  church's colours.

### Fixed

- Several parts of dark mode — the press-and-hold preview of an app, pulling
  to refresh, the apps drawer and a few calendar details — had been drawn in
  their light colours. They now go dark with everything else.

## [0.33.1] — 2026-10-09

A whole roll can go in at once, an address is picked rather than typed, and a
birthday no longer needs a year. Events now puts what is out of the ordinary
first and quietens the weekly routine, and the home opens with your church's
name and a verse for the day.

### Added

- **Add several people at once.** From the + on Everyone, a sheet with a row
  for each person: type them in, paste rows straight from Excel or Google
  Sheets, or open last year's roll as a file. Columns are matched however the
  sheet names them ("Surname", "Apelyido"), birthdays are read however they
  were written, and anything that cannot be read shows blank to put right.
  Someone already on the roll is marked and left out, so importing the same
  file twice adds nobody twice.
- **Pick an address.** Province, then city or municipality, then barangay,
  from the government's own list, and a line for the house and street — so
  one barangay is spelt one way across the whole roll. Metro Manila is at the
  top. An address typed before stays as it was until somebody picks a place.
- **Birthdays without a year.** A birthday is now a month, a day and, if it is
  known, a year. Leave the year out and the birthday is still greeted on the
  day, just with no age.
- **A verse on the home,** under the day on the main card, in the translation
  you read in. A tap opens its chapter in the Bible.
- **The day on the calendar, opened up.** How far off it is, its week as a
  strip to step through, a holiday across the top, birthdays as faces, and the
  gatherings down a timeline with where, who for and what is different about
  them. Today has a line at the time it is now. An empty day says what is on
  next.
- **The Events home** also leads with a weekly service that is somewhere or
  sometime else this once, with the usual crossed out beside it, and with the
  next one-off gathering coming up (marked "for you" when it is for one of
  your groups). Planners are reminded about next month's video in the last
  week of this one, while there is still time to add to the calendar.
- **People's home** asks you to find your own record if your account is not
  linked to one yet, shows who is asking to be linked, and gathers the
  birthdays still to come this week on one card.
- Occupations can be chosen from a list of common ones, or typed.

### Changed

- **Coming up, Every week and the calendar put news first.** Something typed
  in, a service moved, an occasion or one called off stands out; the weekly
  services fold into one line, "The usual", or sit as quiet marks in the grid.
  A place is named only when it is not where the church usually meets. Every
  week reads as the week itself, Sunday to Saturday, time first.
- On a phone, the calendar lists the rest of the month's news under the grid.
- **Back goes back** to the page you came from, even from one app into
  another, and only to the home when there was nothing before.
- **Changing page** settles the new page in over the old one, and a slow page
  shows a thin bar along the top instead of covering the screen with the
  church's mark.
- **The top bar on the home shows your church's name** instead of "Home".
- **Cards have an edge instead of a glow:** a solid border, thicker along the
  foot, in a deeper shade of the card's own colour. The church-coloured cards
  are flat colour with the arched window drawn in outline, and a birthday card
  has a dashed frame, like an invitation.
- Deck cards show who or which as well as how many: faces with empty seats
  for open roles, the week as a strip, the dates still to enter as chips.
- A standing chore on a deck (records to fill in, members to ask to serve)
  stays put away until there are more of them, instead of coming back every
  day. "Not serving yet" now counts members past the Kids band only.
- Leaving a gathering out of the count has a visible eye on its row as well
  as the swipe.

### Fixed

- The Claude connector no longer gives an age for a birthday with no year,
  and a typed address replaces a picked one there too.

## [0.33.0] — 2026-10-08

Attendance, Finances and Events are apps of their own now, each opening on
what matters today, and Schedules was rebuilt the same way. The apps page
became a place to discover apps, and moving about the app has sound.

### Added

- **Attendance, as an app.** It opens on the oldest gathering still to count,
  the people not seen in three weeks (with an invitation to bring them back),
  and how many different people the church saw this month against last, with
  the last few turnouts drawn under it. Sections for every gathering, what is
  still to record, who has not been seen lately, and each month side by side.
- **Leave a gathering out.** In To record, swipe a gathering left to say it
  happened but will not be counted; it stops being asked for everywhere, and
  Undo puts it back.
- **Finances, as an app.** It opens on the balance today and how this month is
  going, with only the things a treasurer is actually behind on: no opening
  balance yet, Sunday offerings not entered (for a church that enters them
  weekly — the card opens the entry already filled in but for the amount),
  last month's statement in the days a committee asks for it, and entries no
  statement line can hold. The book, the statement (with Excel), the accounts
  and the opening balance, and the months side by side are its sections.
- **Events, as an app.** It opens on what is on next with the week ahead
  marked day by day, and leads with any change of plan in the next two weeks,
  a holiday this week, and this month's announcement video. A new Coming up
  list reads the next two months in order, and Every week shows when the
  church meets. The calendar is unchanged inside, and opens on any day.
- **A new apps page.** More apps opens a store of every app: a spotlight on
  one you do not use yet (put it away for the day), each app with what it is
  for and Open, a search that finds an app by what it does ("birthday",
  "offering"), and — for administrators — the apps not on the plan yet, with
  Add.
- **Hold an app on the home** to see what it is and what is in it, without
  opening it.
- **Sounds.** Swiping a card makes a soft swipe, a card landing under the deck
  a quiet thud, putting one away a light lift. They follow the phone's silent
  switch, and can be turned off beside the theme in the account menu.

### Changed

- **Schedules opens on a deck too:** a month still in draft, the next Sunday
  nobody has planned, open roles, a team's own part still to do, newcomers to
  call, your next turn — and under them the next Sunday with everyone serving
  on it. Its sections each say what is true inside them.
- **Putting an app on your home asks which one it replaces,** and says which
  went, instead of quietly bumping the fifth.
- **Apps and the rooms inside them look different:** an app wears Ekkly's
  artwork on a raised plate, a section inside an app is drawn flat in the
  church's own colour. Every section of People, Schedules, Attendance,
  Finances and Events has artwork of its own.
- New pictures for People (the church in a photo), Attendance (a tally),
  Schedules (people round the clock) and Finances (an envelope with a peso),
  each moving as it appears.
- The apps page shows five across, so the five on your home make one row.

### Fixed

- **Not seen lately was always empty** for a church whose records count people
  by their roll number; it now finds them, and each month's count of people
  seen counts everyone once.
- Editing an entry in the book no longer loses its category when it is a
  different kind from the last one opened.

## [0.32.0] — 2026-10-07

Ekkly opens on one home now, and every app is heading towards being a screen
of its own. The home leads with what is true today across the whole church,
and keeps the five apps you use most one tap away. People is the newest app
of its own, with birthdays, ministries and the records still to fill in.

### Added

- **A home for everything.** Ekkly opens on a deck of cards about today,
  drawn from every app you can open: someone asking to link their account,
  whose birthday it is, when you are next serving, tasks of yours that are due
  or late, gatherings nobody has counted, and what is on. Swipe a card and it
  goes under the deck; tap the × and it stays away until the app is opened
  again. The deck remembers which card you left on top.
- **Your five apps.** Under the deck sit the five apps you keep there, each
  saying what is true inside it ("32 people", "3 this week", "You're on
  Oct 12"). More apps opens every app: tap one to open it, or press and hold
  to drag it onto your home. Your choice follows your account to every device.
- **People, as an app of its own.** A home with a deck of its own — today's
  birthdays with the person's face, the birthdays coming up, records still
  missing a birthday or sex, the people in no ministry, and the church's
  count — and its sections: Everyone, Birthdays, Ministries, Overview, Missing
  info and your own record.
- **Birthdays**, a month ahead: today, this week and the weeks after, each
  saying how old they turn.
- **Ministries**: how much of the church serves somewhere, each ministry with
  its people and faces, and everyone not yet in a ministry, on a list of
  their own.
- **Overview**: members and attendees, the ages the church plans around, and
  men and women — the numbers a church is asked for.
- **Missing info**: the records still missing a detail, each opening straight
  into its editor.
- **New artwork** for each of People's sections, in the same style as the
  app icons.

### Changed

- **The roll is People's Everyone section**, in one column on every screen,
  with a list or a grid of faces on a desktop too. A person's record opens
  from wherever you were — a birthday, a ministry — and its back arrow
  returns there.
- **The tiles in an app** are larger, with the section's picture and a line
  of what is in it.

### Removed

- **Breaking: the bottom bar, the sidebar and the Dashboard.** The home is the
  way between apps now, and Ekkly's top bar leads back to it from every
  screen. The Dashboard's questions are the cards at the top of the home;
  old links to it open the home.

## [0.31.0] — 2026-10-05

Schedules is planned by its teams now. Worship, Preaching, Ushers and Welcome
each plan their own part of every Sunday and have a section of their own —
the songs, the message and its slides, the jobs on the door, the newcomers to
call — and the app's screens were rebuilt to be read at a glance.

### Added

- **Teams.** Every role belongs to Worship, Preaching, Ushers or Welcome, and
  each team has a section of Schedules and its own Plan on each Sunday. A
  team's planners change only their part: two teams planning the same Sunday
  at once no longer write over each other. Roles a church added itself are
  given a team under Who serves → Roles.
- **Planning by team, in Settings.** Worship team, Preaching and Ushers can
  each be granted on their own, so the pastor plans the message without
  being able to change the songs. Welcome & follow-up is granted separately
  too, because its notes are about real newcomers.
- **Preaching.** Set a series across several Sundays at once, and give each
  Sunday its message: a title, passages (checked as they are typed, and kept
  with their verses so they show without wifi), an outline, slides from a PDF
  — each page shown exactly as made — and the recording of the message to
  listen back to from the Sunday. The readings, outline and slides go into
  Presentation on their own and follow any change the preacher makes.
- **Ushers.** A list of the jobs done every Sunday, ticked off as the
  morning goes and saying who did each, and a button straight into recording
  that Sunday's head count in Attendance.
- **Welcome.** The same weekly jobs for greeting, and follow-up for everyone
  on the roll as an attendee: where they stand (new, contacted, visited,
  connected), who is looking after them, when they were last in touch, and
  notes.
- **Your own music in the videos is kept with the church**, so every phone
  and computer plays the same song.

### Changed

- **The Schedules home fits one screen:** the next Sunday, one button with
  what is waiting on you, and the sections as a grid of small pictures in the
  church's colour.
- **Every Schedules screen reads as a simple list** — a date or faces, one
  line, and one quiet line under it — the Sunday itself, the Calendar, My
  turns, Who serves and the four teams.
- **Inside an app, Ekkly's top bar shows only on the app's home;** each
  screen beyond it has its own way back.
- The card at the top of each app's home is a deeper shade on a dark page,
  so its words stay readable.
- Team is called Who serves.

## [0.30.0] — 2026-10-04

The month's announcements, made into a video on their own: open Videos and
this month's is already there, built from the calendar and the rest of the
church's records, ready to play on the projector or post. Schedules and
Presentation become apps of their own, each with a home that answers the
question its team opens it with.

### Added

- **Videos.** Each month's announcement video makes itself from what the
  church already keeps: one-off events, special Sundays such as Communion,
  anything called off, postponed or moved, the weekly services, the small
  groups, the published serving schedule, and birthdays if the church switches
  them on. It plays in the app with music, and "Make the video" records an MP4
  to save, or on a phone to share straight to Messenger or Facebook. Anyone
  who can see the calendar can watch and save it.
- **Shaping a month's video**, for whoever manages events: leave a card out,
  move it, change its words, add an announcement of your own, choose how long
  a card stays up, and give any card its own background photo or none.
  "Start over" puts the month back to what the calendar says.
- **Look and sound**, chosen once for every month: wide for the projector and
  YouTube, tall for Reels and Stories, square or 4:5 for the feed; four looks;
  the church's colour or one of its own; the typeface; how cards move; a set
  of background photos the cards take in turn; and the words that open and
  close it.
- **Music written for the video.** Three tracks — Morning, Uplift and Still —
  are composed in the app to the video's exact length, so there is nothing to
  license and nothing cut off mid-phrase. A church's own song can be used
  instead; it stays on the device it was chosen on.
- **Faces on the cards.** Birthdays show the person, each Sunday shows who is
  preaching, and small groups show their cover. Birthdays, Sundays and groups
  can each be one card or one card each — by default, one each when there are
  four or fewer — and a month can change that on the card itself.
- **Schedules is an app of its own.** Its home says who is on this Sunday and
  whether it is you; My turns lists every Sunday you serve; the Calendar has
  the whole month as a rota, Sundays across and jobs down; Team shows who
  serves how often and who has not been asked; and each Sunday opens on a
  screen of its own.
- **Presentation is an app of its own**, for the tech team: whether the next
  service is ready to run, what is in it, and every service on file.
- **What each musician plays.** A person's record says which instruments they
  play, and each Sunday says what they are playing that week.
- **Backup song leader** is a role on every Sunday, and the preacher heads the
  list.

### Changed

- The WLA coach role is no longer one of the roles every church starts with.
  A church that used it keeps its assignments, and adding the role back by
  name in Schedules → Team brings them back.
- The public page builder, still a preview, can be edited from the page itself
  on a phone, and changes the church's name and contact details through the
  same Church details sheet as Settings.

## [0.29.6] — 2026-09-23

Groundwork for the two Bible translations that cannot ship inside the app. The
ESV and the NIV are licensed per use and may not be stored, so they are fetched
a chapter at a time from the publisher's own API and never written down.

**Nothing changes for any church yet.** Neither translation appears unless a
publisher key is set, and neither key may be set without a commercial licence
Ekkly does not hold — see `.env.example` before enabling either.

### Added

- **`lib/bibleRemote.js`**, which knows the two licensed translations, what
  environment each needs before it exists at all, and the copyright notice each
  publisher requires under its text.
- **A `scripture` action on `/api/song-lookup`**, sharing that route because
  `api/` is at Vercel Hobby's twelve-function limit. The publisher key stays on
  the server; `op: "available"` is how the app learns whether to offer these
  translations at all, and answers with an empty list when no key is set.
- **A per-chapter reader path.** A licensed passage is capped at four chapters
  a request, because each chapter spends from a quota the whole deployment
  shares.

### Changed

- **A translation's language is now declared, not inherited.**
  `scripts/sync-bible.mjs` stops with a message rather than labelling the next
  Bible through it with the last one's language — which would file an English
  translation under a Tagalog heading with nothing to show for it.
- **A saved translation preference is kept as written and checked when read.**
  The licensed ones are announced by the server a moment after the saved choice
  returns from Firestore, so validating on arrival discarded an "ESV" that was
  about to become valid and silently handed the reader a different Bible.

## [0.29.5] — 2026-09-23

The public page and the church's look are now read as records and changed in a
sheet of short steps, the way Church details already was. The fields of the
public page stopped being markup and became data, shared with the page-builder
experiment so the two cannot drift apart.

### Changed

- **The public page is read, not filled in.** What the page says is shown in
  plain type, grouped the way the page itself reads — the welcome, what the
  church is about, and visiting — with one Edit per group that opens a sheet at
  that group. Nothing is written until you press Save, and closing with unsaved
  changes asks first.
- **Colours and type work the same way.** The card says what the church is
  wearing and whether each half is its own or the platform's; trying a colour
  happens in the sheet rather than repainting the page you are standing on.
- **Album choices save as you make them.** Which albums a visitor may see used
  to wait for a Save button at the foot of the screen, so an album could be
  unticked and left public. Each tap is now written on its own.

### Removed

- **The setup guide is no longer a row in Settings.** It is a church's first
  hour — the router still sends a new administrator there, and the public page
  still offers it while the page is a shell — but everything it asks for has a
  home in Settings, which is where somebody changing one of those answers goes.

### Fixed

- A sheet opened at a particular step now starts there even before its contents
  are seeded, rather than always starting at the first step.

## [0.29.4] — 2026-09-23

What the church is, kept with the church: its mission, its basis of faith and
how to find it moved out of the public page's settings and into Church
details, which is now read as a record and changed in a sheet of short steps.
The lists follow the same shape, and two things a church could not choose
before — what colour an event type is, and what face the app is set in — it
now can.

### Added

- **Church details holds what the church is.** Mission, vision, core values,
  basis of faith, the year it was founded and what it is affiliated with, and
  the address, phone, email and Facebook page — read as a record, with one
  Edit that opens a sheet of three short steps.
- **A basis of faith**, as articles rather than a paragraph: each one the
  belief and the scripture it rests on.
- **Every event type can be given its own colour.** Thirteen to choose from,
  and the colour is the one the calendar, the attendance figures and the
  summary bars all use. A type a church invents is no longer stuck grey.
- **Any typeface from Google Fonts, by name.** The five vetted faces stay;
  "Your own" takes a family name and shows it in the real face before you
  save it.
- **Lists is a section of its own** — gallery albums, link groups, song
  categories and event types — with the order of each one draggable, since
  that is the order every picker offers them in.
- Core values and the basis of faith appear on the public page under "What we
  hold to", where a church has written them.

### Changed

- **Settings sections that hold a record are read, then edited in a sheet**,
  the way a person's record already was. Church details and Lists both work
  this way; nothing saves itself as you type any more, and closing with
  unsaved changes asks first.
- **The app drawer opens out of the button that opens it** — a circle widening
  from the mark, which empties as it goes — instead of four coloured tiles
  flying to the card's corners.
- Opening a settings section on a phone carries the row you tapped up into the
  header rather than swapping one screen for another.
- The public page keeps what is the page's — the welcome, the verse, the
  photos, the "who we are" text — and draws the rest from Church details.
- The logo's Reset moved out from under the two previews, and a logo whose
  background was cut can be put back as it arrived.
- A sheet can be dragged downwards to close it.

### Fixed

- Swiping a sheet away with a finger did nothing: the browser claims a
  downward drag as a scroll and cancels the pointer it was being read from.

## [0.29.3] — 2026-09-23

The bottom bar, and the room the pages leave for it.

### Added

- **The app drawer is a place you can link to.** It opens as `?apps` over
  whatever page you were on, so reloading lands back in it and the phone's
  Back button closes it instead of leaving the page.
- **Tapping an app in the drawer chooses it rather than jumping to it.** A
  panel under the grid says what you picked and takes you there; tapping the
  same app again goes straight away. A drawer that full was easy to mis-tap.
- The bar carries Ekkly's round window rather than the arch, and the chosen
  app's artwork replays as the choice moves.
- `scripts/seed-attendance.mjs`: a year of mock Sunday counts for trying
  Attendance and the dashboard against real history. Prints what it would
  write unless `--write`, never covers a real count, marks everything
  `mock: true` and can take it all back out again.

### Changed

- **Tapping a tab answers at once** — lit, playing, with the pill on its way —
  rather than waiting for the page's code to arrive over a slow connection.
- Every page that scrolls now leaves room for the bar, so the last row clears
  it instead of sitting behind it.
- The sidebar's app tiles and the drawer's share one piece of artwork.

### Removed

- The "test · church · front door" badge that sat in the corner of every test
  address.

## [0.29.2] — 2026-09-23

A pass over the screens a church spends its week in: People, taking
attendance, and Settings. Phones get most of it — a hold that behaves like a
phone's own, a grid of faces, and forms that stop standing open waiting to be
typed in.

### Added

- **People can be read as a grid of faces.** The plus button offers "Show as
  grid"; each phone remembers which it was last shown. A desktop keeps the
  grid it had.
- **Sorting moved to the plus button**, and it names the sort that is on, so
  the strip above the list is gone.
- **The roll's size is on the top bar** — "People 142" — and the foot of the
  list says how it splits between members and attendees.
- **Adding and editing a person is four short steps** — name, personal,
  contact, church — swipeable, tappable in any order, saved in one write. The
  photo is picked on the first step, so a new person can arrive with a face.
  Clearing a field now sticks, which it did not before.
- **Attendance has the same grid, sort and plus button**, and each gathering's
  turnout reads as a small ring rather than a wash of colour across the row.
- **Taking attendance sits behind one button too**: swipe, search, sort, grid
  or list, clear the count, delete the gathering.
- **A settings section is a page of its own on a phone**, with the section's
  name and icon in a bar that stays put as it scrolls.
- **Opening a person slides in from the list** and their photo travels with
  it, where the browser supports it.

### Changed

- **A held row behaves like a phone's:** it sinks under the finger, the screen
  dims, the row lifts above it and the menu opens beneath it. The menu is down
  to what a hold is for — select, edit, delete.
- **Every button and row answers a press**, not just a mouse hover, and the
  browser's own grey flash is gone.
- **Nobody is marked absent any more.** A register records who came; swiping
  left passes over somebody and they come round again next round.
- **Church settings reads rather than asks.** The names sit as plain lines
  until Edit is pressed, the category lists show their pills until Edit brings
  out the crosses, and nothing waits behind a Save button. Explanations moved
  into an (i) beside each label. A missing built-in category can be restored.
- **The profile photo editor is usable on a phone:** pinch to zoom, the photo
  can no longer be dragged out of its frame, and what you see in the circle is
  what gets saved.
- **Long lists let go of what is off screen**, People stays in memory while a
  record is open, and the bars stay built rather than being rebuilt on the way
  back — pressing back is quick again.
- Text and images no longer select or pop a menu on a long press.
- The accent-coloured glow under buttons, sheets and drawers is gone.

### Fixed

- Dark mode no longer inverts the whole app when the add-person sheet is open.
- The hold menu closes when the list scrolls, instead of pointing at whoever
  is now under it.
- Rotate in the photo editor turns the photo, which it never did.
- A new person's email address is saved.
- Deleting a person from the People list no longer offers itself to someone
  who cannot change the roll.
- The Upload button on the light-mode logo is readable in dark mode.

### Removed

- The amber backlog banner on Attendance. "Record next" on the plus button
  does its job, and says how many are waiting.
- The Done bar under the attendance recorder: marks were already saving
  themselves.

## [0.29.1] — 2026-09-19

### Fixed

- **The front door's window now shows on a phone.** It was hidden below `sm`
  on purpose — at that width the wide picture's window falls behind the
  headline — but hiding it left a phone with a plain white hero. It now sits
  under the device instead of behind the words, and the fade turns over with
  it: clear at the top where the headline is, solid through the middle, gone
  before the section ends.
- The phone gets a picture framed for it. The wide art is 2:1 with the window
  in its right-hand third, and `cover` in a portrait box keeps the middle and
  throws both ends away — the window with them. `brand/ekkly/make-hero-portraits.mjs`
  stands that third on a taller canvas of the wall's own colour; 12 KB and
  14 KB, and only a phone downloads them.

## [0.29.0] — 2026-09-19

A church can now choose its typeface as well as its colours, and the Claude
connector belongs to the person who made it rather than to the church at large.
The sidebar was reworked along the way.

### Added

- **The typeface is a brand token.** The console sets the face every church
  starts with, and a church can choose its own in Settings → Colours and type.
  Seven faces, all licensed to embed and all legible at row-title size on a
  phone; the face is fetched by an `@import` inside the remembered theme, so it
  starts downloading before the app boots rather than after.
- **App icons in the sidebar sit on a tile and animate.** The chosen page's
  icon plays the same animation it plays on the front door, once, as the page
  opens. `AppArt` moved from `frontdoor/` to `common/` — the platform views
  were already using it — and every nav item carries an `art` key.
- Groundwork for two admin-only pages still being built: a church setup flow at
  `/setup` and a landing lab at `/landing-lab`. Neither is finished and neither
  is announced in the app.

### Changed

- **A connector link belongs to an account, not to a church.** Making one no
  longer switches off everybody else's, a link reaches only what its owner can
  reach in the app, and it stops working the moment they leave the church —
  checked on every request rather than once when the link was made. The write
  switch is a ceiling over what the person could already do by hand, never a
  grant of more. Administrators see every link in the church and can switch any
  of them off. Writes carry the owner's name, and the audit entry their uid.
  A link made before this is read as belonging to whoever issued it, so it
  keeps working and is theirs to replace.
- **The page-change curtain only appears for a slow navigation.** It is armed
  on every navigation and shown by almost none of them: a chunk the browser
  already has swaps with no curtain at all.
- The sidebar header no longer strands the church logo at the far edge, and it
  drops the second line when a church's full name just repeats its short one.
  The selected row's icon grows, and the left accent edge is gone.
- **Schedules has new artwork.** It was the only icon in its set not built on
  the split tile, and its tripod legs frayed at sidebar size; it is now a
  roster with a clock. The settings gear turns.

### Fixed

- **`church_profile` never worked.** The connector's first call — the one
  Claude makes to learn a church's vocabulary before anything else — threw
  `Cannot access 'church' before initialization`, because the handler shadowed
  the Firestore reader it calls with a local of the same name.

## [0.28.2] — 2026-09-16

The Bible speaks English too.

### Added

- **Two English translations** beside the Tagalog: the King James Version and
  the World English Bible. The short code beside the search on the Bible page —
  MBBTAG, KJV or WEB — opens the list and changes which one you are reading.
- **The choice is yours, not the church's.** One person can read the King James
  while another reads the Tagalog on the same office tablet, and your choice
  follows you to your phone.

### Changed

- **A reference works whichever Bible you are in.** "Juan 3:16" finds the
  passage while you are reading the King James, and "John 3:16" finds it while
  you are reading the Tagalog. What comes back is named the way the translation
  you are in names it.
- **Switching keeps your place** — the same book and chapter, in the other
  words — so a verse can be read both ways without hunting for it again.
- **A reading on the Presentation page** comes from whichever translation you
  last chose, and the run sheet records which one it was.
- **Searching a phrase searches the Bible you are reading**, and says so.

### Fixed

- **Books held for reading offline are no longer crowded out.** The app kept
  room for one Bible's worth; opening a second translation would have pushed
  the first out a book at a time.

## [0.28.1] — 2026-09-16

Your request, in your hands.

### Added

- **See details** on a request you sent: its link, where the church is, how
  many come, your number and what you told us.
- **Cancel a request** while it is still waiting, with a confirm first. Your
  answers come back into the form, so you can change them — the plan included —
  and send again.

### Changed

- **The plan on Get started says where it stands.** While a request is waiting
  it reads "Sent with your request. Take the request back to change it", since
  changing the plan afterwards changes nothing already sent.

## [0.28.0] — 2026-09-16

The home page knows you have already asked.

### Added

- **A strip above the hero** once you have asked for a church: it is being
  looked over, it is open, or it could not be opened and why. The whole strip
  is a tap — to your church once it is open, to your request until then.
- **The hero button says the same thing:** "See your request", or "Open
  <your church>" once it is approved.

### Changed

- **Get started waits before it draws.** It kept its loading shape until the
  sign-in was known but not the request, so the form appeared and was replaced
  a moment later.

## [0.27.3] — 2026-09-16

Prices in full, and a request form you can swipe through.

### Changed

- **Every price is written out with its centavos** (₱1.00), on the front door
  and on the card in Settings.
- **The request form slides between steps**, and a sideways swipe moves between
  them.
- **A step nobody answered says Skip** rather than Continue — and Skip and send
  on the last one. The apps filled in for you do not count as an answer.
- **A blank Get started page** is fixed: the step form threw as the page loaded.

## [0.27.2] — 2026-09-16

Asking for a church, a few questions at a time.

### Changed

- **The request form is three short steps** — your church, about it, reaching
  you — with a line showing how far along you are, and Back to change an
  answer. Only the church name is required.
- **Your link is shown, not asked for.** It follows the name, with Change for
  anyone who wants a different one.
- **Congregation size is four buttons** instead of a dropdown.
- **No Pricing link in the header while on Pricing**, where the button beside
  it already carries the plan.

## [0.27.1] — 2026-09-16

The chat bubble goes where you put it.

### Changed

- **Drag the chat bubble** anywhere on the front door: it settles against the
  nearer side and is still there next visit. Dragged against the side of the
  screen it tucks half off the edge, quiet but one tap from coming back — and a
  reply brings it back on its own.
- **It no longer sits on the plan bar** at the foot of Pricing.

## [0.27.0] — 2026-09-16

The plan stays in reach while you build it.

### Added

- **A plan bar at the foot of Pricing on a phone:** what your plan comes to, and
  a Start button, wherever you have scrolled to. Tap it for the whole plan,
  monthly or yearly, in a drawer.

### Changed

- **The header carries the total on Pricing**, so the figure is in view at the
  top of the page as well.
- Monthly or yearly is now one choice across the page, the drawer and the header.

## [0.26.10] — 2026-09-16

A calmer first screen on a phone.

### Changed

- **The hero holds one button on a phone.** "See what's inside" and "Say hello"
  leave it — the first is what the section below already invites, and the
  second waits by the last call — and the three promises become one short line.
  The app on its phone now shows on the first screen.
- **Section subtitles read at the hero's size**, small on a phone and full size
  on a wider screen, instead of 18px everywhere.

## [0.26.9] — 2026-09-15

Two more churches we know.

### Added

- **Jesus Is Lord** ("JIL") and **New Life** ("NL") wear their own logo, name
  and colour on the front door, like City Praise and UEC.

## [0.26.8] — 2026-09-15

Churches we are talking to see themselves.

### Added

- **Known churches wear their own logo:** typing City Praise (or "CP") or UEC
  ("UEC", "UECPCOM", "UEC Canubing II") shows that church's logo in the
  welcome, and its logo, proper name and colour in the tour and How it works.

## [0.26.7] — 2026-09-15

How it works, drawn rather than screenshotted.

### Changed

- **Each step of How it works is a small illustration** instead of a card from
  the app: your church's name writing itself with its link, an Approved stamp
  landing, and seats filling with the people who join. Nothing in it looks like
  something to fill in, and the Preview label is gone.

## [0.26.6] — 2026-09-15

Previews that look like previews, of your own church.

### Changed

- **How it works's cards read as something to watch:** each sits in a frame
  labelled Preview, nothing in it responds to a tap, and a hand shows each
  button being pressed. A phone has a Replay button in the frame.
- **Your church's name is remembered on your device**, from the welcome or the
  Get started form, so the tour and How it works show your church on later
  visits too. The Privacy page says so.
- **On a phone, the first step's Next step button spans the row**; Back appears
  from step 2.

## [0.26.5] — 2026-09-15

How it works on a phone, and the right address in the samples.

### Changed

- **How it works on a phone is a walkthrough:** tabs for the three steps, a
  card that plays each one as it comes up, a Next step button, and a swipe to
  turn. It takes a little over one screen instead of two.
- **Sample links say ekkly.online**, in the tour, the welcome and How it works.

## [0.26.4] — 2026-09-15

How it works, one step at a time.

### Changed

- **On a computer, How it works stays in place while you scroll through its
  steps.** The step being read opens, the ones before it are ticked and the ones
  to come wait their turn; pressing a step goes to it.
- **Each step shows itself happening** in a card from the app: the request
  filled in and sent, the church approved and opened, and people let in from
  the link. A phone shows the same cards, one under each step.
- **Clearer steps:** ask for your church, we open it for you, bring your people in.

## [0.26.3] — 2026-09-15

The front door's chat has a face.

### Changed

- **The developer's own picture** is on the chat bubble, in the chat's header
  and beside every reply, instead of the Ekkly mark and a chat icon.

## [0.26.2] — 2026-09-15

Light and dark on the front door.

### Added

- **A light and dark switch** in the front door's header, on every page.

### Changed

- **Switching to light mode now says "And then there was light"**, everywhere
  the switch is, and the line wraps on a narrow phone instead of running off
  the screen.

## [0.26.1] — 2026-09-15

The tour's chips suit the app artwork.

### Changed

- **The chosen chip is tinted with the accent** rather than black or white, and
  the rest are light grey, so artwork that is partly white stays visible.
- **The time left in a scene runs round the chip's rounded edge** instead of
  along its bottom.

## [0.26.0] — 2026-09-15

The front door is several short pages instead of one long one, and says
"link" where it used to say "address".

### Added

- **Pricing** (`/pricing`): the plan builder and every question about paying.
- **Get started** (`/start`): signing in, asking for a church, and checking on
  the request, at a link someone can come back to. It shows the plan built on
  the way and fills in the church named in the welcome and the apps picked.
- **Privacy** (`/privacy`) and **Terms** (`/terms`), linked from every page's
  footer.
- **Swipe between apps** in What's inside on a phone.

### Changed

- **The home page is shorter:** a short word about price with the plan so far
  replaces the plan builder, four questions instead of five, and the sign-up
  form is on Get started. About a screen less on a computer, two on a phone.
- **"Your church's own link"** replaces "address" in the tour, the hero, How it
  works and the request form.
- **The tour's dates follow today**, so "This Sunday" is always a Sunday. One
  sample church, Grace Fellowship, runs through every scene; home screens and
  the app list wear the app artwork; notes beside the computer no longer cover
  what they describe.
- **What's inside's open app** sits on soft grey so white icons show, and has
  one button: "Add to my plan", then "See my plan", with "In your plan" beside it.

## [0.25.4] — 2026-09-15

Looking through the apps is easier to do one after another.

### Changed

- **What's inside steps from app to app** with previous and next arrows, on a
  phone too, where the row of apps that scrolled sideways is now "4 of 14".
- **Adding an app to your plan keeps it open** and says "In your plan", with
  "See my plan" for anyone who wants to go down and look. Apps already in the
  plan say so when opened.

## [0.25.3] — 2026-09-15

The tour matches the rest of the front door.

### Changed

- **The tour's chips wear the app artwork** — Attendance, Song List, Schedules
  & Presentation, Minutes and EKRIS, the Ekkly mark for your address, and a
  little folder of apps for "and more" — and each plays its animation as its
  scene comes on.
- **Phone and computer are just icons** under the tour, with their names kept
  for screen readers and as a tooltip.

## [0.25.2] — 2026-09-15

The front door's app icons move.

### Changed

- **Each app's icon plays a short animation** as it lights up in What's
  inside, and again when pointed at, when its app opens, or when it joins the
  plan in Pricing: people step out, a ring draws itself, a day is checked off,
  a star lands, a song's lines are written and its note drops on, the Bible's
  ribbon falls, a pencil writes, light opens around praying hands, the sun
  rises, links click together, coins stack, a list is ticked, and EKRIS blinks
  and has something to say. Once each time, never looping, and not at all for
  anyone who asks for less motion.

## [0.25.1] — 2026-09-15

The front door's apps get pictures of their own.

### Changed

- **App icons on the front door** are Ekkly's own artwork now — glossy
  pictures in the mark's orange and blue, one per app — in What's inside, in an
  app's details and in Pricing. They glow once they light up, and in Pricing
  an app not in the plan stays greyed. Drawn as SVG, so they stay sharp at any
  size; `brand/ekkly/make-app-icons.mjs` draws them.

## [0.25.0] — 2026-09-15

Paying by card, a person to talk to on the front door, and a front door that
asks a new church who it is — lightly.

### Added

- **Pay by card.** Settings → Apps & plan has a card form: monthly, or yearly
  for the price of ten months. PayMongo charges it on its own, each charge is
  recorded as a payment and moves the paid-through date on, and a church still
  in its free month keeps it. Changing apps charges the new total from the next
  cycle; removing the card stops future charges and keeps the time paid for.
  The card number goes from the browser straight to PayMongo. Needs
  `PAYMONGO_SECRET_KEY`, `VITE_PAYMONGO_PUBLIC_KEY` and
  `PAYMONGO_WEBHOOK_SECRET` (see .env.example); **not yet tried against
  PayMongo with real keys.**
- **A chat bubble on the front door.** It says when the person who runs Ekkly
  is online — signed in with any Ekkly tab open — and opens to suggested
  questions, Call, Email, Messenger and a conversation. Visitors write first
  and are asked where to reply afterwards; "Seen" shows once it has been read,
  and a reply that arrives while the bubble is closed is previewed beside it.
  Replies come from the new **Live chat** section of the console; a message
  left while away is emailed. Who answers, the name shown, a phone and a
  Messenger link are set in Name & front door.
- **A welcome on a first visit.** Which church are you with, and may we reach
  out? One field, an optional second, then thanks; skippable at every step,
  shown once, and brought back any time with "Say hello, we'll reach out" in
  the hero. The answers are listed in Console → Front door as "Churches that
  said hello", with a tap to email or call, and emailed when a way to reach
  them is left.
- **Prices.** Every app has a starting price until the console sets its own —
  ₱1 for now, while payments are tried; the launch prices are written beside
  them in `lib/apps.js`. Pricing on the front door switches between monthly
  and yearly, and says the first month is free.
- **`/qr`**, Ekkly's QR code for ekkly.online in the mark's four colours,
  with the address under it or on its own, to download as PNG or SVG.
  `brand/ekkly/build-qr.mjs` makes it and checks it scans.

### Changed

- **The assistant is EKRIS** — Ekklesia Knowledge Retrieval & Intelligence
  System — everywhere it was Klysia or "AI assist", the app included.
- **What's inside** is laid out like a phone's home screen: an icon and a name
  for each app, lighting up as the section scrolls into view. Tapping one shows
  what it does for a church in a line and three wins, with its price and a
  button that adds it to the plan below. One screen tall on a desktop.
- **The front door reads as one piece.** Every section heading shares one type
  scale; "Why churches choose it" is gone; app descriptions are a few words
  each; the tour shows sample churches with logos of their own; sections light
  as they are scrolled past rather than fading in.
- **Colours arrive with the page.** A church's or the platform's colours, and
  dark mode, are remembered and applied before anything is drawn, so a page no
  longer opens in the built-in blue and changes a second later.
- **The page behind a popup or drawer holds still**, everywhere — including
  the chat on a phone, a minute's drawers and the Bible's picker.
- On a phone the chat fills the screen above the keyboard, never pops the
  keyboard up by itself, and its fields no longer make iOS zoom in.
- The What's new window shows only in a church's app, not on the front door.
- `npm run dev` reloads what an API route imports from `lib/` when it
  changes, instead of serving the version it loaded first.

### Removed

- "Curious? Type your church's name." from the hero, and with it the names
  tried: their card and count in Console → Front door, and the visitor id the
  page kept for them. The cookie question now asks only to count visits.
  Names already stored in `frontDoorTries` are no longer read.

## [0.25.0] — 2026-09-15

Paying by card, a person to talk to on the front door, and a front door that
asks a new church who it is — lightly.

### Added

- **Pay by card.** Settings → Apps & plan has a card form: monthly, or yearly
  for the price of ten months. PayMongo charges it on its own, each charge is
  recorded as a payment and moves the paid-through date on, and a church still
  in its free month keeps it. Changing apps charges the new total from the next
  cycle; removing the card stops future charges and keeps the time paid for.
  The card number goes from the browser straight to PayMongo. Needs
  `PAYMONGO_SECRET_KEY`, `VITE_PAYMONGO_PUBLIC_KEY` and
  `PAYMONGO_WEBHOOK_SECRET` (see .env.example); **not yet tried against
  PayMongo with real keys.**
- **A chat bubble on the front door.** It says when the person who runs Ekkly
  is online — signed in with any Ekkly tab open — and opens to suggested
  questions, Call, Email, Messenger and a conversation. Visitors write first
  and are asked where to reply afterwards; "Seen" shows once it has been read,
  and a reply that arrives while the bubble is closed is previewed beside it.
  Replies come from the new **Live chat** section of the console; a message
  left while away is emailed. Who answers, the name shown, a phone and a
  Messenger link are set in Name & front door.
- **A welcome on a first visit.** Which church are you with, and may we reach
  out? One field, an optional second, then thanks; skippable at every step,
  shown once, and brought back any time with "Say hello, we'll reach out" in
  the hero. The answers are listed in Console → Front door as "Churches that
  said hello", with a tap to email or call, and emailed when a way to reach
  them is left.
- **Prices.** Every app has a starting price until the console sets its own —
  ₱1 for now, while payments are tried; the launch prices are written beside
  them in `lib/apps.js`. Pricing on the front door switches between monthly
  and yearly, and says the first month is free.
- **`/qr`**, Ekkly's QR code for ekkly.online in the mark's four colours,
  with the address under it or on its own, to download as PNG or SVG.
  `brand/ekkly/build-qr.mjs` makes it and checks it scans.

### Changed

- **The assistant is EKRIS** — Ekklesia Knowledge Retrieval & Intelligence
  System — everywhere it was Klysia or "AI assist", the app included.
- **What's inside** is laid out like a phone's home screen: an icon and a name
  for each app, lighting up as the section scrolls into view. Tapping one shows
  what it does for a church in a line and three wins, with its price and a
  button that adds it to the plan below. One screen tall on a desktop.
- **The front door reads as one piece.** Every section heading shares one type
  scale; "Why churches choose it" is gone; app descriptions are a few words
  each; the tour shows sample churches with logos of their own; sections light
  as they are scrolled past rather than fading in.
- **Colours arrive with the page.** A church's or the platform's colours, and
  dark mode, are remembered and applied before anything is drawn, so a page no
  longer opens in the built-in blue and changes a second later.
- **The page behind a popup or drawer holds still**, everywhere — including
  the chat on a phone, a minute's drawers and the Bible's picker.
- On a phone the chat fills the screen above the keyboard, never pops the
  keyboard up by itself, and its fields no longer make iOS zoom in.
- The What's new window shows only in a church's app, not on the front door.
- `npm run dev` reloads what an API route imports from `lib/` when it
  changes, instead of serving the version it loaded first.

### Removed

- "Curious? Type your church's name." from the hero, and with it the names
  tried: their card and count in Console → Front door, and the visitor id the
  page kept for them. The cookie question now asks only to count visits.
  Names already stored in `frontDoorTries` are no longer read.

## [0.24.1] — 2026-09-15

The front door starts counting, with the visitor's permission.

### Added

- **Console → Front door.** Visits, names tried and calls to action pressed
  for the last 30 days, and the list of church names visitors typed into the
  hero — each one a church that got as far as wondering what its address would
  look like. The names are kept once the visitor stops typing, so a name is one
  row and not one per keystroke.
- **A question before any of that.** The front door asks before it counts
  anything, says exactly what it keeps, and takes no for an answer: refuse and
  nothing is ever sent. The answer is remembered on that device, along with a
  random id that exists only so the same person typing the same name twice is
  one row. Nothing follows anyone to another site.
- `frontDoorDays` and `frontDoorTries`, written only by `/api/platform` — its
  first action that anyone at all may call, and deliberately narrow: three
  kinds of signal, short fields, and row ids worked out from what was sent
  rather than a new document each time.

## [0.24.0] — 2026-09-15

The app becomes Ekkly, and its front door becomes a demonstration. Until now
the product wore UEC's name, logo and teal wherever a church had not chosen its
own; it now starts as Ekkly, in Ekkly's blue, and UEC is a church like any
other. The front door shows what the app does by playing it rather than
describing it.

### Added

- **Ekkly's mark and wordmark.** `public/ekkly-mark.svg`, the four-pane window,
  with `AnimatedMark.vue` (the panes light in turn, with a glint across the
  glass) and `PlatformLogo.vue` (the mark plus whatever the console calls the
  platform). `index.html` lights the same window pane by pane while the app's
  code downloads, in plain SVG and CSS so it shows before anything has loaded.
- **A front door that plays the app.** The hero at `/` is a device running a
  short scene for each of the things Ekkly does — a church getting its own
  address and colour, Sunday's head count going in, a lineup and its reminders,
  Present putting lyrics, a Bible passage and a PowerPoint slide on the
  projector, minutes writing themselves, and Klysia answering from the church's
  records — every one of them first on a phone, then on a computer, then a last
  scene for the apps the tour did not reach. Built in
  `src/components/frontdoor/`; DESIGN.md describes how it fits together.
- **"Curious? Type your church's name."** in the hero. It sends nothing and
  claims nothing about whether the address is free: it shows the address that
  name would have, puts the name on the device in the tour, and carries it into
  the request form if the visitor takes it up.

### Changed

- **The built-in colour is Ekkly's blue** (`#1d64d8`, and `#5b9dff` on a dark
  page) rather than UEC's teal. A church that chose its own colours keeps them;
  a church that never did changes appearance.
- **Emails are drawn in the church's own accent** instead of one fixed blue,
  resolved the same way the app resolves it: the church's, then the platform's,
  then Ekkly's.
- **The front door follows the platform's colour.** The light behind the hero,
  the headline and the steps were fixed to the mark's four colours; they are
  tokens now, so re-colouring Ekkly in the console re-colours its front door.
- **UEC's brand lives in `brand/uec/`** with a note on how to put it back on
  UEC's own church, rather than sitting in `src/assets` as the app's default.
- The installed app's icons, its title and its theme colour are Ekkly's.
  (Unchanged: the manifest is still one for all churches — see TENANCY.md.)
- README describes the product instead of the Vue template it started from.

## [0.23.0] — 2026-09-14

A console for running the platform, and churches that pay only for what they
use. Everything a platform administrator did by hand — Firestore edits,
scripts, environment variables — now has a screen at `/platform`, and a church
can switch apps on and off to keep its bill down.

### Added
- **The platform console** at `/platform`, laid out like church Settings: church
  requests, churches, apps and prices, support requests, new church defaults,
  name and front door, colours, AI, platform admins, and an activity log of
  everything done from it. See "The platform console" in `TENANCY.md`.
- **A page for each church** (`/platform/churches/:id`): rename it, change its
  timezone, see its people, accounts and last activity, switch its apps on and
  off (and lock one off), set its billing, record payments, connect its own
  domains, and close or reopen it.
- **Apps a church pays for.** Every page belongs to an app with a monthly price
  (`lib/apps.js`). An app that is off disappears from the sidebar, bottom bar,
  home page, dashboard and Claude connector, and its routes redirect home;
  nothing in it is deleted. A church's administrators choose their apps under
  **Settings → Apps & plan**, which also shows the bill and what has been paid.
- **Billing, tracked.** A status, a paid-through date, an optional agreed price
  and a list of payments per church. Recording a payment moves the date on.
  Payment is still taken outside the app.
- **Support requests.** A church's administrators ask for a new app, a change,
  a fix, or send feedback from Settings; the platform answers with a status and
  a reply they see there.
- **Colours.** The platform chooses the accent every church starts with, and a
  church can choose its own under **Settings → Colours**, with a light and dark
  preview and a warning when text would be hard to read.
- **The platform's name and front-door wording** are edited in the console
  instead of set in `VITE_PLATFORM_NAME`, which is now only the fallback.
- **AI settings.** Which Claude model writes up minutes, looks up songs and lays
  out lyrics, and a switch that stops all AI calls at once. Each church's AI
  calls are counted per month.
- **Custom domains from the console.** Connecting one maps it to the church,
  authorises it for Google sign-in, adds it to the Vercel project when
  `VERCEL_API_TOKEN` and `VERCEL_PROJECT_ID` are set, and shows the DNS record
  the church has to add.
- **Platform admins from the console.** The first still comes from
  `scripts/make-platform-admin.mjs`; the last one cannot be removed.
- **New church defaults**: timezone, public page, starting apps, trial length,
  and starter ministries and tags, applied when a request is approved.
- `CLAUDE.md` and `DESIGN.md`: the rules the code depends on, and the house
  style every page follows.

### Changed
- **Breaking:** deploy `firestore.rules` with this release. It adds the
  platform's collections and makes each church's `subscription`, `payments` and
  `usage` readable but not writable from the app. Until it is deployed the app
  uses the built-in name and colours.
- AI features need both the platform's AI switch and the church's AI assist app.
  A church with no apps chosen yet has every app, AI included, as before.
- The sidebar, confirmation buttons and image cropper use the accent colour
  tokens instead of fixed hex values, so they follow a church's colours.
- Settings shows the platform's name and version at its foot instead of
  "UEC Church".

## [0.22.0] — 2026-09-14

One app for many churches. A single deployment now serves any number of
congregations, each at an address of its own (`uec.church.app`), each with its
own records, people and settings, and none able to see another's. Signing in
with Google no longer lets anyone in by itself: a church lets people in. See
`TENANCY.md` for how it fits together and how to set it up.

### Added
- **Churches.** The address decides which church a page is: `<id>.<root domain>`,
  or a domain a church brings (mapped in `domains`). Every record lives under
  `churches/{id}/`, and `src/api/firestore.js` places every read and write the
  app makes inside the current church — no service writes the prefix itself, so
  none can forget it. The API routes do the same through `lib/tenant.js`.
- **Asking for a church.** The platform's front door (`church.app`,
  `app.church.app`) is where a congregation's leader signs in and asks for one.
  Platform administrators approve at `/platform`, which creates the church in
  one transaction, makes the person who asked its first administrator, and adds
  the church's address to Firebase's authorised sign-in domains.
  `scripts/make-platform-admin.mjs` makes the first platform administrator.
- **Asking to join.** Somebody signed in but not in the church lands on
  `/join` and asks. Administrators let them in — or decline — from the top of
  Accounts, and the waiting page opens the app by itself the moment they do.
  Accounts can also remove somebody from the church.
- **A Claude connector link per church**, made by the church's administrator
  under Settings → Claude connector, with writing on or off. Only a hash of the
  token is kept; making a new link retires the old one.
- **`scripts/migrate-to-tenancy.mjs`** copies a single-church project into a
  church on the shared one — accounts with their uids, every collection,
  access for everyone who had it — without touching the original.
- **Testing on one address.** On localhost and `*.vercel.app`, `?church=<id>`
  picks the church for the tab and `?church=` opens the front door, with a small
  badge saying which is showing. Real addresses ignore it.

### Changed
- **Breaking:** Firestore's rules now require an access document in the church
  for every read and write under it, where any signed-in account could read and
  write everything before. Administrators are appointed by administrators.
  Deploy `firestore.rules` with this release.
- **Breaking:** the data layout moved from top-level collections to
  `churches/{id}/…`. A project from before this release has to be migrated.
- `/api/notify` now requires a signed-in member of the church it rings; it
  answered anyone before. The other routes that spent money or read the church
  (song lookup, YouTube search, minutes enhancement, lyrics, photo storage)
  moved from "any signed-in account" to "a member of this church".
- The daily email job runs for every open church in its own timezone, and links
  point at each church's own address.
- The Accounts refresh reads only the church's own accounts from Firebase Auth,
  no longer every account in the project.
- Photos are stored under a folder per church, and a church can only delete its
  own.
- The push worker takes the Firebase config from the environment instead of
  naming a project of its own.

### Removed
- **Breaking:** `MCP_TOKEN` is no longer how the connector is switched on. It
  still works, opening `MCP_CHURCH_ID`, so an existing connector survives the
  move; new links come from Settings.

## [0.21.0] — 2026-09-13

The backlog, cleared: twenty tickets off the To-do list in one go. Every change
made in the app is now written down with the name of whoever made it, worship
lineups grew into schedules for everyone who serves, and the pages that had
each drifted into their own colours and their own summary block were brought
back into one house style.

### Added
- **An audit log.** Every write the app makes — a person added, a task ticked,
  a Sunday called off — is committed in the same batch as an entry saying who
  made it, when, to what, and which fields were written. Same batch on purpose:
  a log written on a second round trip has a hole in it wherever a phone lost
  signal between the two. Administration → Audit log reads it back, grouped by
  day, with one search bar over names, places, verbs and field names. The
  connector's writes are logged too, as "Claude (MCP connector)". Nothing about
  it is optional: `vite.config.js` refuses to build if a file imports
  `firebase/firestore` around the wrapper that writes the entries.
- **`firestore.rules` in the repo.** What the rules should be once the log is
  live: everything else keeps the access it has, while an entry can only be
  written as yourself, is stamped by the server, and can never be edited or
  deleted. Deploy it by hand — the rules live in the console today.
- **Schedules, in place of worship lineups.** A Sunday is no longer just a song
  leader and a band: it lists everyone serving, with roles an administrator can
  add, rename, reorder and tie to a ministry so the right people are offered
  first. Songs stay where they were. Old lineups, links and permissions keep
  working, and `get_lineup` reports the roles as well.
- **Ministries and tags can carry a picture.** An icon from the app's own set,
  or a photograph — the choir's logo, the youth group's badge — chosen in
  Settings and shown wherever the chip appears.
- **An album for every gathering.** Past services and events have a gallery
  album waiting without anyone creating one. An album with no photographs is a
  single line to tap rather than a card with a placeholder in it.
- **Recurring events choose whether they appear on profiles.** Off unless asked
  for: fifty-two Sundays a year on every profile was the page's whole height.
- **A new person starts tagged First Timer**, which is what almost every new
  person is; the rare regular has the tag taken off instead.
- **Tickets can be edited.** Tapping a ticket's words on the To-do page opens it
  in the same drawer it was written in.

### Changed
- **Settings is a list of places rather than a strip of tabs.** Eight tabs
  scrolled sideways on a phone, so half of what Settings could do sat off the
  edge of the screen. Now every section is visible at once, grouped, each
  saying where it stands — "3 on the calendar", "2 requests waiting" — with the
  section in the URL so back, refresh and a shared link all work. Recurring
  events moved into a component of its own.
- **The Events page follows the People page**: slimmer headers, one accent
  colour, plain rows under sticky headings, and sheets and buttons that match.
- **The Gallery page follows it too**, with a full-screen photo viewer you
  swipe through.
- **Cancelled and postponed gatherings are red**, on the calendar, the
  dashboard and the attendance list, instead of the amber that read as a
  warning rather than an absence.
- **Summaries are gone from the top of People, Attendance, Accounts and
  Events.** What stays on Attendance is the part that asks for something: the
  gatherings still to record, and the people not seen in weeks.
- **Attendance is the app's colour.** Each row still carries its gathering's
  colour on a stripe and a badge; the turnout bars and figures no longer make a
  month of services a rainbow.
- **A person's attendance is a grid.** A row per gathering, a column per month,
  a small square per date — green for came, red for did not. A Sunday with an
  occasion on it, Grandparents' Day or Communion, sits on the Sunday service's
  row rather than starting one of its own. Tap a square for the date.
- **A profile says each thing once.** The tiles under the name repeated the
  sections below them and are gone; sex is the sign beside the name; the
  birthday is one line, with "in 5 days" added when it is close.
- **Exporting people asks what the sheet is for** — a contact list, birthdays,
  who serves, or everything — rather than thirteen columns to tick. Email and
  ministries are new columns, and it says Member or Attendee rather than Yes
  or No.
- **The add-person drawer lost its colours**, and the phone's account drawer
  has "Link my member record" back, which only the desktop menu had.

### Fixed
- **Recording someone the gathering leaves out now asks first.** A Sunday
  schooler found by search could be ticked into the service as well as their
  own register, counting them twice.
- **A gallery upload no longer replaces a chosen cover**, photograph downloads
  work again, and "New album" opens.

## [0.20.0] — 2026-09-13

The Bible arrives as somewhere to read, and a meeting's attendance stops being
kept in two places that disagreed.

### Added
- **A Bible reader.** `/bible` opens the Tagalog translation as a book to read
  rather than a verse to look up: a chapter of text, a way to the next one, and
  a picker and a search folded away until they are asked for. Both the reader
  and the Presentation page go through the same cached books, so a passage
  found in one is already loaded in the other.
- **It remembers where you were.** Bare `/bible` means "carry on", against the
  account rather than the device — a phone and a laptop agree about where you
  are up to, and the office tablet does not hand the last reader's place to the
  next one. The full form, `/bible/juan/3`, is what a reference shared with
  somebody else looks like.
- **Search that matches what was typed against what is printed.** Case, the
  accents this translation sets on a handful of words, and its curly quotes are
  all folded away, so "kaya't" typed with a straight apostrophe finds the verse.
  The scope is the reader's choice — this book is instant and offline, all
  sixty-six is five megabytes it asks for and reports progress through.
- **One date of a weekly service can be deleted.** Not the same answer as
  calling it off: calling off leaves the date on the calendar struck through,
  deleting takes it away, and the schedule carries on either way.
- **An attendance count can be deleted.** The gathering stays; what goes is the
  record of who was there, and it returns to the list ready to record again —
  which is also the way out of a count taken against the wrong Sunday.

### Fixed
- **A meeting whose register had been taken read "Not recorded".** Attendance
  for a meeting is marked on the minute as people arrive, and the Attendance
  page was separately writing its own document for the same meeting: two stores
  for one fact with no rule about which spoke for it. Meetings now live on their
  minute, everything else in the attendance collection, and one place decides
  which of the two a row comes from. A correction made on either screen reaches
  both.
- **A committee meeting was counted out of the whole church.** A meeting names
  its group as a tag *or* a ministry — a church files "Council" as one and
  "Ushers" as the other — and only the minute's own drawer knew that. The
  council's monthly meeting was landing on everyone else's record as an absence;
  it is now counted out of the nine people it is for, by the same rule on every
  screen.
- **A person's record had a hole in it exactly where the meetings were**, and
  a Sunday service marked "everyone except the kids" could still show against a
  child. Who a gathering was for is now asked of the event or schedule itself
  rather than of the tags copied down the day it was saved, so narrowing an
  event narrows last month's record with it.
- **The month's attendance figures left every meeting out.** "Recorded" meant
  "came from the attendance collection", which a meeting never does.

### Changed
- **A person's attendance history is grouped by month**, and their record leads
  with the few figures worth having — turnout, ministries, the next birthday.

## [0.19.0] — 2026-09-12

The minutes become a document you write in during the meeting, and a gathering
can be called off without vanishing.

### Added
- **A minute is a page now, not a drawer.** Opening one leaves the list and
  fills the screen — no top or bottom bar, the same as recording attendance.
  The agenda lives in a side drawer on a phone and the rail on a desktop, so
  the notes and the write-up get the height. The preview drawer that used to
  stand in front of the page is gone; it showed a shortened copy of the thing
  behind it.
- **Names and dates are found in the notes and marked.** "Joyce", "by Friday"
  — matched against the church's own roster and highlighted as they are typed,
  painted with the CSS Custom Highlight API so the caret, the undo stack and
  the phone keyboard's autocorrect are never touched.
- **Typing "@" offers the roster.** What it inserts is the person's plain name,
  not a tag: a minute the church files should not carry an app's typing
  shortcut.
- **A highlight can be told it is wrong.** Tapping one opens what it was taken
  for, and the ways to disagree — not a name after all, or a different person.
  Corrections are kept per minute, because "Mark" is a name in one meeting and
  a word in the next.
- **Comments to whoever writes the minutes up, which is Claude.** A correction
  from the person who was in the room survives "Write again" instead of being
  thrown away by it, and stays on the record afterwards as the reason the
  minute reads the way it does. Comments never appear in the minutes, the
  export or the printed copy.
- **The write-up arrives as it is written.** `/api/enhance` streams
  newline-delimited JSON, so the page shows the Discussion section filling in
  rather than a dimmed button. Two honest states: reading, then writing. No
  progress bar — the endpoint cannot say how long it has left.
- **Action Items become to-do items with a button.** Read back out of the
  table in the minute rather than from a separate structured reply, so the
  buttons can never disagree with the record above them, and every minute
  already filed works without being re-enhanced. Nothing is added
  automatically.
- **Attendance is edited from the minute itself**, saving as it is tapped.
  It could only be set in the editor drawer before the meeting — the one
  moment nobody knows who is coming.
- **Standing gatherings can keep minutes.** Tick it in Settings and the next
  occurrence shows on the Minutes list as "Not started"; opening it starts the
  record with that gathering's date, time, place and people already in.
  Nothing is written until somebody opens it, and there is no back-fill.
- **Calling a gathering off is its own action**, from the calendar or from the
  attendance list: cancelled, postponed, or simply not counted, with a reason.
- **A person's turnout is on their record** — the gatherings they were actually
  expected at, oldest on the left, with "not recorded" kept distinct from
  "absent".
- **The People list can be sorted seven ways**, and the sort decides the
  headings as well as the order: first name, last name, age, birthday,
  ministry, tag, recently added.
- **Swipe to turn the month** on the calendar, sideways or up and down — the
  same direction the desktop's scroll wheel already meant.

### Changed
- **The minutes prompts are written in plain English.** The headings are
  questions now — "What we talked about", "What we decided", "Who does what",
  "Money", "Please pray for", "Still open" — and the brief is a tired person
  reading it on a phone on a Tuesday night, not a board. Money and commitments
  are always tables, with a bold total.
- **A called-off gathering stays on the calendar**, struck through and
  labelled. It used to be filtered out, which meant cancelling the Sunday
  service made it silently disappear — and a service that vanishes without a
  word is how somebody drives to a locked building. Counted tiles still report
  only on what is happening.
- **`status` carries what happened to a gathering**, replacing a boolean that
  meant "hide this occurrence". `isCancelled` is still written alongside it,
  true for both cancelled and postponed, so the public site, the digest, the
  MCP tools and `lib/occurrences.js` stay correct without changing.
- **A person's record is a page too**, not a drawer — the same as songs and
  minutes. "Edit" from the list arrives as `?edit=1`, consumed once and dropped
  from the URL.
- **The arrangement of the apps follows the account**, in `userPrefs/{uid}`,
  rather than the device. An order already arranged on a device is carried up
  once, by the first account to sign in after the change.
- **The calendar is the default view on Events**, with the month list one tap
  away on the floating button.
- **Search is a mode on Minutes and Events**, opened from the floating button
  and cleared when closed — a bar you cannot see must not still be filtering.
  One box reaches the whole minute: the agenda, the notes and the write-up.
- **A minutes row says when, what, and how far it got**, instead of repeating
  the hall and the start time on every line.

### Fixed
- **Reverting notes looked like it did nothing at all.** Sixteen call sites
  used a `showToast` that was never defined, so each one threw a
  `ReferenceError` instead of showing a message — including the ones inside a
  `catch`, which then swallowed the error they were reporting.
- **A minute's legacy `content` field went to `v-html` untouched** whenever it
  held no "#", which is most of them. It goes through the renderer now.
- **Going back to a list lands where you left it.** Our lists scroll an inner
  box rather than the window, so the router had nothing to restore — and with
  every record now opening as a full page, checking three people in a row put
  you back at the top of the roll each time.
- **Deleting a weekly occurrence** was a delete wearing a different label:
  there is no document behind one, so it is called off instead.

## [0.18.0] — 2026-09-10

The connector learns to write. Still nothing in the app itself moves.

### Added
- **Twelve write tools on the MCP connector**, off unless `MCP_WRITE_TOOLS` is
  set: put someone on the roll and correct their record, add a gathering, move
  or cancel one, record a head count, raise a prayer concern and mark it
  answered, assign a task and tick it off, add a song, move people in and out
  of a small group, and write a line into the ledger.
- **Moving one Sunday without moving every Sunday.** A recurring service has no
  document behind it, so changing one saves a one-off override for that date —
  the same thing the calendar does when somebody edits an occurrence by hand.
  Asking twice amends that override rather than stacking a second one.
- **A refusal that can be acted on.** An invented ministry, event type or
  ledger category comes back with the real list attached, so the next attempt
  succeeds instead of guessing again.

### Fixed
- **Developer tickets were showing up as church work.** They share the `tasks`
  collection and the To-do page filters them out; the connector did not, so
  "what is outstanding" answered with somebody's bug list mixed in. Three of
  six tasks were not the church's.
- **The song tools described fields that do not exist.** They offered to search
  by artist and CCLI number and to filter by musical key, none of which a song
  record carries — filtering by key silently returned nothing at all. They now
  read what is really there, including the key each leader sings a song in.
- **A gathering's expected attendance came back as a list of numbers** where a
  count belonged, because that field is a head count on some records and a list
  of member ids on others.
- **The connector could answer from before its own last write.** Reads are
  cached for half a minute; adding a member and asking who is on the roll in
  the same breath gave the list from before the addition.

### Security
- Nothing the connector writes can delete a record: a gathering is cancelled, a
  task is ticked, a concern is marked answered — each with an undo in the app.
- Every write is signed "Claude (MCP connector)", so a record changed through a
  conversation can be told from one somebody typed.
- No write notifies anybody. The app raises a push when a person saves an event
  or a task; the tools deliberately stay quiet.
- Recording attendance twice is refused rather than silently doubling a month's
  figures; correcting one takes an explicit flag.

## [0.17.0] — 2026-09-10

The records learn to answer questions. Nothing in the app itself moves.

### Added
- **The church's records as an MCP connector**, at `/api/mcp`. Connect Claude
  to it and the congregation, the calendar, attendance, worship lineups, small
  groups, minutes, tasks and the ledger can be asked about in conversation
  instead of read page by page — "how has Sunday attendance been since June",
  "who has a birthday next month", "when did we agree the medical mission
  budget". Seventeen tools; fifteen of them only read.
- **A written account of it** in `MCP.md` — what each tool answers, how to
  generate a token, and how to add the connector to Claude.

### Changed
- The calendar is expanded for the connector by the same `collectOccurrences`
  the app's own calendar and the digest email use, so a cancelled or edited
  Sunday suppresses the generated one there too rather than appearing twice.

### Security
- **The endpoint is shut until `MCP_TOKEN` is set**, and refuses every request
  until it is. It reads with the Admin SDK, so Firestore's rules do not apply
  to it and that token is the whole of its protection — anyone holding the URL
  holds every record the church keeps.
- **Portraits and gallery photographs are never returned**, and contact numbers
  and home addresses are withheld unless a question actually asks for them.
- **The two tools that write** — adding an event, recording a prayer concern —
  are off unless `MCP_WRITE_TOOLS=true`. Read-only, the worst the connector can
  do is answer badly.

## [0.16.0] — 2026-09-09

Google is the only way in, the app can be installed and pulled to refresh, and
the church's logo learns to draw itself.

### Added
- **An offer to install.** Anyone still reading in a browser tab is shown how
  to put the app on their home screen. Chrome and friends get the real install
  dialog; iOS has no such API, so it gets Share → Add to Home Screen drawn out
  step by step. It never appears once installed, once dismissed, or over the
  projector.
- **Pull down to refresh**, with the church's own logo turning under the
  finger rather than the browser's bar. The platform gesture and the
  rubber-band glow are switched off across every scroller — a flick at the top
  of a bottom sheet used to reload the whole app.
- **The mark over the gap between pages.** Every screen is fetched on first
  visit, which on mobile data leaves the old page sitting there; the logo goes
  over that instead.
- **The logo as an animation.** A build script cuts two web-ready clips out of
  the master GIF — a full reveal for the landing page and sign-in, a short loop
  for everywhere else — at a fifth of its weight and with the black ends
  thrown away.
- **A photo deck on the public page**, swiped edge-on: the picture being
  looked at in the middle, its neighbours tipped back to either side, wrapping
  with no end to reach.
- **A birthday that knows whose it is.** On the morning of it, the public page
  greets the member by name instead of welcoming them, and drops confetti once
  — the first load of that day, not every load.

### Changed
- **Sign-in is a single button on a full-bleed photograph** of the room the
  church meets in, with the mark drawing itself in over it. The split-panel
  layout and its stack of fields are gone.
- **The centre of the bottom bar says where you are.** Pages opened from the
  app drawer light no tab, so the mark carries the name of the page instead of
  a blank space. The strip is taller to hold that line, and the app drawer now
  stops at four fifths of the screen so the page stays visible behind it.
- **The logo in the topbar is a link back to the public page**, while that
  page is published.
- **The bundled mark is trimmed** of the transparent margin it was drawn
  against, so it sits the same size on screen at smaller numbers.
- **The Events dock on the public page is a flat calendar** with the word
  under it, rather than a block drawn in perspective — and it no longer
  vanishes on a quiet fortnight, which read as a page that had failed to load.

### Fixed
- **Anything opened over the page holds the page still.** Drawers and modals
  let the page scroll on underneath them, and on a phone they ate the flick
  meant for the sheet's own list.
- **Google sign-in works in the app installed to an iPhone home screen.** It
  could not before — the button simply span forever. Needs two Firebase and
  Google Cloud console changes and a flag; see README.

### Removed
- **Email and password sign-in, and the sign-up page. Breaking.** One provider
  means one account per person, no password for a congregation to lose and
  nothing to reset. Accounts made the old way still exist and still show as
  "Email & password" on the Accounts page, but there is no door for them here
  any more. `/register` redirects to `/login`. Email/Password must also be
  switched off in the Firebase console, or the REST API still accepts it.

## [0.15.0] — 2026-09-09

The public page becomes the church's own, in Tagalog, and every photograph in
the app moves out of the database and onto a CDN.

### Added
- **A landing page written for the congregation, not for a template.** Warm
  paper, a serif, an arched window instead of a full-bleed photograph, and
  Tagalog throughout — the greeting rolls through the names somebody at the
  door would use (ate, kuya, nanay, lolo), or the member's own name once they
  have signed in. Dates stay in English, being read off a calendar.
- **Punla, Puno, Prutas as a section of its own**, drawn with the church's own
  poster artwork behind it. The rail walks itself through the three stages and
  hands over the moment somebody taps one.
- **A floating Upcoming dock.** What is coming up used to sit inline under the
  hero, in the middle of the one paragraph a stranger reads. It waits in the
  corner instead, counts what has not been seen, leans out with a reminder now
  and then, and opens into a focused sheet revealed by a circle growing out of
  the icon. The count goes quiet once it has been opened and returns only when
  something new appears.
- **Birthdays on the public page, off by default.** Only the name somebody is
  called by and the day — never a surname, never the year, so never an age —
  and only once an administrator turns it on under Settings → Public page.
  A member's photograph appears beside theirs when they have one.
- **Nearly all of the public page is editable.** The verse, the vision and
  mission, the discipleship stages, the closing invitation and the list of
  names the greeting rolls through all moved into Settings → Public page.

### Changed
- **Photographs live in Vercel Blob, not in Firestore.** Every image the app
  stores — gallery photographs, member portraits, the church logo, the hero,
  small-group covers and session photos — went in as base64 inside a document,
  which capped each one at the 1 MiB a document holds, inflated it by a third,
  and put a Firestore read and a decode in front of every view. A cold gallery
  photograph took two seconds to arrive; from the CDN it takes 124–517 ms. The
  existing gallery was migrated; the other images were cleared at the church's
  request and want re-uploading.
- **Deleting an album now deletes its photographs**, in Firestore and in
  storage. It used to delete only the album, leaving every photograph behind
  for good.
- **Vision and mission read as two statements** rather than cards to turn over,
  and sit after the photographs, where what the church says about itself lands
  better.
- The church is UECPCOM, with Canubing II beneath it.

### Fixed
- **An album deleted from the gallery kept appearing on the public page.** The
  payload allowed an hour of stale serving at the edge, so the old list was
  handed out long after the change — and no amount of clearing a browser
  touches a cache that lives in Singapore. The page is no longer cached.
- **Albums that shared a calendar event collapsed into one tile**, leaving the
  others unreachable — and so undeletable. Three albums named "test" were
  showing as one.
- **A member's photograph was racing its own upload.** The cropper was bound
  twice, so the raw base64 was written to the record alongside the upload and
  won whenever the upload failed.
- The close button on the Upcoming sheet did nothing: the dock's wrapper was
  claiming clicks across an invisible box that covered it.
- Service times on a phone each began wherever their name happened to end.
- Editing a file under `api/` no longer leaves `npm run dev` serving the
  version it first imported.

### Removed
- **Every capability check, temporarily.** Roles come from a member record's
  ministry tags and most accounts are not linked to one yet, so the real rules
  lock out the people setting the church up. `OPEN_ACCESS` in
  `src/composables/usePermissions.js` turns them back on in one word. This does
  not open anything to the public — signing in is still required, and the
  Firestore rules are untouched.

## [0.14.0] — 2026-09-07

The navigation stops being someone else's guess, and a person's record stops
being the add form worn backwards.

### Added
- **The app drawer is draggable, and the first four become the bottom bar.**
  `PRIMARY_PATHS` was one hardcoded guess about what every church does most.
  The order is now whatever the person dragged, alphabetical until they do,
  kept per device in `localStorage` by `src/composables/useAppOrder.js` — so
  the dock holds the apps they actually use without anyone configuring a dock.
  Stored as paths, not indexes: a path survives a page being renamed, added or
  removed.
- **`holdDelay` and `reorder` on `useDragReorder`.** On a tile a tap opens the
  app and a drag rearranges it, and only time tells them apart — hold still
  for 350ms and it is a drag. `reorder` lets a drop that touches the dock swap
  rather than insert, because inserting the tenth app into the second slot
  pushes second into third, third into fourth and knocks the fourth off the bar
  entirely.
- **`src/components/nav/AppTile.vue`** — the drawer draws a tile in three
  places now, and three copies of a tile is how the two navs drifted apart in
  the first place.
- **`src/composables/useSwipeDismiss.js`** — a sheet swipes down, an edge
  drawer swipes right, and the whole panel is the target. A gesture you can
  only start from a 40px header is one most people never find.
- **`src/composables/useNotificationFeed.js`** — one reference-counted
  subscription, with the permission gate and the last-seen mark in one place.
  The feed lived in `Topbar.vue` while the bell was its only reader; the people
  drawer shows the same history now.
- **The people rail doubles as the account drawer on a phone** — who you are,
  your profile, the theme, sign out, alongside who else is online.
- **`missingMemberFields`** — the same gaps as `missingMemberDetails`, keyed
  rather than phrased, for the record itself where there is room to name each.
- **`short` labels in `navigation.js`** for the bottom bar, where a tab is
  about 65px and "Prayer Concerns" would be cut off, plus artwork for To-do,
  Accounts and Settings.

### Changed
- **A person's record reads as a record.** Facts are grouped in plain language
  — "12 March 1990 · 35 · Female · Single" is one fact and belongs on one line
  — with one Edit button for the whole thing. The two-column grid of boxed
  rows, each with its own hover pencil, was the add form's shape borrowed for
  reading: a screen and a half to say very little, asking which field you meant
  before you had decided you were editing anything.
- **`/members/:id` is a focus route.** One record is a task, and the chrome
  around it cost a topbar and a bottom bar's worth of a phone screen. The page
  carries its own way back.
- **The attention badge counts instead of pointing.** Naming every gap turned
  the roster into a wall of amber sentences; a bare icon said nothing on a
  phone, where no hover reveals a tooltip. The record names which.
- **Search on People is a mode, not furniture** — opened from the plus button,
  focused on open, Escape closes, and closing clears the query, because a bar
  you cannot see must not still be filtering the list. The summary tiles hide
  too, remembered per device.
- **The email digest switch comes off the bell.** `api/email.js` has always
  treated the digest as opt-out, so an account that touches no setting already
  gets one. A switch that only ever turned off the default made it look like a
  subscription.
- The last "member" labels — add drawer, export dialog, drawer headings — now
  read "person", finishing the vocabulary change.

### Fixed
- **An installed app is no longer left on an old build.** `sw.js`, the shell
  and the manifest are served `must-revalidate` and the hashed assets
  `immutable`; a phone holding a cached service worker could go on serving a
  build from weeks ago, which is why a reported bug and the code in `main` kept
  disagreeing.
- **`InlineEditField` no longer renders every field in edit mode on its first
  pass.** `fieldId` is only assigned on mount and `activeEditId` starts null
  too, so a bare equality check matched before there was an id to tell them
  apart.

### Removed
- **Address is no longer a missing detail.** The church does not need one to do
  anything for the person, and flagging it made most of the roster look
  incomplete over something nobody was going to chase. Still on the record for
  anyone who wants to fill it in.

## [0.13.0] — 2026-09-07

Special Sundays stop arriving on the calendar twice.

### Added
- **Occasions can be pinned to a date.** An occasion marks the service its
  schedule already generates — communion on the first Sunday is the Sunday
  service, not a second thing at the same hour — but it could only be written
  as a week-of-month ordinal. Half the church calendar is not cyclical:
  Christmas, the anniversary, the Sunday Grandparents Day or Teacher's Day or
  Pastor's Appreciation is being kept on. None of those is "the fourth Sunday"
  in a way that survives to next year, so an occasion now also carries `dates`,
  matched against the day outright. Either rule will do, or both.
- **The occasion editor checks the weekday as you type.** Christmas Day 2026 is
  a Friday: a Friday saved against a Sunday service would mark nothing and only
  be noticed in December. The field says the date misses and offers the nearest
  day the schedule does meet.
- **`scheduleFallsOn`** in `lib/occurrences.js`, which the editor uses for that
  check. It answers whether a schedule generates an occurrence on a given date,
  weekday and week-of-month together.

### Changed
- The Occasions help text in Settings names the two ways to say when, and says
  plainly that there is still one calendar entry and one attendance sheet.

### Notes
Three mechanisms now overlap, and which one is right depends on what the
special Sunday actually is:

- It only changes **what the service is called or what happens inside it** —
  greeting the grandparents, honouring the pastor: an **occasion**. One entry,
  titled `Sunday Service · Pastor's Appreciation`. Attendance is unaffected,
  because the occurrence id does not change.
- That one week **moves or is off** — different time, different venue,
  cancelled: **edit or cancel the occurrence**, which writes an override
  replacing the generated entry. Still one entry.
- It is a **separate gathering** — a Christmas Eve service, a party on the
  Saturday: **add an event**. Two entries, correctly, with their own
  attendance.

A dated occasion belongs to the year it names; the editor shows the year on
each chip for that reason. `useRecurringEvents` expands the current year only,
so next year's Christmas Sunday is set next year — a `MM-DD` repeat would drift
onto weekdays and silently stop marking anything.

## [0.12.0] — 2026-09-06

Finances returns, rebuilt around a cash book rather than the transaction list
that came out in 0.7.0.

### Added
- **A Finances page at `/finances`**, behind a new `finances` capability, with
  the `finances.view` permission area alongside the rest.
- **A month at a time, as a book.** Entries carry a running balance rather than
  standing alone, so the question a treasurer actually asks — what was in hand
  on the 14th — is answered by reading down the column.
- **Two accounts, Cash on Hand and Bank.** A transfer moves between them and is
  neither income nor expense: the two halves cancel, because the church is no
  richer for having moved its own money into the bank.
- **Opening balances**, dated. Entries before that date are pre-history and are
  not counted twice — the opening figure already is their sum.
- **A statement for the month**, rolled up by the chart of accounts, with
  export. Groups with nothing in them are left off: an empty line on a
  statement is noise, not information.

### Changed
- `HOME` and the navigation gain Finances; the sidebar, bottom bar and
  catalogue pick it up from `src/data/navigation.js` without further wiring.

## [0.11.0] — 2026-09-06

Every page in the app gathered onto one screen, and one list behind the three
places that navigate to them.

### Added
- **A catalogue at `/home`**, and it is where signing in now lands. Each page
  is a tile with a plain sentence saying what you would open it for — a grid of
  names would tell you nothing the sidebar does not.
- **`src/data/navigation.js`** — the sidebar, the bottom bar and the catalogue
  read their items from here. They each kept their own copy before, and the
  copies drifted: Presentation was in the sidebar and missing from the bottom
  bar, so on a phone the tech team could not reach the projector from the
  navigation at all.
- **Painted icons** for thirteen of the pages, drawn in the church's red and
  blue. Anything without artwork still falls back to its line icon, so a page
  added tomorrow needs no drawing before it can appear.

### Changed
- **The bottom bar's centre button opens the app drawer** and wears the church
  logo rather than a grid glyph. It is the one thing on the strip that does not
  look like a tab, which is the point: it opens a chooser rather than going
  somewhere. The drawer lists the whole catalogue, including the four tabs
  already on the bar — a dock does not hide the apps that are in it.
- The sidebar's logo is now the way back to the catalogue. The catalogue is not
  in the nav list itself, because it would then have to list itself.
- `HOME` is `/home` rather than `/dashboard`, and carries no capability on
  purpose: every "denied" redirect lands there, so a page that could itself be
  denied would bounce forever.

### Removed
- The dark-mode twin of the presentation icon, and the `artFor` helper that
  chose between an icon and its twin. The new artwork carries its own red and
  blue and holds up on a light page and a dark one, so no icon needs a variant.

## [0.10.0] — 2026-09-05

A backlog for the app itself — what is broken, what is wanted, and who is on
it — kept apart from the church's own to-do list.

### Added
- **A To-do page at `/todo`**, administrators only. Tickets are filed as a Bug,
  a Feature or a Chore: the same three words the commit messages already use,
  so a ticket and the commit that closes it are filed alike.
- **A ticket is moved rather than ticked.** Start takes it and begins, Pause
  keeps it yours while you are elsewhere, Stop puts it back for anyone, Done
  closes it. "Not right now" and "no longer mine" are different facts, and a
  checkbox could express neither.
- **The order is the priority.** The list is dragged rather than labelled —
  there is no urgent/high/normal — so second is second rather than "also high".
  The grip appears only on the unfiltered list, because reordering three rows a
  filter happens to show says nothing about where they sit among the rest.
- Kind pills, and a search reaching state, assignee and kind, so "paused" or a
  person's name narrows the list.

### Changed
- Tickets ride in the `tasks` collection under `scope: 'dev'` rather than a
  collection of their own. A new collection needs a Firestore rule written by
  hand before its first write lands, and that is a trip nobody should make to
  file a bug against their own app. Both subscriptions filter on the marker, so
  neither list shows the other's rows.
- `build-ui-icons.mjs` now also resolves Phosphor's fill weight, for any name
  ending `Fill`. A stop button is a filled square; the outlined one reads as an
  empty box.

## [0.9.3] — 2026-09-04

### Removed
- **"Notes for the team" on a service.** The textarea in the drawer, the block
  on the panel, and `notes` on the service itself. A Sunday having notes no
  longer counts towards it being planned.
- The per-song note — "opener", "key change on last chorus" — is untouched;
  that one belongs to a song in the order, not to the service.

## [0.9.2] — 2026-09-04

### Changed
- **Editing is back in a drawer.** In-place editing put three pickers and a
  dozen inputs inside a panel meant to be read. The focused service is now a
  display panel with one Edit button; the drawer opens over it with room for
  the song picker and the member search, and closes again.
- Autosave goes with it — the drawer saves on Save, as it did before.
- The panel reads better for it: leader, band, the order with keys, notes, each
  under its own heading, and the "You're leading" summary still on top.

### Kept
- The focus-plus-rows month, one permission, and the worship-ministry band
  filter are all unchanged.

## [0.9.1] — 2026-09-04

### Fixed
- **The service panel rendered no controls at all** — no Add songs, no Add to
  band, nothing, for anyone including administrators. Its immediate watcher ran
  during setup and reset five refs that were declared below it, so the whole
  setup threw in their temporal dead zone. The refs now come first. Nothing to
  do with permissions, which were working the whole time.

## [0.9.0] — 2026-09-04

Lineups goes back to one permission. Leading a Sunday is a view, not a rank.

### Changed
- **One gate for the whole page.** Anyone granted Worship lineups in Settings
  edits all of it — who leads, who is on the band, and which songs they use.
  Administrators bypass the check as they always did. The two-tier split from
  0.8.0, where only a Sunday's named leader could touch its songs, is gone.
- **Leading this week changes what you see, not what you may do.** Your service
  opens first, carries a "You're leading" badge, and gains a summary line: how
  many songs, who you are playing with by name, and what is still unsettled —
  "no band yet", or "Ready to go".
- A draft month is again visible only to those who can plan it.

### Removed
- `canEditRoster` / `canEditSongs` and the merge-on-save that existed to stop
  one tier overwriting the other. A single `canEdit` replaces both.

## [0.8.3] — 2026-09-04

Lineups rebuilt around one service at a time.

### Changed
- **One service is open, the rest are a line each.** The page was a scrolling
  stack of fully expanded Sunday cards — leader, theme, five songs with keys, a
  band of ten, a note — so both the head and a leader scrolled past three
  irrelevant services to reach the one they came for. The service you came for
  opens by itself: the next one you are leading, else simply the next one.
- **Planning happens in place and saves itself.** The full-screen drawer is
  gone; so is the Save button. Editing no longer covers up the month you are
  planning against.
- **Past services fold away.** Mid-month they were costing half the scroll for
  Sundays nobody can change.
- **The roster is a line you can open**, not two wrapped rows of a dozen chips
  on every visit. The month line itself now reads "3 of 4 planned · 2 still
  need a leader", or "· you're leading 2".
- Compact rows say leader, song count, band size and theme, and flag a missing
  leader — to the head, who can act on it.

### Removed
- `LineupSundayCard.vue` and `SundayEditorDrawer.vue`, replaced by
  `LineupServicePanel.vue` and `LineupServiceRow.vue`.

## [0.8.2] — 2026-09-04

### Changed
- **The band picker offers the worship ministries, not the congregation.** Song
  Leader and Instrumentalist — which between them are the band — instead of
  every member of the church. Filtered on `ministries`, never `tags`, for the
  reason already recorded on `songLeadersFrom`: tags are free text, and reading
  them would let a label spell its way onto the band.
- The picker says which list it is showing and keeps a "Show all members" way
  out for a visiting musician or a church that names these jobs differently.
  If nobody is rostered in a worship ministry at all it lists everyone with a
  note saying so, rather than offering an empty list.

## [0.8.1] — 2026-09-04

### Removed
- **Month notes.** The whole-month notes box, its save button and `setNotes`
  are gone, and `notes` is no longer part of the month's shape. Per-service
  "Notes for the team" is untouched — that is the one attached to a Sunday
  someone is actually playing.

## [0.8.0] — 2026-09-04

Lineups now has two people in mind instead of one: the worship ministry head
who staffs a service, and the leader who then plans its songs.

### Added
- **Being named a Sunday's leader grants editing it.** A song leader can plan
  her own service's songs, theme and notes without the run of the month — no
  `lineups.manage` needed. She sees the band she is playing with, read-only,
  and the leader field that put her there.
- She can also open the month while it is still a draft, which is how the
  sequence works: the head staffs the month, the leaders fill in songs, and
  only then is it published. Everyone else still sees "Not published yet".
- **Role-aware prompts.** A card says "Tap to assign a leader and band" to the
  head and "Tap to choose your songs" to the leader, and carries a "You're
  leading" badge on the viewer's own services. The month summary says
  "2 still need a leader" to the head and "You're leading 2 services this
  month" to a leader.

### Changed
- A leader's save writes back only songs, theme and notes, merged onto what is
  stored at that moment, so it cannot overwrite a band the head reassigned
  while her drawer sat open.
- Clearing a service stays with the head: it wipes the leader and band too.

### Removed
- **"Add another service date".** The month is the calendar's Sundays. Any
  off-Sunday date already stored is still shown and still editable — the page
  simply no longer offers a way to add one. Drops `addServiceDate`.

## [0.7.4] — 2026-09-04

The band half of a lineup, and a shorter road from a missing song to YouTube.

### Changed
- **Lineups shows the band by name.** A Sunday card used to reduce the players
  to four 20px avatars and a "+2" — it told you a lineup had people in it
  without telling you who. They are now named chips under a Band heading, with
  "No band assigned yet" when the roster is still empty, and the songs above
  them got a heading of their own so the card reads as the two things a lineup
  actually is.
- **The month summary counts playing as well as leading.** Leading and On the
  band are listed apart, because four Sundays on the drums is not four Sundays
  out front, and the drummer playing every week is what a planner needs to see
  before publishing. Adds `bandLoad` alongside `leaderLoad`.
- **Search YouTube now sits next to Clear filters** when a song search comes up
  empty. The offer already existed but was stranded below a screenful of empty
  state; the songbook not having a song is the usual reason to reach for
  YouTube, so the two moves belong together. Listed first, since the song
  usually exists and simply is not saved yet.

## [0.7.3] — 2026-09-04

Choosing a service became a list instead of a column.

### Added
- **A services list at `/present`** — the next service as a card of its own,
  then what is coming up, then past services. Each row says how many songs the
  lineup holds and whether a run sheet has been prepared or the Sunday is still
  following the lineup alone.
- `subscribeToServicePlans` — the whole plans collection, so the list can say
  which Sundays are prepared.

### Changed
- **The presenter's service sidebar is gone.** A church runs one service a
  week; nobody switches mid-Sunday, and the column cost space the run sheet
  wanted. The presenter is now about one service, named in its header, reached
  from the list at `/present/<date>`.

## [0.7.2] — 2026-09-04

Presentation became a place of its own, and the run sheet stopped needing to be
saved.

### Added
- **Presentation in the sidebar**, next to Lineups. The tech team goes straight
  there on a Sunday instead of reaching it through the worship team's page.
- **Its own services sidebar** inside the page, listing every Sunday with a
  lineup and its song count — a column on the booth laptop, a scrolling strip
  on a phone. Replaces the date dropdown that was competing for space in the
  header with the controls needed mid-service.
- The chosen service now lives in the URL, so a refresh in the booth comes back
  to the same Sunday and a link can name one.

### Changed
- **The run sheet saves itself.** Adding a reading, removing an item or
  reordering the service persists on its own after a moment; the Save button is
  gone. A Sunday morning is no time to remember to press it, and forgetting it
  lost the work on the next reload.
- **Songs are inherited from the lineup rather than snapshotted from it.** The
  run sheet used to be seeded once and then go its own way, so a song the
  worship team added on the Saturday never reached the booth. Now inherited
  songs arrive when the lineup gains them and leave when it drops them, while
  readings, notices, videos and any song the tech team added themselves stay
  exactly where they were put.
- The plan subscription is now released when the page closes.

## [0.7.1] — 2026-09-04

Scripture on the wall. A reading is now found rather than typed: the operator
gives a reference and the verses come out of the translation.

### Added
- **Bible readings in the run sheet.** The scripture item type, which already
  existed, now takes a reference instead of pasted text. `Juan 3:16`,
  `jn 3.16`, `1 Cor 13`, `Mga Awit 23`, `Gen 1:1-2:3` all resolve; an
  ambiguous abbreviation is refused by name rather than guessed at.
- The translation ships as static JSON in `public/bible/MBBTAG/`, one file per
  book, fetched on demand (2-89 KB gzipped) and cache-first thereafter, so a
  service whose passages have been looked up once projects with the wifi down.
- Verses break into slides a whole verse at a time and never mid-sentence, six
  lines of forty characters, with the reference captioned under the words on
  every slide of a reading.
- `npm run sync:bible` turns a scrape in `data/bible/` into the shipped JSON
  and the generated book table.

## [0.7.0] — 2026-09-04

The worship-and-work release: songs became a real module with a projector
attached, and the church's to-do list moved into the app. Finances came out.

### Added
- **Songs**: full-screen song editor (`SongDetails`), AI-assisted song lookup
  and lyric-structure parsing (`/api/song-lookup`, `/api/lyrics-structure`),
  YouTube search (`/api/youtube-search`).
- **Presentation**: `Present` (the tech booth, keyed by service date) and
  `PresentOutput` — a chrome-free second-screen window for the congregation.
- **Tasks**: a module of its own — list, quick add, drawer, toolbar, filters.
- **Public site**: `/api/public` plus `publicSiteService`, so the public page
  serves real church data instead of falling back to built-in defaults.
- **Service plans**: `servicePlansService`, for running a service in order.
- **Audience targeting**: `AudiencePicker`, `lib/audience.js`, age bands, and
  bulk ministry assignment (`BulkAssignSheet`, `MemberBandHeader`).
- Shared `batchWrite` helper, detail-aware search util, drag-reorder composable.
- Bible scraper (`scripts/scrape_bible.py`) for a future scripture feature. Its
  189 MB of output is gitignored — publisher-copyrighted text.

### Changed
- API handlers are served during `npm run dev` by a Vite middleware plugin, so
  the public page and song search work locally. `/api/notify` and `/api/email`
  stay Vercel-only on purpose: a dev session must not ring every phone.
- Members, events, attendance and lineups reworked around shared composables.

### Removed
- **Finances** — views, ledger, transactions, opening balances, statement
  reports, audit, export and chart. **Breaking**: `finances.*` capabilities and
  the `/finances` routes are gone.

## [0.6.0] — 2026-08-30 (`461345a`)
Finances rework and recurring schedules. Ministry tags admin, public landing
page admin, email digests (opt-out by default), Phosphor icon pipeline,
member/event/attendance composables, `jose` pinned to v5 so `firebase-admin`
loads on Vercel.

## [0.5.0] — 2026-08-12 (`3523341`)
Login and registration on Firebase auth. Navigation and calendar reworked,
sidebar minimize, themed scrollbars, accessibility passes across views.

## [0.4.0] — 2026-07-19 (`abbb50d`)
The app became installable: PWA support, FCM push notifications, deploy
tooling, notification history with an unread badge, high-urgency webpush with a
vibration pattern, and a live database dashboard on Home.

## [0.3.0] — 2026-07-16 (`8ca1572`)
Mobile-first pass — bottom bar, detail drawers, `useMediaQuery`, a shared
`SearchBar`, and primary-color variables in place of hard-coded classes.

## [0.2.0] — 2026-04-05 (`a77bd8e`)
Toasts, the calendar view and its date composable, the gallery module on
Firestore, and the first finance and presence modules with sidebar navigation.

## [0.1.0] — 2026-01-24 (`0b5a5c9`)
First working app: members, attendance and minutes on Firebase, deployed to
Vercel, with dark mode and themed transitions.
