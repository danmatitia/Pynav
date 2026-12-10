---
key: "pilot-controls"
lang: "en"
slug: "control-adjust-autopilot"
title: "Control and adjust your autopilot"
description: "Find your pypilot controls, modes and settings."
edition: "free"
related: ["pypilot", "connect"]
---

## Before using the controls

- **Free**: requires an installed, configured and connected pypilot.
- First connection? Follow the [connection guide](../pypilot-remote/).
- Keep your usual controller accessible and check heading and pilot status.

## Control the pilot

- In the pilot view, locate **engage**, **standby**, **target heading** and **mode** before use.
- Adjust the target heading for your intended maneuver; check that the pilot receives it.
- Select a mode supported by the data reaching pypilot: compass, wind or navigation, depending on your setup.
- Locate rudder angle and available motion data: heel, pitch and roll.

![PyNav pypilot controls showing heading, target and pilot status](../../assets/guides/pilot-controls.webp)

*In Autopilot → CTRL: ENGAGE engages the pilot; STANDBY returns it to standby. HDG is heading; CMD is the target.*

## Advanced settings

- Find **PID gains**, **profiles**, compass/rudder calibration and tack settings.
- Note existing values before making changes; adjust one parameter at a time.
- Consult servo statistics for the information your installation supplies.
- For calibration and tuning, follow the [pypilot manual](https://pypilot.org/doc/pypilot_user_manual/). No single tuning setup suits every boat.

![PyNav GAIN settings with profiles and PID gains](../../assets/guides/pilot-gains.webp)

*In Autopilot → GAIN: find profiles and gains. Values shown are from the demonstration, not recommended settings.*
