---
key: "wind"
lang: "en"
slug: "wind-readings-history"
title: "Read wind data and history"
description: "Understand apparent wind, true wind and the wind rose."
edition: "pro"
related: ["repeater", "charts"]
---

## Check incoming readings

- **Pro**: a compatible wind source must send measurements to PyNav.
- Displaying a gauge cannot compensate for a missing sensor or reading.
- If values are missing, check the [instrument guide](../nmea-repeater-iphone/).

## Read the Wind view

- Open the Wind view and consult the **rose** or available readings.
- **AWA / AWS**: apparent wind angle and speed, experienced on the moving boat.
- **TWA / TWS**: true wind angle and speed, when available.
- Check speed units and angle indications before comparing instruments.

![PyNav Wind view: rose, apparent/true readings and chart](../../assets/guides/wind-history.webp)

*In Wind: ROSE for the wind rose; CHART for the chart. The selected period appears above the curve.*

## Read the history

- Use the chart to observe changes over the period available in your version.
- Compare the same measurement; do not mix apparent and true wind.
- To monitor a threshold, create an [alarm](../create-manage-alarms/).
- Wind displayed in PyNav does not guarantee that pypilot receives the data needed for wind mode.
