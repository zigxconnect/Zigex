# Changelog

What changed for students in each release. Newest first. Versions follow [semantic versioning](https://semver.org): patch for fixes, minor for new features, major for breaking changes.

New changes go under a top section `## Unreleased`. Releasing (GitHub Actions → Release) turns it into the version and date; see [docs/setup/deploy.md](./docs/setup/deploy.md).

## 1.17.0 (2026-12-17)

- **Zigex app:** students can sign in to the Zigex mobile app with Google (or email) through the website.
- **Français :** pages fit phone screens in French: long words no longer split in big headings, and short lines no longer break into columns.
- **Opportunities:** the type and closing-date labels on a card no longer overlap on small phones.

## 1.16.1 (2026-12-17)

- **Applications:** very long answers no longer stop an internship application from sending.
- **Emails:** companies are now emailed when a student applies to their internship (Zigex sends it); program and event emails are unchanged.

## 1.16.0 (2026-12-17)

- **Français :** switch the site between English and French with the EN | FR button at the top of every page. Your choice is remembered.
- **Colours:** every blue on the site, and in Zigex emails, now matches the Zigex logo.

## 1.15.1 (2026-12-16)

- **Sign-up:** names that look like web addresses are refused.

## 1.15.0 (2026-12-11)

- **Opportunities:** a new look on the home page and the Opportunities page. Each card shows its flyer, its type and how many days are left to apply. Filter by type and the cards move into place; empty filters are hidden.

## 1.14.0 (2026-12-11)

- **New home page:** a bolder design that shows real opportunities first, the organisations with opportunities on Zigex, and what you can find, from internships and training to events and remote roles.

## 1.13.3 (2026-12-10)

- **Safer sign-up:** a quick Cloudflare check stops bots from creating accounts. Most students won't notice it; if Cloudflare is unsure, you tick a box. Names must use letters.
- **Students:** spam accounts no longer show in the student list.

## 1.13.2 (2026-12-08)

- Search engine settings updated.

## 1.13.1 (2026-12-07)

- Zigex links shared on WhatsApp and Facebook show a picture.

## 1.13.0 (2026-12-07)

- **Guides:** how to find an internship in Cameroon, and how companies can manage interns.
- **Profiles:** shared profile links that said "not found" open again.

## 1.12.3 (2026-12-07)

- Terms and Privacy name SEED Inc, which runs Zigex, again.

## 1.12.2 (2026-12-07)

- **Workspace:** see the names of the other interns in your department.
- **Supervisors:** if you supervise interns, "Supervisor dashboard" is in your menu.

## 1.12.1 (2026-12-07)

- **Check-in codes:** scan your supervisor's code, in Zigex or with your phone's camera, to check in.
- **For companies:** links to the company site work again.
- **Search:** Zigex is easier to find on Google, with pages for internships in Cameroon and Bamenda.

## 1.11.0 (2026-12-03)

- **Festive season (1 December – 6 January):** string lights across the top of Zigex, a Santa hat on the logo and on the app icon, and a seasonal greeting. On the feed, **Your 2026 on Zigex** shows your year in applications, with Share to send it to friends on WhatsApp.

## 1.10.3 (2026-11-24)

- **Opportunities:** a shared opportunity can now have several flyers. The page shows each one whole, with thumbnails to switch between them.

## 1.10.2 (2026-11-22)

- Fixes and small improvements.

## 1.10.1 (2026-11-22)

- **Zigex Pro with MTN Mobile Money:** pay 3,000 XAF for a month of Pro right in the app. Enter your MTN number, approve the request on your phone, and all your recommended opportunities open straight away. Email still works if you prefer.

## 1.9.0 (2026-11-17)

- Fixes and small improvements.

## 1.8.3 (2026-11-10)

- **Sign-up codes:** if your verification code can't be emailed, Zigex tells you straight away (with "Send a new code" and Google as options) instead of leaving you waiting. Signing in before verifying sends you a fresh code, once.

## 1.8.2 (2026-11-09)

- **Notifications repair themselves:** if a device's subscription stopped working, Zigex notices and renews it the next time the app opens, without asking.
- **"Send a test notification"** now tests this exact device and says where to look if nothing appears.

## 1.8.1 (2026-11-09)

- **Notifications keep working:** when a browser renews or drops a device's notifications, Zigex turns them back on in the background, without you opening the app. Devices that turned notifications on before 7 November switch to the new key automatically the next time Zigex opens.

## 1.8.0 (2026-11-09)

- **Install Zigex:** offered from the first visit on every phone and computer that can install it, and never again once it's installed. "Not now" asks again the next day.
- **Notifications reminder:** until your device receives Zigex notifications, a short bar at the top of the app says so, with Turn on. If they're blocked it explains how to allow them; on iPhone it shows how to install Zigex first, since iOS only allows notifications in the installed app.

## 1.7.4 (2026-11-08)

- **Pictures shown whole:** flyers are never cut off. On an opportunity's page the picture takes its own shape and size; on cards the whole flyer shows on a soft blurred background.
- **Shared opportunities** show their funding on cards ("Fully funded", "Paid") instead of "Free".

## 1.7.3 (2026-11-08)

- **Reminders:** "Not now" on "Install Zigex" or "Turn on notifications" now waits 3 days before asking again (was 2 weeks), until the app is installed and notifications are on.

## 1.7.2 (2026-11-08)

- **Recommended for you:** when recommendations can't be reached, the section stays out of the way instead of showing an error; "being prepared" and "no new matches" read clearly.

## 1.7.1 (2026-11-08)

- **Apply button:** opportunities run by other organisers just say "Apply" (it still opens their site).

## 1.7.0 (2026-11-08)

- **Everything in one place:** summits, foreign programs and fellowships Zigex shares now appear on Opportunities and the home page with everything else, under All and a Worldwide tab. More opportunities keeps its detailed filters.
- **Safer site:** browsers are told to use HTTPS only, and the site no longer announces the software it runs on.

## 1.6.0 (2026-11-08, not deployed; shipped in 1.7.0)

- **Readable addresses:** opportunities open at their name, like zigexconnect.com/feed/cern-short-term-internship-in-switzerland, instead of a long code. Old links and notifications still work and move to the new address.
- **Apply on the organiser's site:** when a company takes applications on its own website (an event's registration link, every outsourced opportunity), the button says so and opens that site. Zigex's own postings still use the in-app application.

