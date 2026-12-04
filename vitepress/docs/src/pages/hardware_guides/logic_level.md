---
title: Logic Levels
description: Understand digital logic levels (3.3V vs. 5V), active-high vs. active-low signals, and how to use bi-directional logic level shifters with Arduino.
---

# What are Logic Levels { .text-[#e67e22] }

[← Back to Home](../index.md)

Related pages: [Breadboard](./breadboard.md), [Voltage Dividers](./voltage_dividers.md), [Arduino Buyers Guide](../getting_started/arduino_buyers_guide.md), [Basics of Programming](../getting_started/basics_of_programming.md).

## Introduction

In digital circuits, a logic level is one of a finite number of states that a digital signal can inhabit. Logic levels are usually represented by the voltage difference between the signal and ground, although other standards exist. The range of voltage levels that represent each state depends on the logic family being used. A logic level shifter can be used to allow compatibility between different circuits.

## Logic Levels

### 2-State Logic Levels

![Logic level diagram showing high and low voltage states](../../assets/images/logiclevel/logic.png "Diagram illustrating digital logic high and low voltage levels")

The two levels are also used in digital communication to represent the two possible states of a bit. In binary logic, the two levels are logical high and logical low, which generally correspond to binary numbers 1 and 0, respectively, or truth values: true and false. Signals with one of these two levels can be used in Boolean algebra for digital circuit design or analysis.

### Active States

The use of either the higher or the lower voltage level to represent a logic state is arbitrary. The two options are active high (logic high) and active low (logic low). Active-high and active-low states can be mixed at will: for example, a read-only memory integrated circuit may have a chip-select signal that is active-low, but the data and address bits are conventionally active-high. Occasionally, a logic design is simplified by inverting the choice of active level.

#### Binary Signal Representations

| Logic Level | Active HIGH | Active LOW |
| :---: | :---: | :---: |
| 0 | 0V | 5V |
| 1 | 5V | 0V |

### Arduino Logic Levels for a 5V MCU

If a digital input voltage falls in the uncertain zone between the LOW and HIGH thresholds, the Arduino will behave unpredictably and can randomly read as either HIGH or LOW.

![Circuit simulation showing logic level thresholds and uncertain voltage range](../../assets/images/logiclevel/circuitjslogic.jpg "CircuitJS simulation demonstrating Arduino logic level thresholds and the uncertain voltage range")

::: info NOTE
On a 5V ATmega328P (Arduino Uno/Nano/Mega), the datasheet guarantees **LOW at ≤ 1.5V** (`0.3 × Vcc`) and **HIGH at ≥ 3.0V** (`0.6 × Vcc`). Voltages between **1.5V and 3.0V** are undefined and may fluctuate between HIGH and LOW.
:::

## Bi-directional Logic Level Shifters

### What is a Logic Level Shifter?

A logic level shifter is a circuit that safely steps signals up or down between devices operating at different voltages. For example, many sensors and modules use 3.3V logic, while classic Arduino boards use 5V logic. Connecting them directly can damage components or cause unreliable operation.

**Bi-directional** logic level shifters allow signals to travel in both directions, making them ideal for protocols like I2C, where both devices can send and receive data.

### Why Do We Need Logic Level Shifters?

- **Protect sensitive components:** Prevents damage to 3.3V devices when connected to 5V logic.
- **Ensure reliable communication:** Avoids missed or misread signals due to voltage mismatches.
- **Enable compatibility:** Allows mixing of modern (3.3V) and legacy (5V) hardware.

### How to Wire a Bi-directional Logic Level Shifter

Here's a typical wiring diagram for a BSS138-based bi-directional level shifter (commonly used for I2C):

![BSS138-based bidirectional level shifter wiring diagram](../../assets/images/logiclevel/levelshifter_wiring.png "Wiring diagram showing how to connect a BSS138-based bidirectional level shifter between 5V and 3.3V devices")

**Wiring Steps:**
1. Connect the HV (high voltage) pin to your 5V device's logic voltage.
2. Connect the LV (low voltage) pin to your 3.3V device's logic voltage.
3. Connect GND to both device grounds.
4. Connect the signal lines (e.g., SDA/SCL for I2C) to the appropriate channels.

::: tip
Always double-check the datasheet or module markings for pinout!
:::

### Common Logic Level Shifter Modules

Here are some popular modules you can buy:

- **BSS138-based 4-channel bi-directional shifter**
   [Amazon US](https://www.amazon.com/s?k=logic+level+shifter+bss138)
- **TXB0108 8-channel bi-directional shifter** *(best for push-pull signals like SPI/UART — for open-drain I2C, use a BSS138 or TXS0108E instead)*
   [Amazon US](https://www.amazon.com/s?k=txb0108)
- **74LVC245 8-channel shifter**
   [Amazon US](https://www.amazon.com/s?k=74lvc245)

*Links are for convenience; always verify compatibility with your project.*

### Most Common Misunderstanding

A frequent mistake is thinking that a simple resistor [voltage divider](./voltage_dividers.md) or a unidirectional shifter is always safe for I2C or bidirectional data lines.
**I2C and some other protocols require bi-directional level shifting** — using a unidirectional shifter can break communication or even damage devices.

### Common Uses for Logic Level Shifters with Arduino

- Connecting 3.3V I2C sensors (e.g., BME280, OLED displays) to 5V Arduino boards
- Interfacing with SD cards (which use 3.3V logic)
- Communicating with ESP8266/ESP32 modules from a 5V Arduino
- Connecting 5V logic outputs to 3.3V microcontrollers or Raspberry Pi
- Shifting SPI, UART, or other digital signals between voltage domains
- **Seeing someone do it on YouTube or other sites without a level shifter does not mean it is safe.** Often, this is a misunderstanding — there is no proof the project actually worked. It may have worked poorly, been unstable, or never worked at all. Sometimes videos are edited.

## See Also

- [Official Arduino Documentation on Digital Pins](https://docs.arduino.cc/learn/microcontrollers/digital-pins/)
- [SparkFun Guide: Logic Levels](https://learn.sparkfun.com/tutorials/logic-levels/all)
- [SparkFun Guide: Bi-Directional Logic Level Converter](https://learn.sparkfun.com/tutorials/bi-directional-logic-level-converter-hookup-guide/all)

## Summary

Logic level shifters are essential for safely connecting devices that use different logic voltages. Bi-directional shifters are especially important for protocols like I2C. Always use the correct type of shifter for your application to avoid damaging your components.

---

[← Back to Home](../index.md) 
