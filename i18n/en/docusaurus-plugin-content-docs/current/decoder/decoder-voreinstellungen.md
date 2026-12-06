---
sidebar_position: 3
id: decoder-voreinstellungen
title: Managing function map presets
description: View your own function matrix templates, check them in the preview, rename and delete them.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Managing function map presets

This view is for managing your own templates for the function matrix. A preset is a saved key mapping that you can transfer to other decoders when needed.

**Navigation:** Main menu **Collection** → **Decoders** → **Function map presets**.

<LimitsPlanNote />

## Template overview

![List of function map presets with preview, rename and delete](/img/handbuch/decoder/decoder-voreinstellungen.webp)

The table lists all saved presets with the columns **Name**, **Created At** and **Actions**. Entries are sorted alphabetically and split into pages.

If there are no templates yet, the system shows the text "You haven't saved any function map presets yet."

## Row actions

- **Preview:** Opens a read-only view of the saved key mapping. This option is available on all plans.
- **Rename:** Changes the name in the **Rename preset** dialog.
- **Delete:** Removes the template after you confirm a safety prompt.

**Rename** and **Delete** require an active Premium subscription. Without Premium, a notice about plans opens; the table overview and the **Preview** remain freely available.

## Creating a new preset

Presets are not created on this management page, but directly from a decoder: in the decoder's **detail view**, in the **Function matrix** tab, using the action **Save as preset** (Premium). The app saves the current mapping under the name you enter.

## Assigning a preset

You apply a preset in a decoder's **edit view**: in the **Function matrix** tab, through the **Choose function template** dialog in the **My presets** tab (details under [Function matrix](./decoder-funktionsmatrix.md)).

## Related documents

- [Function matrix](./decoder-funktionsmatrix.md): Managing templates, CSV exchange, key mapping
- [Decoders](./decoder.md): Decoders overview
