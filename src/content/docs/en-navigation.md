---
key: "navigation"
lang: "en"
slug: "read-navigation-data"
title: "Read your navigation data"
description: "Distinguish heading, course, speeds and waypoint information."
edition: "pro"
related: ["repeater", "pilot-controls"]
---

## Before reading the values

- **Pro**: connect the NMEA source and check incoming navigation data.
- Check the unit, data source and updates.
- Do not treat a frozen value as a current measurement.

## Understand the indications

- **Heading**: the boat’s orientation; distinguish true and magnetic heading.
- **COG**: course over ground; it may differ from heading.
- **SOG**: speed over ground. **STW**: speed through water.
- **Latitude / longitude**: received position; check the coordinate format.


![Nav view with true heading, magnetic heading, course and speeds](../../assets/guides/navigation-values.webp)

*In Nav: HDG TRUE / MAG for heading, COG for course, STW / SOG for speeds. Compare labels as well as numbers.*

## Read an incoming waypoint

- **BTW**: bearing to waypoint; **DTW**: remaining distance.
- **XTE**: cross-track error; also check the arrival indicator when available.
- These indications require the corresponding data from your installation: displaying them does not create a route or waypoint.
- Pilot navigation modes require suitable pypilot configuration; see [pilot controls](../control-adjust-autopilot/).
- Keep your usual navigation equipment and maintain a lookout.
