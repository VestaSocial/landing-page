---
layout: layouts/page.njk
permalink: /privacy/
title: "Privacy Policy"
description: "How Vesta collects, uses, and protects your family's data — and the choices and rights you have."
updated: "17 December 2026"
---
Vesta helps families carry the mental load together — a shared calendar, tasks, household coordination, and reminders. Keeping your family's information private is central to how we build. This policy explains what we collect, why, who we share it with, where it's stored, and the choices and rights you have.

In this policy, "Vesta", "we", and "us" refer to the team that operates the Vesta app and the vesta.social website. If you have any questions, email us at [hello@vesta.social](mailto:hello@vesta.social).

## Information we collect

**Account and profile.** When you sign in with Google, we receive your Google account identifier, name, email address, and profile picture, and use them to create your Vesta account. We never see or store your Google password.

**Family and household information.** The people, households, and relationships you add — including "managed profiles" you create for family members (such as children) who don't have their own account. This can include names, roles, birthdays, and relationship labels you enter.

**Your schedule and tasks.** Events (titles, dates and times, locations, attendees, RSVPs), tasks (titles, due dates, assignees, completion status), any notes you add, and recurring-event rules. For an event that is for a child, whether a grown-up needs to take or collect them, and, when an adult records it, who is taking them or that they are fine on their own.

**Household budget.** If you use the budget feature, the income, expenses, savings goals, and allowances you record.

**Notifications and devices.** Your notification preferences, the in-app notifications we generate for you, and a device token for each device so we can deliver push notifications.

