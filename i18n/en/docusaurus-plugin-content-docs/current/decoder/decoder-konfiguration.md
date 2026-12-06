---
sidebar_position: 4
id: decoder-konfiguration
title: Configuring decoders
description: Create, edit and delete key-value entries for CV parameters, and check them in the bit view.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Configuring decoders

This module manages configuration entries and CV parameters. In the overview table the columns are **CV** and **Value**; in the input form the fields are called **Key** and **CV value**.

The assignment of logical function keys (F0, F1...) is covered in the [Function matrix](./decoder-funktionsmatrix.md) chapter.

<LimitsPlanNote />

## Editing and saving

You can maintain the configuration parameters in the decoder via **Edit** in the **Configuration** tab. New and modified entries are only saved permanently once you **Save** the whole edit form ([Editing a decoder](./decoder.md#edit-view)).

## Adding a configuration entry

The **Add entry** button opens the **Add configuration entry** dialog. After you enter a **Key** and a **CV value** (a whole number from 0 to 255), save with **Save**.

![Tab "Configuration" with CV table and open dialog "Add configuration entry"](/img/handbuch/decoder/decoder-konfiguration.webp)

In the dialog, the value you enter is also shown as a binary sequence (**Binary (bit string)**). You can toggle individual bits there directly; the decimal value updates in sync.

## Editing a configuration entry

In the relevant table row, select the **Edit** action. In the **Edit configuration entry** dialog, change the CV value and confirm with **Save**. The **Key** of an existing entry can no longer be edited.

## Deleting a configuration entry

Use the **Delete** action via the bin icon in the row. The system shows a confirmation prompt titled **Remove entry**.

- Duplicate keys are not allowed (**This key already exists.**).
- If no key is entered, the form shows **Please enter a key.** and blocks saving until it is fixed.

## Bit view in the detail view

![Tab "Configuration" with open dialog "Bit view CV 302"](/img/handbuch/decoder/decoder-bitansicht.webp)

In the detail view, the **Configuration** tab offers a bit display for each entry (tooltip: **Show CV value as bits.**). The view splits the stored value into its eight individual bits.

The bit view in the detail view is reserved for subscribers. Without active Premium status, a notice points to the plan limits.

Back to the overview: [Decoders](./decoder.md).
