---
key: "connect"
lang: "en"
slug: "check-pypilot-connection"
title: "PyNav will not connect: what to check"
description: "Troubleshoot a missing pilot, empty dashboard or interrupted connection."
related: ["pypilot", "repeater", "boat-network"]
---

## Start with the symptom

Keep the pilot in standby while checking. Change one setting at a time.

| Symptom | Check |
|---|---|
| pypilot cannot be found | Check Wi-Fi access to the pilot computer, then the host and port of the pypilot connection. If its web interface is enabled, try opening it from the same phone. |
| Every NMEA gauge is empty | Check source power, output format, TCP/UDP transport and port. A working pypilot connection does not validate the separate NMEA connection. |
| One gauge is empty | Check that the sensor supplies that reading and the gateway forwards it in the selected format. |
| A reading looks wrong | Compare the same measurement and units on both displays. |
| Readings freeze when you move | Return near the access point. If updates resume, check coverage where you normally use the app. |
| A connection fails after changing networks | Find the equipment’s current address in the router and update the host in PyNav if needed. |

## Wi-Fi is connected but devices do not respond

A guest network may isolate devices. Check that the onboard network allows communication between them. On iPhone or iPad, also check PyNav’s **Local Network** permission when requested.

For the network layout, use [One network to connect everything](../../blog/boat-network-pypilot-gateway-pynav/).

## If the issue remains

Prepare your PyNav and phone system versions, pypilot installation or gateway model and firmware, the connection settings without passwords, and a screenshot of the symptom. Include the checks you have already tried.

Use the [pypilot manual](https://pypilot.org/doc/pypilot_user_manual/) for pilot-specific issues and your gateway manufacturer’s documentation for NMEA connectivity. The [NavLink2 support page](https://digitalyacht.support/product/navlink2/) provides one example of mobile NMEA checks.
