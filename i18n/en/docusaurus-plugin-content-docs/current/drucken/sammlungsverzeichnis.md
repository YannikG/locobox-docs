---
sidebar_position: 3
id: sammlungsverzeichnis
title: Print the collection inventory list
description: PDF inventory of all unsold articles with a cover page for insurers or customs authorities.
---

# Print the collection inventory list

In the app, this report is called **Collection inventory list**. It creates a complete PDF inventory of all unsold models, with an official cover page for insurance or customs evidence.

The description in the app reads: "PDF inventory of all unsold articles with a cover page for insurance or customs."

## Requirements

The collection inventory list requires an active Premium subscription. On the free plan, the function card points to the upgrade options (see [Premium and the free plan](../premium/premium.md)).

## Report configuration

**Reporting** → **Collection inventory list** opens the configuration page. Here you set the cover page and table options. The **Generate PDF** button starts the creation (file name `collection-inventory-list.pdf`).

There is no manual article selection: all unsold articles go into the document, sorted by **Manufacturer** and **Article number**.

The hint text on the configuration page reads: "All unsold articles are included in the PDF. You can optionally customise cover page fields."

## Options

### Cover page

![Options page of the collection inventory list with the cover page fields](/img/handbuch/drucken/sammlungsverzeichnis-optionen.webp)

Under **Options** the following cover page fields are available:

- **Printed name on cover page** (shown in the document as **Collector**)
- **Show reference on cover page:** With **Reference field (label)** (default: **Case number**) and **Reference field (value)**, for example for file numbers from insurers or customs offices
- **Place for signature** and **Signature date** (today's date is preset)

The cover page contains the logo, the document title, the subtitle **Collection inventory for insurance or customs**, a statistical summary (**Article count**, **Total collection value**) and a signature field.

### Table columns

Columns included by default:

- **Manufacturer**
- **Article number**
- **Rolling stock**
- **Purchase cost**

Additional option: **Include purchase date column** (off by default).

All currency values follow the saved [display currency](../einstellungen/waehrung.md).

## Further reading

Overview of all report types: [Print reports](drucken-uebersicht.md).
