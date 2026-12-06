---
id: uebersicht
title: Dashboard
description: Home page with key figures, recent articles, finances and data health.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Dashboard

After you [log in](../generelles/generelles-anmelden.md), the **Dashboard** appears. The page summarises the current state of the collection.

<LimitsPlanNote />

The page has three tabs: **Overview**, **Finance** and **Data Health**. If you go to an article or another area and then come back in the browser, the tab you last chose stays active.

## Overview tab

![The "Overview" tab with the three key figure cards and the list "Recent Articles"](/img/handbuch/uebersicht/dashboard-uebersicht.webp)

- Three key figure cards: **Articles in stock**, **Railway Companies** and **Countries**.
- Under **Articles in stock** you see this month's activity in the format **+N / −N this month**: plus for newly created articles, minus for articles moved to the Recycling Bin. Sales do not count towards the minus figure.
- Below that is the **Recent Articles** list (a table on desktop, cards on smartphones) with the names of the assigned **Categories**. Clicking or tapping opens the entry.
- If the collection does not contain any article yet (sold articles count), the notice "No models in your collection yet." appears above the empty list, with the button **Add your first model**. It opens the input form.

![Dashboard of an empty collection with the notice "No models in your collection yet.", the button "Add your first model" and the empty list "Recent Articles"](/img/handbuch/uebersicht/dashboard-leer.webp)
- When you open it, the page loads the current key figures and the most recent articles.

## Finance tab

![The "Finance" tab with the cards "Total Spent", "Total Recovered" and "Total Value"](/img/handbuch/uebersicht/dashboard-finanzen.webp)

The second tab, **Finance**, provides analyses of purchases, sales and total value. When it first loads, the status **Loading...** briefly appears.

At the top are the cards **Total Spent**, **Total Recovered** and **Total Value**. Detailed charts and advanced finance analyses require an active Premium subscription. Without Premium, the notice **Advanced finance statistics** appears.

## Data Health tab

![The "Data Health" tab with the list of issue types and a detail table](/img/handbuch/uebersicht/dashboard-datenqualitaet.webp)

The third tab, **Data Health**, is for checking the collection for gaps and inconsistencies. On the left (as a selection list on mobile devices) the **Issue types** are listed with counts. A green status means error-free data; yellow points to open cases.

Available to all accounts, with a detail table:

- **Duplicate decoder addresses**
- **Sold articles still on a train**
- **Articles without category**
- **Articles missing main image**
- **Articles missing purchase date or cost**

Two more types require a paid Premium subscription or a running grace period (the trial period is not enough). The number of hits is still visible; in this case the detail table shows the notice card **Data Health details**:

- **Decoders not linked to an article**
- **Trains with incomplete LoB**

With the **Details** or **Edit** buttons in the detail table, you can go straight to an entry. If there are no issues for the selected type, the text **No issues for this type.** appears.

![The "Data Health" tab without hits: "No issues for this type."](/img/handbuch/uebersicht/dashboard-datenqualitaet-leer.webp)

## Notices on the home page

- **First visit:** A new account with no articles and no completed setup opens the welcome screen instead of the Dashboard, where you record your first model. The steps are described under [Getting started](../generelles/generelles-erste-schritte.md).
- **End of the trial period:** New accounts start with a Premium trial period. Shortly before it ends, a notice appears at the top: "Your Premium trial ends …" with the end date, followed by "After that, the free plan applies automatically. You will not be charged, and your data stays intact." and a list of the consequences for the account: areas where you could not add new entries on the free plan ("On the free plan, you can't add new entries here:"), and features that only work with Premium (for example recorded labels). **See plans** opens the Premium page, **Dismiss** closes the notice. The Premium page shows the same notice without buttons. More under [Subscription](../premium/abonnement.md).
- **Premium grace period:** During an active grace period after a subscription has expired, the system notice "Your premium grace period has started" appears at the top of the page, with an option to renew.
- **Importing an article from a link:** When you import article data from the web, the confirmation dialog **Provided details** may appear. Clicking **Continue to form** takes you to the input form; the data is only saved permanently there.

## Further reading

- Managing articles: [Articles](../artikel/artikel.md)
- Train compositions: [Trains](../zuege/zuege.md)
- Installing on your device: [Installing the app](../generelles/app-installieren.md)
