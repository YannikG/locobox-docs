---
sidebar_position: 2
id: drucken-qr-code
title: Print QR codes
description: Generate a PDF grid of QR codes to label packaging or display cases.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Print QR codes

**QR code grid** creates a print-ready document with a grid of QR codes for selected models. Use it to prepare labels or display case captions, so you can open models directly in Locobox by scanning with a smartphone.

In the app, the hint text reads: "Printable PDF with QR codes for selected articles in a grid."

You reach it via [Print reports](drucken-uebersicht.md). The **QR code grid** is a Premium function. Without an active plan, the button points to the upgrade options.

<LimitsPlanNote />

## Select articles

Open it via **Reporting** → **QR code grid**. Selecting articles works as it does for the [address list](adressliste.md): apply filters, select rows. Unsold items are preselected by default; with Premium you can also narrow the list by [labels](../artikel/artikel-labels.md). If no record is selected, the system blocks the export and shows **Select at least one article.**. The counter line shows the total number of results and the number selected.

## Configuration options

![Settings with "Content on the label" and "QR code size"](/img/handbuch/drucken/qr-einstellungen.webp)

Under **Settings** you can set the following:

- **Content on the label:** Controls whether only the QR code is printed, or the manufacturer and article number as well:
  - **QR code only**
  - **QR code with article title**
- **QR code size:** Edge length of the code in centimetres. It lets you balance a compact sheet layout against the best scanning distance.

## Creating the document

The **Generate PDF** button creates the document and starts the download. Each QR code refers to the respective collection article, so scanning it with a mobile device opens the detail view directly.

See also: [Articles](../artikel/artikel.md), [Print reports](drucken-uebersicht.md).
