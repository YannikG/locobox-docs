---
sidebar_position: 2
id: decoder-funktionsmatrix
title: Editing the function matrix
description: Define function keys in the decoder, apply templates and manage mappings via CSV.
---

# Editing the function matrix

The function matrix sets which **function type** is assigned to the logical function keys (for example **Timed**, **On/off** or **Momentary**), plus an optional **label**.

**Navigation:** Open the decoder → choose **Edit** → **Function matrix** tab.

**Saving:** Changes only take effect once you select **Save** in the edit form ([Editing a decoder](./decoder.md#edit-view)).

If the matrix is still empty, the system automatically opens the **Choose function template** dialog the first time you open this tab (once per decoder and session). You can close the window; the selection stays available at any time through the **Choose template** button.

![Function matrix table with function keys (F0, F1 ...), function type and label](/img/handbuch/decoder/funktionsmatrix.webp)

## Applying a template from the dialog

1. In the **Function matrix** tab, click **Choose template**.
2. In the **Choose function template** window, search by name or scroll through the list.
3. Select exactly one template.
4. Confirm with **Apply template**.

The selection dialog has two tabs: **System templates** and **My presets**.

If the matrix already has entries, the system shows the confirmation prompt **Replace mapping?**, because existing mappings are overwritten. If the matrix is empty, the template is applied straight away.

## Checking a template before applying it

The eye icon in each row of the dialog opens a preview of the template. This lets you check the function mappings before you assign them. Then apply the template with **Apply template**.

## Adding a function key

In the **Function matrix** tab, **Add function key** creates the next free key at the end of the list (default: **On/off**).

The menu next to the button offers **Choose position…**, which inserts a key at a specific position in the sequence.

## Changing or removing rows

In each table row you can choose the **function type** from the list and, if needed, enter a **label** (placeholder: **Optional label**).

The row action **Delete** removes a function key from the matrix once you confirm the prompt **Remove function key**.

## CSV export and CSV import

In the **Function matrix** tab of the edit form, the **CSV** option is available:

- **Export CSV:** Downloads the current matrix as a CSV file (columns **Function**, **Function type** and optionally **Label**). Available on all plans.
- **Import CSV:** Lets you upload a file, including column mapping and a preview. After you confirm a prompt, the import overwrites the existing draft.

Imported mappings are only saved permanently once you select **Save** in the edit view.

## Your own presets (Premium)

The action **Save as preset** is available in the detail view (not while editing) in the **Function matrix** tab, for the last saved state. After you enter a name, Locobox saves the template to your user account.

![Detail view, "Function matrix" tab with table and "Save as preset"](/img/handbuch/decoder/decoder-funktionsmatrix-detail.webp)

Reserved for subscribers:

- Saving, renaming and deleting your own presets
- Using the **My presets** tab in the selection dialog

On the free plan, the system templates and CSV exchange are available; access to your own presets points you to the plan options.

### Managing presets

Saved templates are managed on the [Function map presets](./decoder-voreinstellungen.md) page (menu **Collection** → **Decoders** → **Function map presets**): view them, use **Preview**, and with an active Premium plan **Rename** and **Delete**.

## System templates and your own templates

In the **Choose function template** dialog:

- **System templates:** Standard templates provided by default for all accounts.
- **My presets:** Matrices you have saved yourself (selecting and editing them requires Premium).

Back to the overview: [Decoders](./decoder.md).
