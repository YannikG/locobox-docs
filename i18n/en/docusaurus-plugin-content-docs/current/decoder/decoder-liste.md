---
sidebar_position: 1
id: decoder-liste
title: Finding and filtering decoders
description: Find and filter decoders in the overview table, create new ones and open the detail view.
---

# Finding and filtering decoders

Under **Decoders** in the main menu, an overview table lists all active decoders in the collection. From this view you can create new records, filter, sort, and open detail or edit views.

## Overview table

![Decoder list with filter panel, columns and a highlighted address used more than once](/img/handbuch/decoder/decoder-liste.webp)

The table has the columns **Manufacturer**, **Model**, **Protocol**, **Address**, **Function only**, **Linked Article**, **Last Updated** and **Actions**. The column headers are sortable; the filter panel narrows down the results.

- **Opening rows:** The row action **View** (eye icon) opens the [decoder detail view](./decoder.md#detail-view).
- **Linked article:** If a decoder is linked to a model, clicking it takes you straight to the article.

## Creating a new decoder

In the table header:

- The **New** button opens the **New decoder** dialog for standard decoders.
- The menu next to it offers **New Function Decoder** for models without motor control ([Function only](./decoder.md#function-only)).

On the free plan, the number of decoders is limited. Once you reach the limit, you cannot create more until you remove records or switch to [Premium](../premium/premium.md).

## Duplicate addresses in the list

If several decoders use the same address, the system highlights the address in the table in colour. The tooltip reads: **This address is used multiple times.**

This is not a validation error; you can still save. For details, see [Decoder addresses](./decoder-adressen.md).

## Recycling Bin

Deleted decoders are removed from this table and stay in the [Recycling Bin](../papierkorb/papierkorb.md) until the retention period ends or you restore them.

## Further reading

- [Decoders: detail and editing](./decoder.md)
- [Function matrix](./decoder-funktionsmatrix.md)
- [Configuration](./decoder-konfiguration.md)
