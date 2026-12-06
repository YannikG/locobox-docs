---
sidebar_position: 8
id: artikel-sets
title: Manage article sets
description: Create article sets as trade units with several articles, link them, and synchronise finance and storage values.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Manage article sets

An **article set** represents a commercial trade unit with several component models, for example a starter set or a train set. Each **article** it contains is a separate physical model with its own manufacturer and article number.

**Navigation:** Main menu **Collection** → **Article sets**.

<LimitsPlanNote />

## Basics of sets and articles

An article set groups several individual articles under one shared product name. An article can belong to **at most one set**. If you own two identical packs (for example two identical starter sets), you record two separate article sets, each holding its own models.

## Set overview

The overview table lists all active article sets. The row actions offer **View** and **Edit**. For filtering and sorting you can use criteria such as manufacturer, article number, description, number of articles and purchase price.

## Create a new set

1. In the list view, click the **Create article set** button.
2. In the **General** tab, enter the required details **Manufacturer** and **Article Number**, and optionally a **Description**. Both required fields suggest existing manufacturers and set article numbers as you type.
3. In the **Finance** and **Storage** tabs, add any master data.
4. Finish with **Save**.

![Set form with the tabs "General", "Finance" and "Storage"; the recalculation dialog where needed](/img/handbuch/artikel/artikelset-formular.webp)

The entry form has the tabs **General**, **Finance** and **Storage**. If a tab contains invalid values, it is marked with a warning icon. Clicking **Save** automatically focuses the first tab with validation errors.

Individual articles are assigned afterwards, in the edit view.

## Edit a set

In the edit view you can maintain master data, finance, storage and the make-up of the articles in the set.

### Finance and storage

In the set you can enter **Purchase Cost**, **Purchase Date**, sold status (**Is Sold**) and **Location** just as for individual articles.

### Assign articles

- **Add articles** opens the selection dialog **Add articles to set**. It shows only articles that do not already belong to a set.
- After you select the records you want, assign them with **Link selected**.
- The linked articles are added to the table of set articles.

Added or removed articles are first only staged. They are saved permanently only when you click **Save** in the set form (message: "Save the set to apply changes to member articles."). If you leave the form with unsaved changes, a prompt appears.

### Remove an article from the set

Use the row icon in the set's article table to remove the link. The article stays in the collection as a separate record.

## Set detail view

![Article set detail view with finance, storage and the table of set articles](/img/handbuch/artikel/artikelset-detailansicht.webp)

On a linked article, the detail view and the edit view show the set's manufacturer and article number in the catalogue line.

The detail view of an article set is read-only, with a header for master data (manufacturer, article number, description), information cards for finance and storage, and the table of the models it contains, with a jump to the article details.

### Migration check for automatically created sets

If sets were generated automatically from set numbers by earlier software versions, the detail view shows the **Migration review** badge. After checking the details, you can confirm the status with **Mark migration reviewed**. A dialog warns that the badge will be removed permanently. Confirm with **Continue**.

## Assign an article to a set (from the article form)

You can assign an article to a set directly in the [article editor](artikel-bearbeiten.md). In the **General** section, **Link existing set** and **Create set** are available. If a link already exists, **Change set** lets you reassign it.

If you create a new set directly in the article form, it is only created when you save the article (notice: "The set is created only when you save this article."). If the option **Stay on this form after saving** is active when you create articles, the set assignment stays preselected for the next article.

### Remove the set link from an article

**Unlink set** in the **General** section removes the link, and **Save** applies it. The article stays in the collection.

## Synchronise finance and storage values

If the set has finance or storage values, you can activate automatic takeover when linking:

In the **Finance** and **Storage** sections of the article, choose **Inherit from set** instead of **Enter manually**:

- **Finance:** transfers the proportional purchase price, purchase date and sold status from the set to the article.
- **Storage:** transfers location, shelf and box from the set to the article.

You can control the takeover per article. With finance takeover active, the set's total purchase price is divided equally among all articles that take it over.

If the set's purchase price or the number of articles taking it over changes, the application shows a dialog to recalculate the shares. You can apply the recalculation or cancel it.

## Sell sets

You can mark an article set as sold as a single unit: in the set editor, activate **Is Sold** and fill in the sale details. When you save, the system asks whether to transfer the sale data to all still unsold individual articles that take it over. Articles already sold individually before are not affected.

If only some of the articles it contains have been sold, the list view shows the **Partially sold** badge.

If you declare a single article linked to a set as sold in the [article editor](artikel-bearbeiten.md), the system asks whether this applies only to that item or to the whole set.

## Delete a set

When you delete it, the article set is moved to the [Recycling Bin](../papierkorb/papierkorb.md). The articles that belong to it stay unchanged in the collection. The assignments stay stored in the background: if you restore the set, all its previous models are linked again.

:::note
Deleting a set together with all the articles it contains in one action is not supported. If needed, remove individual articles through article management.
:::

## Restore a set from the Recycling Bin

You can reactivate a deleted set in the [Recycling Bin](../papierkorb/papierkorb.md) under the **Article sets** tab. The links to the articles are fully restored.

## Limits

- On the free plan you can manage a maximum of **five active article sets**.
- An article can belong to only **one set**.

## Related documents

- [Articles](artikel.md): Central article management
- [Edit an article](artikel-bearbeiten.md): Set assignment in the article form
- [Recycling Bin](../papierkorb/papierkorb.md): Restoring deleted article sets
