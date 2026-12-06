---
sidebar_position: 3
id: artikel-bearbeiten
title: Editing articles
description: The article form and editing, from General to Images, validation and typical system messages.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Editing articles

The article form is used to record new articles and to maintain existing records. You open it from the [article list](artikel-liste.md) or from the [detail view](artikel-detailansicht.md) with the **Edit** button. To record a new article, use **New** in the article list (**Collection** → **Article list**).

Basics and links: [Articles](artikel.md).

<LimitsPlanNote />

## Header

- When you record a new article, the heading is **New**; for existing records it is **Edit**.

## Options when recording a new article

- **Stay on this form after saving** switch: When the switch is on, the article details and images stay filled in after saving, so you can record a follow-up article. A **Notes** entry is kept. Existing **Decoder** links are reset. The hint text reads: "After saving, keep the same article details and images to add another article. Decoder links are cleared each time." When the switch is off, the detail view of the newly created article opens straight after saving.
- If the form was pre-filled through an external import or from the community, a notice points to the data source, for example "Source: Community. Please review the details carefully before saving." or "Source: External import. Please review the details carefully before saving.".

## Toolbar

- **Back** and **Cancel** leave the form. If there are unsaved entries, the confirmation prompt "You have unsaved changes. Do you really want to leave?" appears.
- **Save** stores the data once all required fields are filled in correctly. The button stays disabled while validation errors exist. After a successful save, a confirmation message appears.

## Form tabs

The form is divided into six tabs. On a phone, the **Save** button stays fixed at the bottom of the screen; from tablet width upwards it is in the toolbar. The selected tab is shown in the address bar; after a reload, the same tab opens again.

![Article form with the tabs General, Rolling stock & model, Finance & storage, Images, Decoder and Attachments](/img/handbuch/artikel/artikel-formular.webp)

1. **General**  
   **Manufacturer** and **Article Number** are required. The **Packaging** field and the multi-line free-text field **Notes** (for example "LED retrofitted") are in the same area. The note appears in the [detail view](artikel-detailansicht.md), not in the table, the filters or reports.  
   ![General tab with the Notes field](/img/handbuch/artikel/artikel-formular-bemerkung.webp)

   In the **Article set** area, you can assign the article to an [article set](artikel-sets.md) with **Link existing set** or **Create set**. If a link already exists, **Change set** and **Unlink set** are available. The **Finance** and **Storage** sections then offer **Inherit from set**.  
   Below that is the card for **Categories** and **Labels**: assign [categories](../kategorien/kategorien.md) through the multi-select field (placeholder **Select categories**). Without an assignment, "No categories linked." appears. Under **Labels**, you can add coloured [labels](artikel-labels.md) with **Select labels** (at most five per article; hint "Maximum of 5 labels per article."). Labels are a Premium feature; on the free plan, a lock icon shows that they are locked. With Premium, **Create** lets you create a new label directly in the **Add Label** dialog.

2. **Rolling stock & model**  
   The **Rolling Stock** area contains the optional details **Owner**, **Type**, **Number**, **Full vehicle number**, **Color**, **Country** and **Epoch**.  
   For the **Full vehicle number**, three modes are available:  
   - **UIC:** Enter the first eleven digits; the system calculates the twelfth check digit automatically. Hint texts: "Enter 11 digits. The check digit is added automatically." and "The UIC check digit is invalid.".  
   - **Manual:** Free-text field for other numbering systems.  
   - **None:** Removes the full vehicle number.

   The **Model Details** area contains **Electric System**, **Scale**, **Min Radius**, **Coupler**, **Features** as well as the dimensions (**Length Over Buffer**, **Width**, **Height**, each in **mm**). The **Scale** drop-down list groups the scales by gauge, such as **H0 and H0 narrow gauges** or **N and N narrow gauges**.  
   In the **Features** multi-select field, you can mark four features with an icon: **Interior lighting**, **Tail light**, **Smoke generator** and **Digital pantograph**. The search in the field also finds parts of the name. Features only record that a feature is present, not how it is controlled.

   ![Rolling stock & model tab with the Features multi-select field](/img/handbuch/artikel/artikel-formular-ausstattung.webp)

