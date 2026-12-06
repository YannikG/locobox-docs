---
sidebar_position: 1
id: zuege-komposition
title: Putting a train together
description: Maintain the composition and train details, lock or unlock the name, read the train length over buffer.
---

import LimitsPlanNote from '@site/src/components/LimitsPlanNote';

# Putting a train together

The form for a new or existing train contains the vehicle area **Composition**, the **Train details** and a **Description**.

<LimitsPlanNote />

## Getting started

**New** in the [train overview](zuege.md) or **Edit** on an existing train opens the form. For **New**, the same plan limit applies as in the overview.

The heading shows the title. A new train without a formula is called **New train**. When editing, "edit" is added to the title. If there is no name at all, the title is **Unnamed train**. The toolbar has **Back**, **Cancel** and **Save**.

Below the heading come **Composition**, then **Train details** and finally **Description**. The **Name** is at the top of the **Train details** block.

![Train form with composition, train details and a locked name](/img/handbuch/zuege/zug-formular.webp)

## Train details

New trains start with the **Name** locked. Under the field it says "Automatic from train details." The title is then built from these details. **Enter a name** unlocks the field. If it is still empty, the current formula is already filled in. **Use train details** locks it again and clears the free name.

A known **Service type** appears as a badge with an icon. Free text without a matching icon stays a plain tag. The field accepts suggestions from the list or your own text. The other details are optional: **Train number**, **Line number**, **Marketing name**, **Origin**, **Destination**, **Operator**, **Epoch**, **Operation year** and **Countries**.

Only when you create a train does Locobox take values from the articles you add. Empty **Operator** and **Epoch** fields get the value from the first article. **Countries** is rebuilt by Locobox from all articles in the train until you change the field by hand.

## Train length over buffer

Under the **Composition** heading and above the row of cars, **Train length over buffer** is shown in mm. If some articles have no length, the number changes colour. An info icon then shows the note: "Length over buffer is not accurate because not all articles have length over buffer set." The same icon sits next to the millimetre figure in the overview.

## Articles in the composition

**Add** opens the **Add Articles** dialog, with the same filters as the [article list](../artikel/artikel-liste.md). **Add selected** appends the selected models to the end of the train. Anything already in the composition is not added a second time. The checkbox in the table header selects all rows that match the current filter. The **Categories** column shows the names when the article has any.

The models appear as a row with image and name. Use the **Reorder** handle to move a model to another position. **More actions** or a right-click on the image shows **Use main image**, **Use flipped image**, **Move one forward**, **Move one backward**, **Move to start**, **Move to end** and **Delete**. Before it is removed, the prompt "Are you sure you want to delete this item?" appears.

Sold models are marked **Sold** on the car card.

## Detail view

After you save, Locobox opens the detail view. At the top is **Preview** with the strip, the number of articles and the **Train length over buffer**. Next come **Train details**, **Description** and the article table under **Composition**. In the strip and in the table, the same label **Sold** applies to sold models.

![Train detail view with preview, train details, description and composition table](/img/handbuch/zuege/zug-detailansicht.webp)

## Saving

A train needs a name and at least one article. The name is either typed in freely or comes from the train details. A locked name is enough as soon as the badge or formula produces a title. If the free name is empty, the field shows **Name is required.** While no article is in the composition, it shows **A train requires at least one article.** **Save** only becomes active once both are met and the form has been changed.

**Save** switches to the detail view. **Cancel** and **Back** leave the form. If there are unsaved changes, the prompt "You have unsaved changes. Do you really want to leave?" appears. A new train then goes to the list, an existing one to the detail view.

On the [article](../artikel/artikel.md), **Linked trains** lists the trains the model is part of, each with its own composition strip. **View** opens the train. For deleting and restoring, see [Trains](zuege.md) and the [Recycling Bin](../papierkorb/papierkorb.md).
