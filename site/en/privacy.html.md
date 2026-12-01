---
title: "Privacy policy · Alvuna"
description: "What data Alvuna, the Home Assistant app for TVs, processes, and why none of it reaches us."
url: https://alvuna.shipapp.pl/en/privacy.html
---

# Privacy policy

The Alvuna TV app and the Alvuna integration for Home Assistant · effective 24 November 2026

In short: Alvuna connects your TV to your own Home Assistant and nothing else. We have no server your data could reach, the app collects no statistics and shows no ads.

## Who is responsible

Alvuna is published by ShipApp, a brand of MT Hub Damian Motyliński, 76-200 Słupsk, Poland, tax ID (NIP) 8393229228, REGON 521882353. For privacy questions write to [kontakt@shipapp.pl](mailto:kontakt@shipapp.pl).

## How Alvuna works

Alvuna has two parts: an integration you install in your Home Assistant and an app on the TV. The TV reads the state of your home (rooms, devices, weather, camera images) directly from your Home Assistant and sends it commands, such as turning on a light. None of this passes through a server of ours.

## What data is processed, and where

- **On the TV:** the addresses of the Home Assistants the TV is paired with, the names you gave them, access tokens and look settings (wallpaper, tiles, screensaver). They stay in the app's storage on the TV until you remove the app or sign out.
- **In your Home Assistant:** when you pair a TV, the integration creates a separate user for it (without admin rights) and stores your layout adjustments (hidden items, names, order). You control these as the administrator of your Home Assistant.
- **On your local network:** the app looks for Home Assistant on your network so you don't have to type an address with the remote: it listens for its announcement (mDNS), asks for homeassistant.local and, if that finds nothing, checks port 8123 on the addresses of the TV's own subnet. These requests stay inside your network.
- **Sample home:** "Try a sample home" opens the demo from this website (alvuna.shipapp.pl) with made-up devices. It does not connect to your Home Assistant and sends nothing about it.

## What we don't do

- We don't collect personal data or data about your home.
- The app has no analytics, no crash reports sent to us, no ads and no tracking tools.
- We don't sell or share data, because we have none.
- The TV never learns your Home Assistant password: pairing uses a code that you confirm yourself.

## Other companies' services

Alvuna uses no third-party services. If you connect the TV to Home Assistant through remote access (for example Home Assistant Cloud or your own proxy), that traffic goes through that service on its provider's terms. You get the app from your TV maker's store, which processes data under its own policy.

## Deleting data

- On the TV: Settings → Connection → Sign out, or remove the app.
- In Home Assistant: deleting the Alvuna TV device removes the TV's user and its tokens. Removing the Alvuna integration also deletes the layout adjustments.

## This website

alvuna.shipapp.pl uses no cookies or forms, and our server in the European Union keeps no log of visits to it. Traffic passes through Cloudflare (content delivery and protection), which may briefly process a visitor's IP address for security.

We count visits with Cloudflare Web Analytics, as on shipapp.pl. It sets no cookies and identifies no one: we see only totals, that is which pages were opened, from which country and from which referring page, on what kind of device and browser, and how fast the page loaded. The purpose is to know whether anyone visits and what interests them; the legal basis is our legitimate interest (Art. 6(1)(f) GDPR). Cloudflare may process this data outside the European Economic Area as well, under standard contractual clauses.

## Children

Alvuna is not aimed at children and collects no data about any user, children included.

## Your rights and changes

Under the GDPR you may ask whether we process your data and lodge a complaint with the Polish data protection authority, the President of the Personal Data Protection Office (ul. Stawki 2, 00-193 Warsaw), or the authority where you live. Since we keep no user data, in practice all data stays under your control on the TV and in Home Assistant. We will announce changes to this policy on this page, with a new effective date.