3. **Finance & storage**  
   The **Finance** area records **Purchase Date**, **Purchase Cost**, **Condition**, **Purchased From** and **Is Sold** (**Yes** / **No**).  
   If **Is Sold** is set to **Yes**, **Sell Cost** and **Sell Date** become required fields. If the sell date is earlier than the purchase date, the system reports "Sell date cannot be before purchase date.".  
   If an article marked as sold is still assigned to a train, the warning "This article is still linked to a train. You can still save and remove the link later in the train." appears.  
   Negative amounts are not allowed for purchase and sale prices.  
   In the **Warranty** area, the **Warranty** switch records whether a manufacturer warranty exists. When it is on, **Warranty start**, **Warranty duration** and **Warranty end** appear:
   - If a **Purchase Date** is recorded, the system takes it over once as the warranty start. Later changes to the purchase date no longer change the warranty start.
   - The **Warranty duration** offers the shortcuts **+1 year** to **+6 years** (preselected: **+2 years**) as well as **Custom**. The system calculates the warranty end from the start and the duration.
   - If you change the **Warranty end** by hand, the duration switches to **Custom**.
   - If the warranty end is before the warranty start, "Warranty end cannot be before warranty start." appears and **Save** stays disabled.
   - When you switch the switch off, the system removes the start and end dates.

   ![Finance & storage tab with the Warranty area, duration "+2 years"](/img/handbuch/artikel/artikel-formular-garantie.webp)

   The **Storage** area contains **Location**, **Shelf** and **Box**.

4. **Images**  
   Select and upload the **Main Image** and the **Flipped Image**. You can reset a selection you have made with **Clear**. According to the system hint, newly selected image files are only transferred when the article is saved: "Choose images; they are uploaded when you save the article.".

5. **Decoder**  
   Link existing or new [decoders](../decoder/decoder.md) with **Link decoder** or **Quick Create Decoder**. Newly created decoders are permanently linked when the article is saved.  
   Below the decoder table, the **Decoder interface** area records whether the article has an interface for a decoder:
   - **Has decoder interface:** **Yes** or **No**. If **No**, the article counts as wired, and the detail view shows "no interface (wired)".
   - **Decoder interface:** If **Yes**, you can choose the type of interface, for example **NEM 651**, **Next18** or **21MTC**. Custom names are also allowed; names already recorded appear as suggestions.

   This setting is independent of whether a decoder is already linked, and applies to all articles, not only locomotives.

   ![Decoder tab with "Has decoder interface" Yes and the interface PluX22](/img/handbuch/artikel/artikel-formular-decoder-schnittstelle.webp)

6. **Attachments**  
   Manage external links with **Document type**, **Label** and **URL**. The **Add document** button opens the entry dialog; existing entries can be changed with **Edit document link**. Supported types: **Manual**, **Warranty**, **Invoice**, **Custom**. Default hint when the list is empty: "No document links recorded yet.".

## Validation and error messages

- **Required fields**: Empty required fields are marked with the text "This field is required.".
- **Form errors when saving**: If validation errors are open, the notification "Please check the highlighted fields before saving." appears. Tabs with errors carry the marker "Tab has errors"; after a failed save, the first affected tab opens.
- **Document URL**: The app answers invalid web addresses with "Please enter a valid URL starting with http:// or https://.".
- **Image upload**: Problems with file size or format produce corresponding system messages, for example "Image upload failed. Please try again." or "The image is too detailed to fit within the 6 KB limit. Try a simpler or cropped photo.".

## Data import and bulk editing

- Importing several records from a file: [Importing articles from CSV](artikel-csv-import.md).
- Changing several articles at once: [Bulk editing articles](artikel-massenbearbeitung.md).
- Taking over external web data: [Import from an external source](artikel-externer-import.md).