**Connected Google Calendar.** Only if you choose to connect it — see [Google Calendar](#google-calendar-optional) below.

**Content you give AI features.** When you add a task or an event by typing a sentence — for example "dentist Tuesday 3pm" — we keep what you typed and the AI's answer. The prompt bar, "telling Vesta what you eat", adding a recipe from text and adding a recipe from a link whose page has no recipe data send what you type, paste or have read from the page to our AI provider without keeping it. Recipes you save are kept for your household, with the link they came from and any translations of them. When an adult asks Vesta to plan a week of dinners, the request they type goes to our AI provider and is kept only while the draft is open; the draft, with what you did with each night, is kept for up to 12 months. Some features, such as schedule insights, also use details of your schedule and household. See [How Vesta uses AI](#how-vesta-uses-ai) for what each feature sends to our AI provider and what we keep.

**Usage information.** Basic events about how features are used within the app, which help us understand what's working and improve Vesta. We keep this in our own database; we do not use third-party analytics trackers.

**Technical information.** Standard server logs — such as a request identifier, timestamps, and error information — needed to operate and secure the service.

## How we use your information

- To provide and operate Vesta — your calendar, tasks, household coordination, and reminders.
- To send the notifications you've asked for, such as reminders, a daily digest, and activity in your households.
- To power AI features that turn your words into structured tasks, events, meals and recipes, surface helpful scheduling insights, read a recipe in your language, check ingredients Vesta doesn't know for allergens and diets, and draft a week of dinners from your saved meals when an adult asks.
- To keep the service secure, prevent abuse, fix problems, and improve features.
- To communicate with you about the service, such as important changes or support.

## Legal bases

Where the GDPR or UK GDPR applies, we rely on:

- **Performance of a contract** — to provide the features you sign up for.
- **Consent** — for optional integrations you switch on, such as Google Calendar sync. You can withdraw consent at any time.
- **Legitimate interests** — to keep the service secure and to improve it, balanced against your rights and freedoms.

## Who we share information with

We do **not** sell your personal data, and we do not share it for advertising. To run Vesta, we rely on a small set of trusted service providers ("sub-processors"):

- **DigitalOcean** — cloud hosting and databases. Your data is stored in the **European Union** (Amsterdam).
- **Google** — sign-in (verifying your Google identity) and Firebase Cloud Messaging (delivering push notifications), and — only if you connect it — the Google Calendar API.
- **OpenAI** — our AI provider. It processes the data our AI features send as our processor under a data processing agreement (for people in the European Economic Area, with OpenAI Ireland Ltd), in the **United States**. See [How Vesta uses AI](#how-vesta-uses-ai).

We may also disclose information where required by law, or where necessary to protect the rights, safety, and security of our users and the service.

## Google Calendar (optional)

If you choose to connect your Google Calendar, Vesta requests access to your calendar events so it can show them alongside your Vesta schedule and, where you enable it, keep events in sync in both directions. We store the authorization for this in **encrypted** form and use it only to provide the calendar features you turned on. You can disconnect at any time in the app, which removes our access. The titles, dates and types of imported events are also included in schedule insights, which our AI provider words for us — see [How Vesta uses AI](#how-vesta-uses-ai).

Vesta's use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including its Limited Use requirements. We use Google Calendar data only to provide and improve the calendar features you enable — never to serve advertising — and we do not sell it or transfer it to others except as needed to provide the service.

## How Vesta uses AI

Some Vesta features use an AI model to understand what you type or to word a suggestion. The model is provided by **OpenAI**, which processes this data for us as our processor under a data processing agreement. For people in the European Economic Area, that agreement is with OpenAI Ireland Ltd.

**What we send, feature by feature:**

| Feature | When it runs | What is sent |
|---|---|---|
| **Adding a task by typing a sentence** | When you use it | The sentence you typed, your household members' names as shown in Vesta and their roles (admin, adult or child), your time zone and the current time, and internal random identifiers for each member |
| **Adding an event by typing a sentence** | When you use it | The same as for tasks |
| **The prompt bar** (typing a sentence to add a task, an event or something to your grocery list) | When you use it | The sentence you typed, the current date and time, your time zone and the dates of the next two weeks, and the name of each household you belong to with the names of its members as shown in Vesta (children and profiles without a login included), each with an internal random label. Not their roles, birthdays or identifiers |
| **Schedule insights** (for example "Swimming clashes with the dentist on Tuesday") | When your schedule shows insights | The titles, dates and types of the events the insight is about, **including events imported from Google Calendar**, your language, your time zone and the current time, and internal random identifiers for those events, your household and, for a birthday, that member. For an upcoming birthday, that's the person's name and the birthday's date this year, never the year of birth. If the AI isn't available, Vesta words the insight itself. Whether a child has a grown-up free to take or collect them is worked out by Vesta itself and worded by Vesta; nothing about it, and nothing about who is covering, is sent |
| **Suggesting who an event is for** | Automatically, in the background, for events set to Everyone in households with more than one member | The titles, locations and types of events, with your household members' names, roles and relationships (such as "parent of"). Never descriptions, who's attending or dates of birth. Events imported from Google Calendar are included only when the person who connected that Google account has agreed to it in Vesta |
| **Sorting your grocery list into aisles** | Automatically, when you add an item Vesta's own word list doesn't recognise | The item's text and its language. Household members' names in the text are replaced before sending. Other names you type (a friend, "Oma") are sent as written |
| **Telling Vesta what you eat** (the "or tell us" box when you set up Our meals) | When an adult in your household uses it | The text you typed (up to 1,000 characters) and your app's language. Household members' names (children and profiles without a login included) are replaced before sending. Other names, and anything else you type, are sent as written, so type only what your family eats |
| **Reading a recipe in your language** | When someone in your household taps it on a recipe. Any member can, children included. Vesta tells you first (on iPhone it asks you once) | The recipe's title, each ingredient's name, preparation and heading, and each step, with the language it's written in and the language to read it in. Amounts and units aren't sent. Household members' names (children and profiles without a login included) are replaced before sending and put back in the answer. Other names in the recipe (a friend, "Oma") are sent as written |
| **Checking unfamiliar ingredients for allergens and diets** | **Automatically,** when an adult saves or changes a recipe, only for ingredients Vesta's own word list doesn't recognise. On iPhone, only for people who've allowed recipe help from AI. Android doesn't ask, and tells you in the recipe editor | The ingredient's name or, when Vesta couldn't read an ingredient line, the whole line with its amount, and the recipe's language (or your app's). Household members' names (children and profiles without a login included) are replaced before sending. Other names in the text (a friend, "Oma") are sent as written. Never anyone's food profile, who is eating, or who in your household has an allergy. This is a best-effort aid, not an allergen check: the AI can miss an allergen and occasionally flags one that isn't there, so always read the label. It can only add warnings, never take one away, and it never marks an ingredient as safe: an ingredient it has looked at still shows "couldn't be checked" unless Vesta's own word list or a person has settled it |
| **Adding a recipe from text you paste or type** | When an adult in your household uses it, in the Add a recipe sheet or by typing or pasting a recipe in the prompt bar. On iPhone Vesta asks you once first. On Android Vesta tells you first, in the Add a recipe sheet and in the prompt bar | The text you pasted or typed (the first 16,000 characters) and your app's language. Household members' names (children and profiles without a login included) are replaced before sending. Other names and everything else in the text are sent as written, including anything in a forwarded message (a sender's name, a phone number, health details), so paste only the recipe. From the prompt bar, the first 1,500 characters first go through the prompt bar's AI step, listed above, with household members' names as they are |
| **Adding a recipe from a link, when the page has no recipe data Vesta can read** | When an adult in your household adds a link, and Vesta finds that its page has no recipe data it can read (or gives its ingredients only as one run-together line). The page's text is read only if the site's robots.txt allows both of OpenAI's agents (ChatGPT-User and GPTBot); if it doesn't, or the file can't be read, nothing from the page is sent. On iPhone Vesta asks you once first. On Android Vesta tells you first, whichever way the link arrives | The page's visible text (the first 16,000 characters; menus, footers and sidebars left out) and your app's language. Vesta's server fetches the page for you, one page and never the rest of the site, and says it is VestaBot. The link itself isn't sent. Household members' names (children and profiles without a login included) are replaced before sending. A page's text can include other people's names and comments, which are sent as written. If the site doesn't allow it, Vesta asks you to paste the recipe instead. Pages with recipe data are read by Vesta itself, without AI. A recipe read this way is marked "Read from the page — please check" until you've looked at it |
| **Planning your week's dinners** | When an adult in your household asks for a draft, and only if an Admin or Adult has switched AI planning on. On iPhone Vesta asks you once first. On Android Vesta tells you first, where you ask | The titles of up to 60 of your saved meals, so it doesn't suggest one you already have; for each night, a few of them with their tags (such as "quick" or "fish"); for each evening, how busy it is as a time ("busy until 18:30"), how many of your household are eating and how many guests you added; your household's planning rules (such as "fish once a week" or "pizza on Fridays"); your app's language; and what you type in your request (up to 280 characters). Household members' names (children and profiles without a login included) are replaced before sending, in your request and in meal titles. Other names and anything else you type are sent as written, and so is anything else in a meal's title, such as a health word, so don't type food needs: food profiles already cover them. Vesta itself notices when your household keeps the same kind of dinner on the same weekday and asks whether to keep it as a rule. That is worked out in Vesta's own code, without AI, from your own plan, and never about fish or vegetarian meals, an ingredient, an allergy or a diet. Only a rule you keep is sent, like your other rules. Never event titles, anyone's age, how long ago you last ate a meal, or anyone's food profile, allergies or dislikes: Vesta checks every meal against them itself before and after the AI, and says when it couldn't check everything. For new-meal ideas Vesta asks the AI for more titles and ingredients than it will show, and drops any that fail its own checks. A draft is only a suggestion until an adult accepts it, and each draft says it was made with AI |

**What we never send:** your password or sign-in details, or your phone's location. We don't send your email address either, unless it's the name Vesta shows for you: when Google or Apple doesn't share your name at sign-up, Vesta shows your email address (or the part before the @) until you change it. Your household's food profiles, allergies and dislikes are never sent by any feature.

**What OpenAI does with it:** OpenAI uses the data only to give Vesta its answer. It doesn't use it to train its models. It may keep it for up to 30 days to detect abuse, then deletes it.

**Where it's processed:** in the United States. Transfers outside the European Economic Area are covered by the European Commission's standard contractual clauses in OpenAI's data processing agreement.

**What Vesta keeps:** each time you add a task or an event by typing a sentence in its form, Vesta keeps what you typed and the AI's answer, whether or not you save the result, so we can see how well the feature works. The prompt bar doesn't: it records which kind of answer you got and what you did with it, never what you typed (a task, an event or a grocery item you save is kept like any other). "Telling Vesta what you eat" keeps only the text's length, its language and what you did with the draft. For each event it looks at, "suggesting who an event is for" keeps its guess (who it thinks the event is for, and how sure it is) and what someone did with it. The grocery list doesn't keep what you type in its history for this purpose: it records only the item's length, language and the result. So it doesn't ask twice, it remembers each item's aisle for your household, by a simplified form of the item's name. It keeps the AI's answer for up to 90 days, and a correction someone in your household makes until it's changed. A recipe translation is kept with the recipe, for each language someone asked for, and made again when the recipe changes. It can contain a household member's name where the recipe used it, so it is deleted when the recipe leaves your household's recipes, when anyone in the household deletes their account or a profile is deleted (it is made again if someone asks), and after a household is deleted. For an ingredient Vesta's own word list doesn't know, Vesta remembers the AI's answer for your household for up to 90 days, under a scrambled form of the ingredient's name or line, so it doesn't ask twice: the warning labels and, for a line it couldn't read, the amount it found, never the words. The warnings it adds stay on the recipe's ingredient like any other warning, until a person removes one. A recipe you save is kept in your household's recipes, with the link it came from, and what you pasted, typed or had read from a page isn't kept anywhere else: Vesta records only that you added a recipe from text or from a page, its size and language, whether the site allowed its page to be read, the result, and which fields you changed before saving, never what they said or the page's text. A week of dinners Vesta drafts for you, and what was done with each night (kept, swapped or cleared), with the title and ingredients of any new meal the AI suggested, are kept for up to 12 months, so the draft can be reviewed and so Vesta can learn your household's habits. Vesta does that learning itself, by counting, without AI. A night's reason isn't stored as text: it is worked out when the draft is opened. What you typed in your request is deleted when the draft is accepted, discarded or has expired, at the latest seven days after it expires, and when you delete your account, which also discards your open draft. Only you can read it. Drafts are deleted with a household when it's deleted.

**Children's information:** household members who are children are included like everyone else: their name as shown in Vesta, their role, an internal random identifier, their relationships when we suggest who an event is for, and the birthday's date for an upcoming-birthday insight. Their year of birth is never sent. The prompt bar sends every member's name as shown, children's too. Anyone in the household, children included, can ask for a recipe to be translated; only the recipe's words are sent, with household names replaced like everyone else's. Only adults save recipes, so only they set off the ingredient check, which sends ingredient words only, with household names replaced. Only adults add a recipe from text or from a link, so only they send pasted text or a page's text to the recipe reader; what a child types in the prompt bar goes through the prompt bar's AI step like any other sentence. What you type, and event titles, may also mention a child. Only admins and adults ask for a week's draft, see it or accept it, so a child never sends anything to the week planner. A child's name in a meal's title or in a request is replaced before sending like everyone else's, and a child's food needs are never sent. What an adult types in a request may mention a child; the box says that food needs are already covered by food profiles, so there is no need to type them. Whether an event needs a grown-up, and who is covering it, is seen only by the household that owns the event, set only by an admin or adult, and never sent to the AI.

**When it runs:** the typed-sentence features, the prompt bar, "telling Vesta what you eat", adding a recipe from text or from a link, reading a recipe in your language and planning your week's dinners run only when you use them, and you can always add tasks, events and meals, plan the week by hand, and add or read a recipe as it was written, without them. Schedule insights, grocery sorting, suggesting who an event is for and checking unfamiliar ingredients (when an adult saves a recipe) run automatically, without anyone asking. On iPhone, saying no to recipe help from AI also stops adding a recipe from pasted text, reading a page's text and the ingredient check, on every phone you use. On Android there is no switch for any of them. The weekly reminder to plan next week, and the card on My Day, send nothing to the AI. Planning your week's dinners also needs an Admin or Adult to have switched AI planning on for the household. On iPhone each person also agrees for themselves, and saying no stops drafts for you on every phone you use; on Android there is no switch for it.

## Children

Vesta is designed for adults — parents and caregivers coordinating family life. It is not directed to children, and children do not create their own Vesta accounts. Where information about a child appears in Vesta, it is entered and controlled by an adult in the household through a "managed profile." Household members who are children are included in our AI features like everyone else, and their year of birth is never sent — see [How Vesta uses AI](#how-vesta-uses-ai). If you believe a child has provided us with information directly, contact us and we will remove it.

## Where your data is stored and how we protect it

Vesta's own data is hosted in the **European Union** (DigitalOcean, Amsterdam). AI processing is the exception: what our AI features send is processed by OpenAI in the **United States**, under the European Commission's standard contractual clauses in OpenAI's data processing agreement. There's no EU data residency for AI processing yet — see [How Vesta uses AI](#how-vesta-uses-ai). We protect your data with encryption in transit (HTTPS) and at rest, access controls, and additional encryption for particularly sensitive items such as your Google Calendar authorization. No system is perfectly secure, but we work to safeguard your information and to limit what we collect to what the app actually needs.

## How long we keep it

We keep your account and family data for as long as your account is active. Notifications are automatically purged after a limited period. What we keep from AI features, including the sentences you type to add tasks and events, is described in [How Vesta uses AI](#how-vesta-uses-ai). When you delete your account, we delete your personal data, except where we are required to retain certain records by law. You can ask us to delete your data at any time.

A record that someone is taking or collecting a child, or that a child is fine on their own, is kept only until the event has passed (and for up to seven days after). For an event that repeats with no end date, it is kept as long as the event is. It is deleted sooner if the event is deleted or the household is deleted, or if the child or the adult it names leaves the household or deletes their account. It is visible only to the household the event belongs to, and only admins and adults can set it. The setting that an event needs a grown-up is kept with the event.

## Your rights

Depending on where you live, you have rights over your personal data — including to **access** it, **correct** it, **delete** it, **export** it (portability), **object to** or **restrict** certain processing, and **withdraw consent** for optional features. To exercise any of these, email us at [hello@vesta.social](mailto:hello@vesta.social). If you are in the EU or UK, you also have the right to lodge a complaint with your local data-protection authority.

## The vesta.social website

This website uses a privacy-friendly, EU-hosted web-font provider (Bunny Fonts) and an embedded waitlist form (Tally). It does not use advertising or cross-site tracking cookies. If you submit the waitlist form, we use your email address only to contact you about Vesta.

## Changes to this policy

We may update this policy as Vesta evolves. When we make material changes, we will update the "Last updated" date above and, where appropriate, let you know in the app.

## Contact

Questions about privacy, or want to exercise your rights? Email **[hello@vesta.social](mailto:hello@vesta.social)**.
