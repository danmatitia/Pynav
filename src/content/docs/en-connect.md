---
key: "connect"
lang: "en"
slug: "check-pypilot-connection"
title: "PyNav will not connect: what to check"
description: "Troubleshoot a missing pilot, empty dashboard or interrupted connection."
related: ["pypilot", "repeater", "boat-network"]
---

## Before checking

- Keep the pilot **in standby**.
- Change **one setting at a time**.

## Choose your symptom

- **pypilot not found**: check Wi-Fi, host and port. If the pilot’s web interface is enabled, try opening it from the same phone.
- **All NMEA gauges empty**: check source power, format, TCP/UDP, address and port. The pypilot and NMEA connections are separate.
- **One gauge empty**: check that the sensor supplies that reading and the gateway forwards it in the chosen format.
- **Wrong value**: compare the same measurement and unit on both displays.
- **Readings freeze as you move**: return near the access point; if updates resume, check Wi-Fi coverage.
- **Failure after changing networks**: find the equipment’s current address in the router; update the PyNav host if needed.

## Wi-Fi connected, but devices do not respond

- Avoid a guest network that isolates devices; allow communication on the onboard network.
- On iPhone/iPad, check PyNav’s **Local Network** permission when requested.
- For the network layout: [One network to connect everything](../../blog/boat-network-pypilot-gateway-pynav/).

## What to send support

- PyNav version and phone operating system.
- pypilot installation or gateway model and firmware.
- Affected connection and settings, **without passwords**.
- Screenshot and checks already performed.
- Useful references: [pypilot manual](https://pypilot.org/doc/pypilot_user_manual/) and gateway manufacturer documentation, such as [NavLink2](https://digitalyacht.support/product/navlink2/).
