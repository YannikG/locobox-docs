---
sidebar_position: 7
id: artikel-massenbearbeitung
title: Edit articles in bulk
description: Select several articles in a guided process, set or clear field values in one go and check them in the preview.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Edit articles in bulk

Under **Article bulk edit** you can apply identical field changes to many articles at once, without opening each record individually.

**Navigation:** Main menu **Collection** → under **Articles**, the menu item **Bulk edit**.

To run it, you must select at least one article and at least one editable field.
The wizard splits the process into four consecutive phases: **Select articles**, **Select fields**, **Set values** and **Preview**.

<LimitsPlanNote />

## Step 1: Select articles

The view provides a filterable article table, like the [article list](artikel-liste.md).

![Step 1 of bulk edit: filtered article table with marked rows](/img/handbuch/artikel/massenbearbeitung-auswahl.webp)

- You can select individual rows for editing with checkboxes.
- The checkbox in the header row marks all records that match the current filter across the whole collection, not just the visible table page.
- A summary at the top shows the total number of matching articles and the number of selected items.

**Next** is only available once at least one record is selected.

**Note:** Changing the filter criteria resets the current article selection.

## Step 2: Select fields

![Step 2: Select fields with the multiple-selection dropdown open](/img/handbuch/artikel/massenbearbeitung-felder.webp)

In this phase you decide which attributes to change on the selected records.

- Use the **Select fields** dropdown to define the target fields.
- Not every data field is released for bulk changes. Complex relations, display-only columns and internal identifiers are excluded.
- On the free plan, the fields from **Model Details** and the **Categories** are available. The notice reads: "Non-premium: Model Details and Categories are available; Labels need Premium."
- The **Categories** field assigns the same [categories](../kategorien/kategorien.md) to all selected articles (hint text: "Select categories to apply to all selected articles."). It replaces the articles' existing categories.
- The **Labels** field is reserved for subscribers and is used to assign or remove [labels](artikel-labels.md) (hint text: "Select labels to apply to all selected articles.").
- Instead of **Set value**, the **Features** field (under **Model Details**) has the modes **Add** and **Remove**. The preview shows the features the article will have afterwards; other Model Details stay unchanged. **Notes**, **Warranty** and **Decoder interface** cannot be edited in bulk.

You can move on to the next step as soon as at least one target field is chosen.

![Bulk edit on the free plan with the field "Categories" and a category selected](/img/handbuch/artikel/massenbearbeitung-kategorien.webp)

## Step 3: Set values

![Step 3: per field, the mode "Set value" or "Clear value" and the value to set](/img/handbuch/artikel/massenbearbeitung-werte.webp)

For each selected field, you choose the operation:

| Mode in the application | Effect |
|---|---|
| **Set value** | The entered value is written to all selected articles. |
| **Clear value** | The existing field content is removed from all selected articles (set to empty). For **Categories**, the system removes all assignments. |

In the **Clear value** mode, the system shows this notice: "Current value will be cleared for all selected articles."

In the **Set value** mode, **Categories** requires at least one selection.

**Restriction:** For the required fields **Manufacturer** and **Article Number**, only **Set value** is available; **Clear value** is disabled.

Depending on the field type, the input needs numbers, dates, yes/no values, selection lists or free text. For text fields, the form offers suggested values from existing stock.

## Step 4: Preview

![Step 4: preview with articles and planned changes, button "Apply bulk edit"](/img/handbuch/artikel/massenbearbeitung-vorschau.webp)

The preview shows the planned changes before the final run.

- The table lists the first ten selected articles as examples, together with the planned changes (columns **Article** and **Changes**). The total count stays visible.
- If the parameters are consistent, the run is enabled.

## Execution and log

The **Apply bulk edit** button starts the update. Before it starts, the system asks "Do you really want to apply this bulk edit?"

![Confirmation dialog "Do you really want to apply this bulk edit?"](/img/handbuch/artikel/massenbearbeitung-bestaetigung.webp)

During the process, a progress indicator shows how many records have already been processed.

When it finishes, the system reports a summary with the number of records updated, processed and, if any, failed.

- If the run has no errors, the number of updated articles equals the total selection.
- Any individual errors are listed separately; successful updates are kept regardless.

If a technical failure occurs, a dialog appears with the message "An unexpected error occurred. Please try again later."

After a successful run, the wizard returns to the first step; the article and field selection is cleared.

If you leave the process early, a prompt warns you about unsaved data.

## Limits and scope

Bulk edit deals only with the basic data of articles. It does not replace individual maintenance of images, [decoder assignments](../decoder/decoder.md), [train compositions](../zuege/zuege.md) or document links.

Central overview: [Articles](artikel.md).