## 1.5.1 (2026-11-08, not deployed; shipped in 1.6.0)

- **Found by your full name:** your profile in search results uses your full registered name (for example "Mazwewoh John Brindi"), so searching for it finds you.

## 1.5.0 (2026-11-08)

- **Your profile on Google:** public profiles can now be found by searching your name, with your school, course and skills. Profiles set to "Zigex members only" stay out of search results.
- **Profile links work again** for older accounts whose username has a space or capitals (zigexconnect.com/profile/John_Brindi).
- **More opportunities filters:** search, In Cameroon or Abroad, funding and type, with counts on each tab. Filters stay in the address, so you can share a filtered list.
- **Verified companies** show a solid blue verified badge next to their name.

## 1.4.0 (2026-11-08)

- **Turning on notifications** is quick, says "Notifications are on" and sends a test notification to your phone. If something is slow it tells you what to do instead of spinning. Settings has "Send a test notification".
- **Less data:** installing Zigex no longer downloads 9 MB of pictures up front; they load when you open the page that shows them.

## 1.3.0 (2026-11-08)

- **More opportunities:** summits, competitions, foreign programs and fellowships shared by Zigex, with Cameroon first. You apply on the organiser's site.
- **Images:** pictures that were stored with a private address now load, and any image that can't load is replaced instead of showing a broken icon.
- **Phones and tablets:** nothing pushes the screen sideways any more, even with very long names or titles, down to the smallest phones.

## 1.2.0 (2026-11-07)`. Releasing (GitHub Actions → Release) turns it into the version and date; see [docs/setup/deploy.md](./docs/setup/deploy.md).

## Unreleased

- **Personalized feed:** a redesigned feed with recommendations picked for your course and city.
- **Install the app:** phones get "Install Zigex on your phone", with the steps for iPhone.
- **Phone notifications:** Zigex now asks you to turn on notifications, and they come back by themselves after you sign out and in again or clear your browser data. New opportunities arrive straight away instead of waiting until the phone wakes up.

## 1.1.0 (2026-11-06)

- **Picked for you:** a second tab on Opportunities, next to **All on Zigex**. Every Monday, internships, hackathons, scholarships, jobs and events found on the web for students in your course and city, each with why it fits, its deadline or date, and a link to apply on the organiser's site. Kept apart from Zigex's own opportunities because you apply on another website and it doesn't appear in My applications. Needs `AI_SERVICE_API_KEY` on the server; without it, nothing changes.
- **Search your company's documents:** at the top of the **Learning** tab in the intern workspace, search the course notes, rules and guides your company shared, and get the exact passage with its document, page and section. Your own placement's documents only; limited to 15 searches a minute.
- **Profile:** fields Zigex can't store yet now say "Not saved yet" instead of "Saved"; removing a link, graduation year, GPA or cover photo is really sent; a field with a mistake says so instead of "All changes saved".
- **Shared profiles open for everyone:** companies and people without an account can open a student's profile link (kept out of Google). Phone, email, date of birth and GPA are never shown.
- **Apply again after withdrawing**, while the opportunity is open (needs the backend change; until then the app says so and keeps your answers). Withdrawing is possible while in review too, and the confirmation says you can apply again.
- **Deadlines:** the last day to apply shows "Last day" everywhere and stays open until midnight in Cameroon (the list used to say "Closed").
- **Workspace:** a failed connection shows "Try again" instead of "Your workspace opens when you're accepted"; the fee message says what the server said; a skipped day rating is no longer saved as 3/5.
- **Sign out** also stops this phone's notifications (for shared phones) and shows "Signing out…".
- **Course outline from your company:** Workspace → Learning shows the modules your company or tutor posts (week, description, links), with Zigex's general lessons as extras; on the program page their modules replace the built-in outline. Drafts no longer show.
- **Removed** old test and sample pages; old /internships and /events links open the opportunity on /feed.

