---
key: "boat-network"
lang: "en"
slug: "boat-network-pypilot-gateway-pynav"
title: "One network to connect everything"
description: "Bring pypilot, your NMEA gateway and PyNav onto the same onboard network."
related: ["pypilot", "repeater", "connect"]
---

## Give your devices a common network

Switching between a gateway’s Wi-Fi and the pilot’s Wi-Fi makes using both awkward. A shared onboard network lets the phone reach both devices. Internet access is not required for these local connections.

**Instruments → gateway → onboard network ← pypilot and your phone**

This describes network access. Data forwarding to pypilot is a separate software configuration.

## Prepare the network

At the dock, keep the pilot in standby and record the current settings before making changes. Identify how to restore access to each device.

Use a router or access point that allows devices to communicate with one another. Check whether each Wi-Fi device supports joining an existing network in Client or Station mode.

## Connect the equipment

1. Configure the onboard Wi-Fi and DHCP service on your router.
2. Use the gateway’s manual to join that network. Find its new address in the router and check access from your phone.
3. Connect pypilot to the same network using the instructions for your installation, such as tinypilot or OpenPlotter.
4. Join that Wi-Fi from your phone. Enter the correct settings separately for pypilot and the NMEA source in PyNav.
5. Once working, consider DHCP reservations in the router so equipment receives consistent addresses. Restart in a controlled situation and recheck both connections.

See the [pypilot manual](https://pypilot.org/doc/pypilot_user_manual/) and your gateway’s documentation. The [NavLink2 support guide](https://digitalyacht.support/product/navlink2/) illustrates joining an existing network; its instructions apply to that product.

## Check each connection independently

First compare pypilot’s status with your normal controller. Then, in Pro, compare one NMEA reading with an onboard instrument. Check reception from the places where you use the phone.

A reachable pilot does not prove that the NMEA feed works. A wind reading in PyNav does not prove that the pilot receives it. Follow the [pilot guide](../../guides/pypilot-remote/) or [dashboard guide](../../guides/nmea-repeater-iphone/) for the appropriate app setup.
