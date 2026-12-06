---
sidebar_position: 6
id: artikel-csv-import
title: Importing articles from CSV
description: Import article collections from a CSV file with file check, column mapping and preview.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Importing articles from CSV

The **Import CSV** feature lets you load larger article collections from a CSV table into Locobox in one go.

**Navigation:** Main menu **Collection** → under **Articles**, the entry **Import CSV**.

The wizard guides you through the import in four steps: **File**, **Mapping**, **Preview** and **Execute**. The **Close** button cancels the process; **Build Preview** and **Run Import** control the rest of the flow.

![CSV import wizard (File, Mapping with both tabs, preview table, Execute)](/img/handbuch/artikel/csv-import.webp)

<LimitsPlanNote />

## 1. File

- **Choose CSV** selects a valid CSV file (step title: **Select CSV file**). You can select one file per import run.
- The first row of the file must contain column headers. The system skips completely empty rows automatically.
- Once the file has been analysed, the file name appears under **Selected file**.

Under **CSV format guide** you will find the format rules for the data types:

- **Required fields:** Every data row must contain values for **Manufacturer** and **Article Number**.
- **Yes/no values:** `ja` or `nein` are recommended. `true` / `false`, `1` / `0` and `yes` / `no` are also accepted.
- **Numbers:** Dot or comma as decimal separator (for example `329.90` or `329,90`).
- **Date formats:** Preferably in the format **DD.MM.YYYY** (Swiss notation).
- **Country codes:** Two-letter ISO codes (for example `CH`, `DE`, `FR`). Historical codes: `DD` for East Germany, `SU` for the Soviet Union, `YU` for Yugoslavia.
- **Electric system:** Text values or numeric codes as described in the guide (**Other**, **DC**, **AC**).
- **Scale:** Defined model-building abbreviations such as `H0`, `N`, `Z`. Unknown values stay empty.
- **Packaging:** Name or code, for example `OVP` or `10`. Valid values are **OVP** (10), **Replacement packaging** (20), **No packaging** (30) and **Not specified**.
- **Condition:** Name or code, for example `Used` or `20`. Valid values are **New** (10), **Used** (20), **Refurbished** (30) and **Damaged** (40).
- **Features:** Separate several values with `|` or `;`. Valid values are **Interior lighting**, **Tail light**, **Smoke generator** and **Digital pantograph** (also in the English spelling `interior_lighting`, `tail_light`, `smoke_generator`, `digital_pantograph`). An empty cell means no features; the preview reports unknown values as row errors.
- **Notes:** Free text, also over several lines. Put multiline values in quotation marks so that the line breaks are kept. The mapping automatically recognises column headers such as `Bemerkung`, `Bemerkungen`, `notes` or `comment`.
- **Decoder interface:** A text such as `Next18` or `PluX22` sets the interface to **Yes** with that name. An entry such as "no interface (wired)" sets **Has decoder interface** to **No**. The mapping recognises column headers such as `Decoder-Schnittstelle` or `Schnittstelle`.
- **Warranty:** Optionally, the **Warranty** switch as well as **Warranty start** and **Warranty end** can be imported through their own columns.

If the file cannot be analysed technically, the message **CSV file could not be parsed.** appears.

## 2. Mapping

In this step, the columns of the source file are assigned to the target fields in Locobox, constant values are defined, or irrelevant columns are excluded (step title: **Map fields**).

- Automatic detection: The application assigns common column headers (for example **Manufacturer**) on its own when reading the file.
- **CSV Headers** tab: For each column found, you choose the target field or select the option **Ignore this column**.
- **Remaining Fields** tab: Attributes not covered by the file can be given a fixed shared value with **Constant** or set to **Ignore**. If you choose **Constant**, you must fill in the input field in the **Constant** column.

The required fields **Manufacturer** and **Article Number** must be covered (either through a column mapping or as a constant value).

Messages in the mapping form:

- **Mandatory fields are missing in the mapping:** Appears as long as manufacturer or article number are not mapped.
- **Mandatory CSV columns contain empty values in one or more rows:** Indicates that required columns have empty cells in some rows. Building the preview stays blocked until the data has been cleaned up.
- Columns that are not assigned are flagged with a separate check message.

## 3. Preview

After you click **Build Preview**, the **Preview import data** section lists all rows with the columns **Manufacturer**, **Article Number**, **Validation** (**Valid** / **Invalid**) and **Row Errors**.

Faulty records block the start of the import. The message states how many rows are faulty. After you correct the file or the mapping, you can rebuild the preview.

## 4. Execute

In the **Run import** step, the **Run Import** button starts the sequential loading of the validated rows.

- A progress indicator shows the rows processed and the current row number.
- If writing a row fails, the process stops and names the faulty row number and the cause of the error. Records already written stay in the database.
- After a successful run, a confirmation message summarises the number of newly created articles.

Images, decoders and categories are not linked during the CSV import; you add these afterwards on the individual articles.

Imported articles are subject to the same quotas as manually recorded ones (see [Usage](../einstellungen/nutzung.md)).

Related manual chapters: [Articles](artikel.md), [Editing articles](artikel-bearbeiten.md).
