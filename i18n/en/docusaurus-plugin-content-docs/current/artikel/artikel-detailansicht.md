---
sidebar_position: 2
id: artikel-detailansicht
title: Viewing article details
description: Read-only article view with images, master data, rolling stock, model, decoders, finance, storage, trains and metadata.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Viewing article details

The detail view of an article is a read-only view for checking all saved details without editing them directly.
You open it from the [article list](artikel-liste.md) (**View** button or a click on the article card) or through links from other modules.

Overview: [Articles](artikel.md). Changes are made in the [edit view](artikel-bearbeiten.md).

<LimitsPlanNote />

## Toolbar

The heading is made up of **Manufacturer** and **Article Number**.

Buttons:

- **Back** returns to the previous view.
- **Clone** opens the confirmation prompt "Are you sure you want to clone this article?". After you confirm in the dialog, the detail view of the newly created article opens straight away.
- **Edit** opens the input form.
- **Delete** shows the confirmation "Are you sure you want to delete this item?". If the article is still part of a train, direct deletion is refused: the system message reads "This article is still linked to a train and cannot be deleted."

Deleted articles are moved to the [Recycling Bin](../papierkorb/papierkorb.md), from where you can restore them.

## Layout of the detail view

![Article detail view with images, General, Rolling Stock and Decoder sections](/img/handbuch/artikel/artikel-detailansicht.webp)

1. **Images**: **Main Image** and, if available, **Flipped Image**.
2. Information cards in a two-column grid:
   - **General**: **Manufacturer**, **Article Number**, any **Set product number** with a link to the [article set](artikel-sets.md), **Categories**, assigned [labels](artikel-labels.md) as coloured chips (or **None**), **Packaging** and **Scale**. If the article has **Notes**, they appear here with line breaks preserved; without an entry the row stays empty.
   - **Rolling Stock**: **Owner**, **Type**, **Number**, **Full vehicle number** (**UIC** or **Manual**), **Color**, **Country** and **Epoch**.
   - **Model Details**: **Electric System**, **Min Radius**, **Coupler**, **Length Over Buffer**, **Width**, **Height** (dimensions in **mm**), **Features** (one icon per feature, for example for interior lighting or smoke generator) and any document links.
   - **Decoder**: Overview of the linked decoders with a direct jump to the respective decoder view (see [Decoder](../decoder/decoder.md)). Below the table is the article's **Decoder interface**, for example "Next18", or "no interface (wired)" for a wired article. The card takes up the full width.
   - **Finance**: **Purchase Date**, **Purchase Cost**, **Condition**, **Purchased From**, sale status **Is Sold** (**Yes** / **No**), any **Sell Cost**, **Sell Date** and **Sold To**. If a sold article is still assigned to a train, the system points this out with the text "This article is still linked to a train."
   - **Warranty**: appears as soon as anything has been recorded for the warranty. The card shows **Warranty** (**Yes** / **No**). If **Yes**, **Warranty start**, **Warranty end** and, if an end date is recorded, the **Warranty status** follow: **Active**, **Expiring soon** (in the last two months up to the end date, end date included) or **Expired**.
   - **Storage**: **Location**, **Shelf** and **Box**.
3. **Linked trains**: A list of all trains in which the model is included, with a link to the [train view](../zuege/zuege.md).
4. **Metadata**: Additional technical information about the record (creation date, change history).

![Detail view excerpt showing features, notes and the warranty status "Active"](/img/handbuch/artikel/artikel-detail-garantie-ausschnitt.webp)

## Special points

- The detail view loads the article fresh from the server every time you open it, so after saving it always shows the current state.
- Deleted [categories](../kategorien/kategorien.md) stay visible on the article but are marked with the note "This category is deleted and no longer listed in Categories."
- For the duplicate function, see [Duplicating articles](artikel-duplizieren.md).
