---
title: "Alvuna · Home Assistant on your TV"
description: "Alvuna puts your Home Assistant home on the TV: rooms, lights, scenes, cameras and weather, laid out for the remote. Paired with a code, no dashboard to build."
url: https://alvuna.shipapp.pl/en/
---

# Your home on the TV.

Alvuna brings Home Assistant to the big screen: rooms, lights, scenes, cameras and weather, laid out for the remote. No dashboard to build, nothing to type on the TV.

Get started [Code on GitHub](https://github.com/endurance71/alvuna) [Get it on Google Play](https://play.google.com/store/apps/details?id=app.alvuna.tv&hl=en)

Google TV and Android TV · LG webOS · also runs in the TV's browser

**The whole home on one screen** Security, cameras, what is running, scenes and rooms. The layout builds itself from Home Assistant's areas.

This is the real app with a sample home. Move the mouse onto the screen to drive it yourself.

How it works

## Three steps and your home is on screen.

The TV never gets your password. It shows a code, and you confirm it in Home Assistant, where you are already signed in.

### Add Alvuna

In Home Assistant: Settings → Marketplace. No restart needed to install.

Alvuna Integration · Home Assistant on your TV

Download

### Open the app on the TV

Alvuna finds Home Assistant on your network and shows a code. On Google TV and Android TV, get it from [Google Play](https://play.google.com/store/apps/details?id=app.alvuna.tv&hl=en).

Pair this TV

K 7 M 4 Q X

### Type the code in Home Assistant

Settings → Devices & services → Discovered → Alvuna TV. A moment later the TV shows your home.

Code from the TV

K7M4QX

Submit

Features

## A ready layout that knows your home.

### Lays itself out

Rooms from Home Assistant's areas and floors, each with its lights, blinds and thermometer. Cameras, people, weather and whatever is running fall into place. Add a device and the TV shows it right away.

### A room in a side panel

Lights with brightness, blinds, temperature and humidity. All with the remote, no menus to dig through.

### Cameras and the doorbell

Every camera full screen. When someone rings, an automation puts the front door on every TV.

### Knows what needs attention

An open window, a leak, a low battery, finished laundry, tomorrow's bin collection. All in one panel on the left.

### Hide what you don't need

Hold OK on a tile, or use the Alvuna panel in Home Assistant: hide, rename and reorder. No YAML.

### Several homes on one screen

Your flat, your parents' house, the summer cabin. Each paired on its own, one press to switch.

### Kind to OLED screens

Dimming, a screensaver with a wandering clock and an invisible pixel shift. Smooth animation even on an ordinary TV.

Every screen

## The same home on a phone, a laptop and a tablet.

The Dom panel in Home Assistant shows the same layout as the TV and fits the screen it is on. The tiles you hide and the names and order you set in the Alvuna panel apply everywhere. No YAML.

### Laptop

In the browser, at your Home Assistant's address. Tiles in four columns, the tab bar at the bottom.

### Wall tablet

A kiosk app opens the Dom panel full screen. Clock, weather, scenes and rooms in one view.

### Phone

In the Home Assistant app. Tabs under your thumb.

[Try the Dom panel](https://alvuna.shipapp.pl/dom/?lang=en)

A sample home that runs in your browser. The Dom panel is in the integration from version 0.1.0.

Made for the remote

## Designed for the sofa, not the mouse.

Alvuna is not a Home Assistant page blown up for the TV. Every screen was designed from scratch for the remote and for a few metres away.

01

### Arrows, OK and Back

Every screen works with the arrows alone. Back always closes what opened, and from the first row returns to the TV.

02

### Focus you can always see

The focused tile grows and lights up. Settings add an outline in the accent colour.

03

### Readable from the sofa

Drawn for 1920 × 1080 seen from a few metres: no text smaller than 24 pixels, large tiles.

04

### Panels instead of pages

Details slide in from the side while the home stays behind. You never get lost and always know the way back.

05

### Hold OK

A tile's menu without going into settings: hide what you don't need.

06

### Magic Remote works too

The pointer focuses a tile, a click is OK and the wheel scrolls the rows.

### Smooth on an ordinary TV too

Only movement and opacity animate, and the graphics chip does that work. The screen redraws only what changed, and the frosted glass is painted once instead of blurred live every frame. The app's files are compressed, and its icons come from your own Home Assistant.

### Options for slower TVs

In Settings on the TV, with the remote:

- **Tiles** Frosted glass (the prettiest), Transparent or Solid colour (the lightest).
- **Animations** Turn them off under Performance when the TV can't keep up.
- **Screensaver** After 1 to 60 minutes or never, with dimming before it.
- **OLED care** Every 3 minutes the picture moves a few pixels.
- **Exit** The app closes itself when nobody uses the remote.

Privacy

## Your home stays yours.

Alvuna has no cloud of its own. The TV talks only to your Home Assistant, and we receive no data at all.

[Privacy policy](https://alvuna.shipapp.pl/en/privacy.html)

- No account, no sign-up, no ads.
- No tracking: this page only counts anonymous visits, without cookies.
- Each TV gets its own user, without admin rights.
- Remove a TV in Home Assistant and its access is gone at once.
- Open source: anyone can check what it does.

Help

## Questions

**What do I need?**

Home Assistant 2025.1 or newer and a TV with Google TV or Android TV (the app is on [Google Play](https://play.google.com/store/apps/details?id=app.alvuna.tv&hl=en)) or an LG TV with webOS. On any other TV Alvuna runs in the browser at your Home Assistant's address followed by /alvuna/tv/.

**Do I have to set anything up?**

No. The layout comes from the areas, floors and devices you already have in Home Assistant. Anything you don't need you hide in the Alvuna panel, or by holding OK on its tile.

**Can the TV control everything?**

The TV gets a user of its own without admin rights. By default it connects only on your local network; access from outside the home is something you allow yourself when pairing.

**How do I disconnect a TV?**

Delete the Alvuna TV device under Settings → Devices & services; its access ends immediately. On the TV itself you can also sign out under Settings → Connection.

**What does it cost?**

The Home Assistant integration is free and open source under the MIT licence. If it is useful to you, you can [buy me a coffee](https://buymeacoffee.com/endurance71).

[Report a problem](https://github.com/endurance71/alvuna/issues) [kontakt@shipapp.pl](mailto:kontakt@shipapp.pl) [Buy me a coffee](https://buymeacoffee.com/endurance71)
