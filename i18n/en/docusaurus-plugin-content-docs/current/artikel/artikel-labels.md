---
sidebar_position: 9
id: artikel-labels
title: Manage labels
description: Create colour-coded workflow labels, assign them to articles and filter by them.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Manage labels

**Labels** are coloured markers for representing operational workflows, for example display models, items for sale or workshop jobs. They exist independently of the [categories](../kategorien/kategorien.md): categories classify the type of model, while labels record temporary states or tasks.

**Navigation:** Main menu **Collection** → **Labels**.

<LimitsPlanNote />

## Features by plan

- **Create, edit and remove labels:** Requires an active **Premium subscription**. Without Premium, the fields stay visible and carry a lock icon; clicking one opens the notice about Premium.
- **Assign and remove existing labels:** Fully available on the **free plan**.
- **Filter by labels:** In the [article list](artikel-liste.md) and in the selection lists of the reports, the label bar is a **Premium feature**. Without Premium it stays visible as a preview, with a lock icon. The inventory list ([collection inventory](../drucken/sammlungsverzeichnis.md)) has no label filter.

After switching from Premium to the free plan, existing labels and assignments remain fully visible and can still be assigned to articles. Creating new labels, deleting, filtering and bulk assignment via bulk edit are then disabled.

## Label overview

![Labels page with the columns "Label" and "Articles" and the dialog for adding a label open](/img/handbuch/artikel/labels-liste.webp)

The overview table has the following columns:

- **Label:** Coloured indicator dot with the name of the marker.
- **Articles:** Number of records currently linked.
- **Actions:** Options to **Edit** and **Delete** per row.

The toolbar offers **Back** and **New**. If there are no entries yet, the notice **No labels** appears.

## Create a new label

1. On the **Labels** page, click the **New** button.
2. In the **Add Label** dialog, enter a unique **Name**.
3. Choose a **Color** from the preset palette.
4. Confirm with **Save**.

Label names must be unique. Entries without a name cannot be saved.

## Edit a label

Select **Edit** in the relevant table row, change the name or colour in the **Edit Label** window and secure it with **Save**.

## Delete a label

A label can only be removed if no article is linked to it any more. While assignments exist, the **Delete** button stays disabled. Remove all links to articles first.

## Assign to an article

Assignment is done in the [article form](artikel-bearbeiten.md) in the **Categories** section under **Labels**:

1. Use **Select labels** to choose the markers; **Quick select** offers frequently used options directly.
2. A maximum of five labels is allowed per article. When the limit is reached, the system reports "Maximum of 5 labels per article."
3. With an active Premium status, **Create** lets you add new markers directly from the entry form.

In the [detail view](artikel-detailansicht.md), the assigned labels appear as coloured tags in the **General** card.

## Filter by labels

In the [article list](artikel-liste.md), the **Filter by labels** option (Premium) filters as follows:

- If you choose several labels, the results show only articles that meet all the selected criteria (AND logic).
- The most common markers are available in **Quick select**.

Filtering by labels is also available in the [train composition](../zuege/zuege-komposition.md) and in the [print and export functions](../drucken/drucken-uebersicht.md).

## Bulk assignment in bulk edit

Under [Edit articles in bulk](artikel-massenbearbeitung.md) you can select the **Labels** field to set or remove markers for all selected records at once (Premium). The system notice reads: "Select labels to apply to all selected articles."

## System limits

- A maximum of five labels per article.
- Names must be unique across the whole collection.
- Deleting requires zero linked articles.

## Related documents

- [Edit an article](artikel-bearbeiten.md): Managing labels in the categories section
- [Article list](artikel-liste.md): Filter functions
- [Categories](../kategorien/kategorien.md): Structuring by model type
- [Premium and free plan](../premium/premium.md): Plan overview and permissions
