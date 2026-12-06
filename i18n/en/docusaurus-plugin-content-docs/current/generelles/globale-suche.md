---
sidebar_position: 5
id: globale-suche
title: Global search
description: Central search across articles, article sets, categories, decoders and trains, including keyboard controls.
---

# Global search

The **Global Search** provides a central search window. A query searches [articles](../artikel/artikel.md), [article sets](../artikel/artikel-sets.md), [categories](../kategorien/kategorien.md), [decoders](../decoder/decoder.md) and [trains](../zuege/zuege.md) in parallel in one place. Entries in the [Recycling Bin](../papierkorb/papierkorb.md) are excluded from the results.

The placeholder in the input field reads: "Search across articles, categories, decoders and trains...".

![Open search dialog with input field and mixed result list](/img/handbuch/generelles/globale-suche.webp)

## Opening and closing the search

**Keyboard shortcut (open and close):**

- macOS: `Cmd + K`
- Windows and Linux: `Ctrl + K`

On wider screens, the toolbar shows the shortcut for your system next to the input field.

**Via the toolbar:**

- On large screens: an input field with the placeholder "Global search...". As soon as this field receives focus, the search dialog opens with the current search term. Clicking the magnifier icon **Search** also opens the dialog.
- On compact screens: click the magnifier icon **Search** in the toolbar.

The search text in the toolbar and in the search dialog stays in sync when you switch between them.

**Closing the dialog:**

- Press `Esc`
- Click the close icon in the dialog window
- Click outside the dialog on the darkened background
- Press `Cmd + K` or `Ctrl + K` again

![Search dialog with results in the groups "Sets" and "Articles"](/img/handbuch/generelles/globale-suche-sets.webp)

When you close the dialog, the text you entered stays in the toolbar. If you reopen it without changing the text, the previous results are shown again without a new search.

## Search results and limits

- The search covers the manufacturer, article number and description of a set, as well as the articles in the set: searching for the set's article number also finds the articles linked to it. Article numbers with a hyphen, such as "4300-1", are also found without the hyphen.
- Each query shows **at most ten** results. If more records match, the list is cut off.
- The search starts as soon as the input field contains **at least one visible character**. Spaces alone do not trigger a search. With no input, the prompt "Start typing to search..." appears.
- While the query runs, "Searching..." is shown. If nothing matches, "No matching results found." appears. If there is a connection or server problem, the system reports "The search failed. Please try again.".

The result list mixes record types. Each entry carries a label: **Article**, **Article set**, **Category**, **Decoder** or **Train**. When results are mixed, the list is grouped by **Articles**, **Sets**, **Categories**, **Decoders** and **Trains**.

**What happens when you open a result:**

- **Article:** Opens the article detail view.
- **Article set:** Opens the detail view of the set.
- **Decoder:** Opens the decoder detail view.
- **Train:** Opens the train detail view.
- **Category:** Switches to the [article list](../artikel/artikel-liste.md) with the filter for this category active.

Article cards can show preview images and configurable extra details, for example **Purchase Date**, **Purchase Cost**, **Sell Date** or **Sell Cost**. You can also switch on a sold marker on the image. You manage these display options under [Display settings](../einstellungen/anzeigeeinstellungen.md) in the section **Global search**.

## Keyboard controls in the result list

- **Down / up arrow:** Moves through the result list. Immediately after opening, no result is preselected. The highlight starts with the first key press or when you focus a result manually.
- **Enter:** Opens the currently highlighted result. If no entry is highlighted, the top result in the list opens.