## 1.1.0 (2026-10-12)

The first version to reach `zigexconnect.com` (1.0.0 was tagged but never deployed). On the development site since 9 October 2026; tested with the QA plan in `docs/qa/2026-10-12-student-app-qa.md`.

- **Intern workspace, redesigned around the working day:**
  - A **Today** panel with the day's three steps, check in, tasks and daily report, each with its state ("Checked in at 08:12") and its button. Before the first day it shows the start date and a **Test your camera** button; after the last day it shows *This internship has ended* with your totals and the logbook.
  - **Attendance** as a calendar of working days ("Week 2 of 5"): report sent, checked in, missed.
  - Tasks with due dates ("Due tomorrow", "2 days late"), links and files; reports you can open to see tasks, times and your supervisor's comment; updates; a learning path; payments only when there's a fee.
  - On phones: one column ordered by daily use, tabs that all fit on screen, full-width buttons.
- **Check-in scanner:** opens the camera with a viewfinder and says exactly what happened and what to do: camera blocked or missing, confirming your location, checked in, already checked in, wrong placement, or too far from the workplace. Scanning the poster with your phone's own camera works too.
- **Daily report:** plain questions with an example, your supervisor's tasks to add with one tap, "How was today?", and a draft kept on your phone until you send it.
- **Logbook and receipts:** a clean A4 logbook with every day's report, your totals and signature lines, readable on a phone and ready to print or save as PDF; payment receipts with a stable number.
- **Several or finished placements:** "Open workspace" opens the placement you clicked; "My workspace" opens the one running now; a list (Current, Starting soon, Finished) only when several run at once; "Switch placement" in the workspace.
- **Notifications:** new accounts no longer receive every old announcement ever sent.
- **Sharing:** links to opportunities show their own title, company, deadline, place and flyer in WhatsApp and other apps, instead of the home page's.
- **Search:** internships can appear in Google's job search; events and programs carry their dates; a sitemap lists every open opportunity.
- **App:** new icons for Android and iPhone home screens, a navy splash screen, shortcuts, screenshots in the install dialog, "Install the app" in Settings, and a new offline page.
- **Privacy Policy and Terms of Use:** rewritten in plain language, with sign-up confirming you're 18+ and agree to both.
- **Landing page:** a real open opportunity on the hero photo, open listings only, 500+ students, accurate FAQ answers, footer links and the right address (Mawa, Mile 6 Nkwen, Bamenda).
- **Fixes:** the camera was blocked on the whole site, so in-app check-in could never start; the workspace showed no company, description or dates for some placements; "My workspace" was missing from the menu for some accepted interns; the "Finish setting up your profile" banner is gone; programs open their public page for visitors; pinch-zoom works again. Also: success messages such as "Report sent" now appear; scanning the QR poster with your phone's camera while signed out checks you in after you sign in; "Back to Program Details" opens the program instead of a missing page; after withdrawing, the opportunity says so and offers "Apply again".
- **Security:** text written by companies and admins is cleaned before it's shown, and the logbook and receipts can no longer be broken or abused by what's typed into a report.
- **Behind the scenes:** a development site at `dev.zigexconnect.com` updated on every push; production only deploys a version that passed CI and ran on dev; every deploy is checked page by page (including that its scripts load) and rolls back by itself if broken.

## 1.0.0 (2026-10-07)

First stable release of the redesigned student app, fully on the new Zigex backend.

- **Explore and opportunities:** new opportunity cards with real images, filters that work on phones, a clear opportunity page, and a one-screen apply flow with saved drafts, an optional CV for internships, and plain-language errors.
- **Your profile:** simple Edit profile with autosave, photo cropping, cover image, a strength meter, and a proof-first public profile.
- **Applications and programs:** My applications with status and withdraw, redesigned Programs and Announcements.
- **Notifications:** a calm notifications page and bell that open the right page, and phone notifications you can turn on in Settings.
- **Account:** sign in and sign up with Google, Settings with password change and account deletion.
- **Reliability:** friendly screens when the network is slow or offline, page-shaped loading skeletons, faster pages and lighter images.
