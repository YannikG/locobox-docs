---
id: zuege
title: Trains
description: Find and filter train compositions as cards, and put them together from articles.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Trains

Under **Trains** you find the trains you have put together in the collection. A train is made up of [articles](../artikel/artikel.md) that you have already recorded. Deleted trains stay in the [Recycling Bin](../papierkorb/papierkorb.md).

<LimitsPlanNote />

## Overview

The overview shows the trains as a **card grid**.

![Train overview with the filter expanded and card grid including composition strips](/img/handbuch/zuege/zugliste-filter.webp)

The title shows the service type badge, the train number and the name, depending on what is set. If the name is locked, the visible title comes from the train details. Below it is the composition strip with the vehicles in the order of the train. Sold models are marked **Sold** in the strip.

Under the strip comes the number of articles, then the length in mm. If lengths are missing, an info icon sits next to the millimetre figure; the note text is under [Putting a train together](zuege-komposition.md). On the right are the country flags, if countries are recorded, and **View**, **Edit** and **Delete**. Only **View** opens the detail view.

**New** opens the form for a new train. On the free plan there is an upper limit. Once it is reached, the notice about Premium appears instead of the form. With Premium the limit does not apply.

With no trains, **No entries yet.** appears. The action **Create** then does the same as **New**. If no train matches the filter, it shows **No entries match the current filters.** and **Reset filters**.

At the bottom are the page selector and the number of cards per page.

## Filter

The **Filter** area expands. It contains **Name**, **Service type**, **Train number**, **Operator**, **Epoch** and **Countries**, plus a range each for **Number of articles** and **Length over buffer (LoB)**.

**Apply** reloads the results, **Clear** empties the form. Active criteria appear as chips under the filter. Clicking the cross on a chip removes only that criterion, and the list reloads immediately.

The filters are kept as long as Locobox stays open in the browser, including after you return from the detail view. Reloading the page resets them.

## Detail and editing

**View** opens the detail view. **Edit** is on the card and again in the detail view. [Putting a train together](zuege-komposition.md) describes the composition and train details.

If the train does not exist at the address you opened, the page shows **Not found**. The text reads "This entry is not available." Below it, **Back to the list** returns you to the overview.

## Global search

In the [global search](../generelles/globale-suche.md), trains appear in the **Trains** group. Locobox searches there by name and train details. The card's composition strip is not part of these results.

## Deleting

**Delete** first asks "Are you sure you want to delete this item?" The train then sits in the Recycling Bin, in the **Trains** tab. Within 30 days, **Restore** brings it back. The red badge on the **Recycling Bin** menu item counts this train too. For the process and tabs, see [Recycling Bin](../papierkorb/papierkorb.md).
