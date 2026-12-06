---
id: decoder
title: Decoders
description: View and edit decoders, link them to articles, and maintain the function matrix and CV configuration.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Decoders

The **Decoders** area manages all active decoders in the collection.
You start from the overview page [Finding and filtering decoders](./decoder-liste.md); a click opens the detail or edit view.
In every view you can see at once whether a decoder is already linked to an [article](../artikel/artikel.md).

The app has two working modes: a **detail view** for simply checking values, and an **edit view** for changing attributes.
Both modes have the same three tabs: **Overview**, **Function matrix** and **Configuration**.

<LimitsPlanNote />

## Detail view

![Decoder detail view, "Overview" tab with master data and linked articles](/img/handbuch/decoder/decoder-detailansicht.webp)

The detail view shows all saved values as read-only. The **Overview** tab lists manufacturer, model, protocol, address, the **Function only** status, description and **Linked Articles**. The **Function matrix** and **Configuration** tabs show the saved key mappings and configuration parameters.

The header offers **Back**, **Edit** and **Delete**. Nothing is changed unless you explicitly switch to edit or delete mode.

## Edit view

![Edit view with the tabs "Overview", "Function matrix" and "Configuration", error icon highlighted on a tab](/img/handbuch/decoder/decoder-bearbeitung.webp)

The edit view is the input form for changing data. The toolbar has **Back**, **Cancel** and **Save**.

- **Cancel** returns to the detail view and discards all unsaved input.
- **Save** saves the data of all three tabs to the database at once.
- If you leave the form with unsaved input, the system shows the prompt "You have unsaved changes. Do you really want to leave?"

The three tabs at a glance:

- **Overview:** Master data such as manufacturer, model, protocol, address, **Function only**, description and the article link. Address checks and duplicates are shown directly at the address field (see [Managing decoder addresses](./decoder-adressen.md)).
- **Function matrix:** Assigning logical function keys (F0, F1...) to function types and key labels (see [Editing the function matrix](./decoder-funktionsmatrix.md)).
- **Configuration:** Managing CV parameters with key and value (see [Configuration](./decoder-konfiguration.md)).

Validation of required fields happens in the **Overview** tab. Invalid values are marked with an error icon on the tab. If you select **Save** while validation errors exist, the view switches automatically to the first tab with an error.

## Creating a new decoder

On the page [Finding and filtering decoders](./decoder-liste.md):

- The **New** button opens the **New decoder** dialog for creating a standard decoder.
- The menu next to it offers **New Function Decoder** for recording decoders without a drive motor (see [Function only](#function-only)).

## Function only {/* #function-only */}

The **Function only** flag marks decoders for additional loads only (for example interior lighting, control cars or sound modules), without a drive motor of their own. The flag is visible in list and detail views. When you create a decoder with **New Function Decoder**, the option is on by default.

## Linking to an article

You can link a decoder directly to an [article](../artikel/artikel.md):

- When you create or under **Edit**, the **Link Article** selection field is available. If a link already exists, you must remove it before assigning a new one.
- In the detail view, the **Linked Articles** section lists active links, which you can open or remove there.
- In the article detail view, the link is shown in the other direction.
- The **Linked Articles** table also shows the names of the article's **Categories**.

## Addresses

The same address may be assigned more than once within the collection; the system points this out for information only and does not block saving. For details on address ranges, suggestions and warnings, see [Managing decoder addresses](./decoder-adressen.md).

## Deleting

A deleted decoder is removed from the active overview and moved to the [Recycling Bin](../papierkorb/papierkorb.md). Within the retention period, the record can be restored. While a decoder is in the Recycling Bin, it cannot be linked to articles or edited.
