---
sidebar_position: 1
id: adressliste
title: Print the address list
description: PDF overview with images, master data and digital addresses for each article.
---

# Print the address list

The **Address list** generates a print-ready PDF document. For each selected article it shows a photo, key details and all assigned decoder addresses. This lets you look up digital addresses quickly at the layout, without opening the article details.

In the app, the description reads: "PDF with image, article details, and all decoder addresses per article."

## Selecting articles and creating the document

You reach the page via **Reporting** → **Address list**. It provides a filterable article table.

![Address list selection page with article table and selected rows](/img/handbuch/drucken/adressliste-auswahl.webp)

1. Use the filters to narrow down the results. Unsold models are preselected by default; you can adjust the filter settings freely. With an active Premium plan, you can also filter by [labels](../artikel/artikel-labels.md).
2. Select the records you want in the table. The checkbox in the table header selects all models that match the filter at once.
3. The header shows how many models are selected and how many results the filter returns in total.
4. **Generate PDF** starts the generation. The browser then downloads the file as `address-list.pdf`.

If no records are selected, the system shows **Select at least one article.** and the export button stays disabled.

**Back** takes you to the previous view.

## Structure of the document

The document is in portrait format and contains a table with the columns **Image**, **Article** and **Address(es)**. Decoders without a valid digital address appear with an empty field or a placeholder.

The document is sorted mainly by the assigned decoder addresses. Models without a digital address are listed at the end.

## Further reading

- [Print reports](drucken-uebersicht.md): overview of all print functions
- [Print QR codes](drucken-qr-code.md): grid print for scan labels
- [Articles](../artikel/artikel.md): article management and master data
