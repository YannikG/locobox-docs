---
id: kategorien
title: Categories
description: Categories for organising articles by topic and filtering them.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Categories

**Categories** let you organise [articles](../artikel/artikel.md) by topic, such as model types or subject areas.

**Navigation:** Main menu **Collection** → **Categories**.

<LimitsPlanNote />

## Overview table

![Category list with its columns and the dialog "New category"](/img/handbuch/kategorien/kategorien-liste.webp)

The overview table lists all active categories:

- **Name** (sortable)
- **Description**
- **Linked Articles** (number of active articles)
- **Last Updated** (sortable)
- **Actions**

The toolbar has **Back** and **New**. If there are no categories yet, the message "No categories found." appears.

## Creating or editing a category

1. **New** opens the input window titled **New category**.

   ![Category list with the open dialog "New category"](/img/handbuch/kategorien/kategorie-neu-dialog.webp)

2. **Name** is required (message "Name is required."). **Description** is optional.
3. The **Save** button creates the category; **Cancel** discards your input.

To change an existing category, use the row action **Edit** (window title **Edit category**). After you make your changes, save with **Save**.

New and modified categories are available straight away in the selection lists of the article form and in the filters of the [article list](../artikel/artikel-liste.md).

## Showing linked articles

If a category has at least one linked model, the action **Show linked articles** takes you directly to the article list with the filter for this category already active.

## Deleting and the Recycling Bin

While active articles are linked to the category, the **Delete** action stays disabled. The tooltip reads: "This category is linked to one or more articles. Remove it from all articles before deleting."

Once no article links remain, you can delete the category. It is moved to the [Recycling Bin](../papierkorb/papierkorb.md) and can be restored from there.
