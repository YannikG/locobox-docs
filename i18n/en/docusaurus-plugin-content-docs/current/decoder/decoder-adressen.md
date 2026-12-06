---
sidebar_position: 5
id: decoder-adressen
title: Managing decoder addresses
description: Assigning addresses, suggested free addresses and notices for duplicate addresses.
---

# Managing decoder addresses

Every digital decoder has an **address** on the model railway layout (for example DCC). Locobox helps you find free addresses and reports any duplicates.

## Choose a protocol first

Address suggestions only appear once you have selected a **protocol** (for example **DCC**). Until then, no suggestion buttons are available. The selection field is labelled **Select a protocol**.

## Suggested free addresses

After you select a protocol, the form generates up to five buttons with free addresses in the valid range, under the heading **Suggested free addresses**.

![Address field with a selected protocol, suggested free addresses and an availability or warning notice](/img/handbuch/decoder/decoder-adressen.webp)

- Clicking a suggestion fills in the address field automatically.
- For an unused address, the system shows the notice **This address is available.**

## Entering an address manually

When you type an address, the system checks the value straight away:

| Situation | Feedback | Can you save? |
| --- | --- | --- |
| Address not in use | **This address is available.** | Yes |
| Address already used by another decoder | **This address is already in use.** | Still yes |
| Address outside the protocol's range | **Address is outside the valid range for the selected protocol.** | Only after you correct the value |

Important: duplicate addresses are technically allowed. The message is for information only, for example for deliberate multiple traction or to avoid accidental duplicates.

## Where the notices appear

- **Decoder list:** Addresses used more than once are highlighted in colour. Tooltip: **This address is used multiple times.**
- **Detail and edit view (Overview tab):** A notice directly at the address field (**This address is already in use.**).

## Article and decoder are separate

The digital address belongs to the **decoder**, not to the physical rolling stock. A linked [article](../artikel/artikel.md) shows the decoder in its details; the address is managed entirely on the decoder.

Navigation: [Finding and filtering decoders](./decoder-liste.md) · [Decoders overview](./decoder.md)
