---
sidebar_position: 10
id: artikel-externer-import
title: Import an article from an external source
description: Take over article data from external web links and save it as a new article after checking it.
---

# Import an article from an external source

Specific web links (for example from model railway catalogues, community databases or specialist retailers' pages) let you copy article master data straight into Locobox.

**Features of the link:** The URL contains structured parameters for manufacturer and article number, plus optional details such as type or model designation.

## Import process

1. Open the import link from the external source.
2. If you are not signed in, the system redirects you to the login and returns to the import automatically after successful authentication.
3. On the **Dashboard**, a dialog opens with the data that was read.
4. After reviewing the attributes, the **Continue to form** button takes you to the prefilled entry form.
5. Add any missing details in the form and secure the record with **Save**.

**Important:** A new collection article is only created by the final **Save** in the form. The preview dialog does not write anything. The notice in the dialog reads: "You can review and edit the article in the form afterwards. Nothing is saved automatically."

## Preview dialog

The window is titled **Provided details** and lists the fields that were passed on:

| Field | Handling |
| ----- | -------- |
| **Manufacturer** | Copied to the form (required field) |
| **Article Number** | Copied to the form (required field) |
| **Set number** | Optional |
| **Type** | Optional |
| **Number** | Optional (in the link as model number) |
| **Owner** | Optional (in the link as operator) |
| **Country** | Optional |
| **Min Radius** | Optional, dimension in **mm** |
| **Length Over Buffer** | Optional, dimension in **mm** |

If **Manufacturer** or **Article Number** is missing, the process stops with the error message "The import link is incomplete. Manufacturer and article number are required."

The **Cancel** button closes the window without taking over any data. The application confirms the cancellation with "Import cancelled. No article was created."

## Follow-up

An article created this way has the same functions as manually entered stock: editing master data, uploading images and linking to decoders or trains (see [Edit an article](artikel-bearbeiten.md)).

## System limits

- The import is limited to tabular master data. Media, decoders, categories and finance data are added afterwards in the form.
- The entry form points out external sources, for example with messages such as "Source: Community. Please review the details carefully before saving." or "Source: External import. Please review the details carefully before saving."

## Related documents

- [Articles](artikel.md): Central article overview
- [Edit an article](artikel-bearbeiten.md): Form for editing articles
- [Import articles via CSV](artikel-csv-import.md): Bulk import from a CSV file
