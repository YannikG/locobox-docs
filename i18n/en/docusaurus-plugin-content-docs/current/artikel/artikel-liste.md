---
sidebar_position: 1
id: artikel-liste
title: Find and filter articles
description: The article list on desktop and mobile devices, filters, sorting, pagination, row actions and view settings.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Find and filter articles

Under **Collection** → **Article list** you find the overview of all recorded collection items. The page heading is **Articles**.

Short overview of this area: [Articles](artikel.md). To create or change individual records: [Edit an article](artikel-bearbeiten.md) and [View article details](artikel-detailansicht.md).

<LimitsPlanNote />

## Toolbar

![Article list with toolbar and expanded filter area](/img/handbuch/artikel/artikelliste.webp)

- **Back** returns to the previous place in the browser history.
- **View Settings** opens a dialog with the areas **Available** and **Selected** for choosing, searching and reordering columns. Save with **Save**, restore the defaults with **Reset to default**, and discard with **Cancel**. The dialog text reads: "Select which columns are visible and define their order."
- **New** opens the form for creating a new article (see [Edit an article](artikel-bearbeiten.md)).

CSV import and bulk edit are not in this toolbar. They are in the main menu under **Collection** (see [Import articles via CSV](artikel-csv-import.md) and [Edit articles in bulk](artikel-massenbearbeitung.md)).

## Display: desktop and mobile devices

- **Desktop:** Articles appear as a **Table**. With many columns, the table scrolls horizontally.
- **Mobile devices:** Articles appear as cards. Tapping a card opens the article's detail view.
- If a filter combination returns no results, the interface shows the text **No articles match the current filters.**

## Filters

In the collapsible **Filter** area you can define criteria that match the visible and filterable columns (text search, selection lists, yes/no values, categories):

- **Select categories**, including the option **No category** for articles without a category assignment.
- **Decoder address** (**Has address** / **No address**), if the **Decoder addresses** column is shown.
- **Train assignment** (**All** / **Only without train assignment** / **Only with train assignment**). On the free plan the field is locked and carries a lock icon (see [Free plan and limits](../premium/gratis-und-limits.md#locked-features)).
- **Location**, **Shelf** and **Box**, if the relevant column is shown in the **View Settings** (hidden by default). While you type, the fields suggest existing values, for example "Club" or "Home". After you choose one, the list shows only articles with exactly that value.

  ![Filter area with the Location and Shelf fields; suggestions appear while typing in Shelf](/img/handbuch/artikel/artikelliste-lager-filter.webp)

- **Features** (multiple selection with icon), if the **Features** column is shown. If you choose several features, the system lists only articles that have all of them.
- Price filter (**Purchase price on file**), if the price column is filterable.
- **Filter by labels** (Premium): If you choose several [labels](artikel-labels.md), the system lists only articles that have all the chosen labels (AND logic). Without Premium, the label bar stays visible as a preview, a lock icon marks the restriction, and a click opens the notice about Premium.

**Clear** empties the filter form, and **Apply** reloads the results. Applied criteria appear as chips below the filter area; clicking the cross on a chip removes only that criterion. For the country filter, the chip shows the national flag.

### Show all filters

The filter area shows only the most common fields. The **Show all filters** button opens the **All filters** dialog with every filterable field, including those whose column is hidden, for example creation date, **Set product number** or **Features**.

![Dialog "All filters" with the search field "Search filter fields"](/img/handbuch/artikel/artikelliste-alle-filter.webp)

- The **Search filter fields** box shows only fields whose name matches the search term. With no match, "No filter fields found." appears.
- The dialog starts with the current values from the filter area, even if they have not been applied yet.
- **Apply** transfers the entries to the list and shows the criteria as chips. **Cancel** closes the dialog without changing the list.
- For date fields, the chosen calendar day applies.

## Sorting

- In the table, click the column heading; a direction icon shows the sort order.
- In the card view, the **Sorting** area offers the **Sort by** selection field as well as **Ascending** and **Descending**.
- Sorting by **Set product number** uses the set currently linked. Articles without a set come last when sorting in ascending order.
- The **Features** column cannot be sorted.

## Table columns and row actions

The visible columns depend on the chosen **View Settings**. Typical columns are **Manufacturer**, **Article Number**, **Image**, **Categories**, **Labels**, **Decoder addresses**, finance and storage data, and **Created At** at the end of the row. The **Features** column shows one icon per feature and is hidden by default; **Notes** and **Warranty** are not available as table columns.

The last column, **Actions**, offers these per row:

- **View** opens the [detail view](artikel-detailansicht.md).
- **Edit** opens the [entry form](artikel-bearbeiten.md).

If there is no data, the message **No entries found** appears.

## Returning from the detail view

When you leave the detail view and return to the article list, the filter settings, sorting and previous scroll position are kept. This lets you check several records one after another without re-entering filters.

## Pagination

At the bottom of the list you can set the number of records per page and move between pages. More data is loaded dynamically when needed.
