---
key: "repeater"
lang: "en"
slug: "nmea-repeater-iphone"
title: "Display your boat instruments on your phone"
description: "Set up the PyNav Pro dashboard using your boat’s NMEA data."
related: ["wifi", "connect"]
---

## Prepare the NMEA connection

The dashboard requires **PyNav Pro**, onboard sensors and a compatible network gateway or server. It works without pypilot.

Find the source’s output format, TCP or UDP transport, address and port in its manual. If you need hardware, read the [gateway guide](../../compatibility/nmea-2000-wifi/) first.

## Display one known reading

1. Join the Wi-Fi network that reaches the NMEA source.
2. Enter the source’s NMEA connection settings in PyNav. Menu wording may vary with the app version.
3. In the Pro dashboard, choose a reading already visible on a boat instrument, such as speed over ground.
4. Compare its value and unit. Check for updates when the source measurement changes.

**Expected result:** a known reading appears consistently. If a gauge stays empty, use the [troubleshooting guide](../check-pypilot-connection/).

![Actual PyNav dashboard with wind, speed over ground, course and depth](../../assets/app-store/dashboard.webp)

*App Store screenshot. Available readings depend on your installation.*

## Build a useful screen

Start with the readings you consult most often. Add wind, depth, navigation, engine or tank instruments only when your installation supplies those measurements.

Compare like for like: speed over ground and speed through water are different readings. Check the units too.

## Check reception from the cockpit

From your usual seat, confirm that readings keep updating. A local connection works within your boat’s Wi-Fi coverage; it does not by itself provide remote access from home.

## Explore Pro instruments

Identify your source and settings before unlocking Pro in the app. Pro is currently a one-time lifetime purchase with no subscription; your store displays the applicable price.
