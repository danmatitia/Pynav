---
key: "wifi"
lang: "en"
slug: "nmea-2000-wifi"
title: "Which gateway should you use with PyNav?"
description: "Check the gateway output format before choosing a connection profile in PyNav."
related: ["repeater", "formats"]
status: "protocol"
---

## Follow the data from sensor to app

The sensor sends a message onto the NMEA 2000 network. The gateway then publishes a feed over the IP network. PyNav reads the gateway output. The NMEA 2000 Wi-Fi label alone does not identify the format that reaches the app.

## Check the format and transport

Look up the network output in the manual for your exact model. Record its format, address, port and transport. A feed translated to NMEA 0183 sentences may expose different readings from a raw NMEA 2000 feed. Check which readings the gateway forwards and which ones PyNav can display.

## Compare two gateway candidates

Consult the [Yacht Devices YDWG-02 manual](https://www.yachtd.com/downloads/ydwg02.pdf) and the [Digital Yacht NavLink2 support guide](https://digitalyacht.support/product/navlink2/) for the modes offered by each device. These are candidates for testing. PyNav compatibility by model has yet to be documented here.

## Before buying

Ask the manufacturer for the exact network output format, transport and readings supplied by that model and firmware. Check that the matching profile exists in your PyNav version.

**No model is presented here as tested with PyNav.** A shared protocol is a starting point, not a test result. The models above are candidates to verify, rather than validated purchase recommendations.

Already have a gateway? Follow the [dashboard guide](../../guides/nmea-repeater-iphone/) to configure the app. For the difference between feeds, see [NMEA 0183 or NMEA 2000](../../blog/nmea-0183-vs-2000/).
