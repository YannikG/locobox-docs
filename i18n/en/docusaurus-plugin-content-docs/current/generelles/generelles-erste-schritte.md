---
sidebar_position: 1
id: generelles-erste-schritte
title: Getting started
description: Getting started with Locobox and basic orientation.
---

# Getting started

You can try Locobox without an account: you enter your first model before signing up. You only need an account to save it.

1. Open the web app [app.locobox.ch](https://app.locobox.ch). Without a session, the welcome screen opens.
2. With **Add your first model**, enter the details of your first model ([Welcome screen](#welcome-screen-add-your-first-model)).
3. Create your account with **Sign up for free**. You must confirm the terms of use and the privacy policy ([Legal](#terms-of-use-and-privacy)).
4. After you sign up, Locobox saves the model, you can choose a currency, **Done** completes the setup, and the [Dashboard](../uebersicht/uebersicht.md) opens.

If you already have an account, choose **Sign in** on the welcome screen (options and password management: [Signing in and out](./generelles-anmelden.md)).

All management functions are available straight away from the Dashboard and the main navigation (**Collection**, **Trains**, **Reporting**).

## Welcome screen: add your first model

The welcome screen guides you through the setup with a step bar. The steps show only a number; a screen reader reads out their names (**Start**, **Model**, **Rolling stock and model**, **Sign up**, **Set up**). A switch changes the language.

![Welcome screen with the title "Welcome to Locobox", the button "Add your first model" and the link "Sign in"](/img/handbuch/generelles/willkommen-start.webp)

1. **Start:** The title "Welcome to Locobox", with the button **Add your first model** and the line "Already have an account?" with the link **Sign in**.
2. **Model:** **Manufacturer** and **Article Number** are required. If one is missing, an error message appears at the field and the cursor jumps to the first missing field. **Next** opens the next step.

   ![Step "Your first model" with the fields Manufacturer and Article Number](/img/handbuch/generelles/willkommen-modell.webp)

3. **Rolling stock and model:** All details are optional. Under **Rolling Stock** you find **Owner**, **Type**, **Number**, **Country** and **Epoch**; under **Model Details** you find **Scale**, **Min Radius** and **Length Over Buffer**. **Back** returns to the previous step with your entries kept, **Next** continues to the final step.
4. **Sign up:** The model appears as a card. You need an account to save it ("Create an account to save it."). **Change model** goes back to the details. **Sign up for free** opens the registration once both checkboxes for the terms of use and the privacy policy are ticked.

   ![Step "Model added" with model card, two checkboxes and the button "Sign up for free"](/img/handbuch/generelles/willkommen-registrieren.webp)

5. **Set up:** After you sign up, Locobox returns to this step ("Set up Locobox"). The message "Saving the model." changes to "Model saved.". Under **Currency**, you can set the display currency. **Done** completes the setup, **Skip** keeps the preset currency (CHF). If saving fails, the model is kept and **Skip** stays available.

Until you sign in, nothing reaches the Locobox servers. The model stays on your own device and expires seven days after your last entry. If you open the confirmation email for your sign-up in a new browser tab, the welcome screen continues there at the step **Set up**.

### With an existing account

If you choose **Already have an account? Sign in** after entering a model, and you have an account that already contains articles, you are asked after signing in: "Keep this model?" ("You added this model before signing in."). **Add to collection** adds the model to your collection, **Discard** deletes it.

### Already signed in

A new account without articles goes from the Dashboard straight to the welcome screen and starts at the step **Model**. The step bar then has three steps (**Model**, **Rolling stock and model**, **Set up**). The model is saved after the details. Accounts with articles are never redirected there. You can restart the setup at any time under **Settings** → **Personal data** ([Account → Initial setup](../einstellungen/konto.md#initial-setup)).

A Locobox import link ([Import from an external source](../artikel/artikel-externer-import.md)) also works without an account: the details prefill the first model, and the process continues at the step **Model**.

## Terms of use and privacy

To sign up, you must tick two separate checkboxes, both unticked at the start:

- "I accept the Terms of Use."
- "I have read the Privacy Policy."

The links open the relevant version in a new browser tab (in the language you chose). Locobox records which version you accepted and when. If a text changes, Locobox asks again at your next sign-in:

![Page "Terms of Use and Privacy" with the checkboxes and the buttons "Accept" and "Logout"](/img/handbuch/generelles/nutzungsbedingungen-akzeptieren.webp)

- The page "Terms of Use and Privacy" lists only the changed texts ("Confirm the current version to keep using Locobox.").
- **Accept** becomes active as soon as all listed checkboxes are ticked, and takes you to the page you had opened before.
- **Logout** ends the session. If you have a paid subscription and decline the new texts, you can first cancel through **Manage billing** in the customer portal.
- The version in force is shown under **Settings** → **Personal data** in the section **Legal** ([Account](../einstellungen/konto.md#legal)).

## Notation in this manual

For consistent orientation, this manual uses the following conventions:

- **Bold** marks buttons, fields or labels in the user interface, for example **Save**.
- "Text in quotation marks" gives the exact wording of system messages in the app.
- An arrow marks menu paths with successive selection steps, for example **Collection** → **Articles**.
