---
title: Maker Boards
description: Comparison of Arduino MKR (Maker) family boards, their specifications, connectivity options, and lifecycle status.
---

# Arduino MKR (Maker) Boards { .text-[#e67e22] }

[← Back to Home](../index.md)

Related pages: [Breadboard](./breadboard.md), [Nine Volts](./nine_volts.md), [LED Resistors](./led_resistors.md), [Logic Levels](./logic_level.md).

The Arduino **MKR** (Maker) family is a lineup of compact 32-bit SAMD21 boards built for IoT, battery-powered, and wireless projects.

::: warning 3.3V Logic Only
All Arduino MKR boards operate at **3.3V**. Their I/O pins are **not 5V tolerant** — use a [logic level shifter](./logic_level.md) when connecting 5V components.
:::

<div style="overflow-x: auto;">

| Board Name | [Arduino MKR NB 1500](https://docs.arduino.cc/hardware/mkr-nb-1500/) | [Arduino MKR GSM 1400](https://docs.arduino.cc/hardware/mkr-gsm-1400/) | [Arduino MKR1000 WiFi](https://docs.arduino.cc/hardware/mkr-1000-wifi/) | [Arduino MKR ZERO](https://docs.arduino.cc/hardware/mkr-zero/) | [Arduino MKR WAN 1310](https://docs.arduino.cc/hardware/mkr-wan-1310/) | [Arduino MKR WAN 1300 (LoRa)](https://docs.arduino.cc/hardware/mkr-wan-1300/) | [Arduino MKR Vidor 4000](https://docs.arduino.cc/hardware/mkr-vidor-4000/) | [Arduino MKR WiFi 1010](https://docs.arduino.cc/hardware/mkr-wifi-1010/) |
| ------------------------------------ | ----------------------------------- | ----------------------- | --------------------- | --------------------- | ------------------------ | -------------------------- | ---------------------- | ---------------------- |
| STATUS | Active | End of Life | End of Life | Active | Active | End of Life | End of Life | Active |
| MICROCONTROLLER | SAMD21 Cortex-M0+ | SAMD21 Cortex-M0+ | SAMD21 Cortex-M0+ | SAMD21 Cortex-M0+ | SAMD21 Cortex-M0+ | SAMD21 Cortex-M0+ | SAMD21 Cortex-M0+ + Intel Cyclone 10 FPGA | SAMD21 Cortex-M0+ |
| BOARD POWER SUPPLY (USB/VIN) | 5V | 5V | 5V | 5V | 5V | 5V | 5V | 5V |
| SUPPORTED BATTERY | Li-Po, 3.7V, 1500mAh min | Li-Po, 3.7V, 2500mAh min | Li-Po, 3.7V, 700mAh min | Li-Po, 3.7V, 700mAh min | Li-Ion/Li-Po, 1024mAh min | 2× AA or AAA | Li-Po, 3.7V, 1024mAh min | Li-Po, 3.7V, 1024mAh min |
| CIRCUIT OPERATING VOLTAGE | 3.3V | 3.3V | 3.3V | 3.3V | 3.3V | 3.3V | 3.3V | 3.3V |
| RADIO MODULE | u-blox SARA-R410M-02B | u-blox SARA-U201 | WINC1500 | N/A | CMWX1ZZABZ | CMWX1ZZABZ | u-blox NINA-W102 | u-blox NINA-W102 |
| SECURE ELEMENT | ATECC508 | ATECC508 | ECC508 | N/A | ATECC508 | N/A | ATECC508 | ATECC508 |
| DIGITAL I/O PINS | 8 | 8 | 8 | 22 | 8 | 8 | 8 | 8 |
| PWM PINS | 13 | 13 | 12 | 12 | 13 | 8 | 13 | 13 |
| UART | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| SPI | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| I2C | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| ANALOG INPUT PINS | 7 (ADC 8/10/12-bit) | 7 (ADC 8/10/12-bit) | 7 (ADC 8/10/12-bit) | 7 (ADC 8/10/12-bit) | 7 (ADC 8/10/12-bit) | 7 (ADC 8/10/12-bit) | 7 (ADC 8/10/12-bit) | 7 (ADC 8/10/12-bit) |
| ANALOG OUTPUT PINS | 1 (DAC 10-bit) | 1 (DAC 10-bit) | 1 (DAC 10-bit) | 1 (DAC 10-bit) | 1 (DAC 10-bit) | 1 (DAC 10-bit) | 1 (DAC 10-bit) | 1 (DAC 10-bit) |
| EXTERNAL INTERRUPTS | 8 | 8 | 8 | 10 | 8 | 8 | 10 | 10 |
| DC CURRENT PER I/O PIN | 7 mA | 7 mA | 7 mA | 7 mA | 7 mA | 7 mA | 7 mA | 7 mA |
| FLASH MEMORY | 256 KB (internal) | 256 KB (internal) | 256 KB | 256 KB | 256 KB (internal) | 256 KB | 256 KB (internal) | 256 KB (internal) |
| FLASH MEMORY FOR BOOTLOADER | — | — | — | 8 KB | — | — | 32 KB | — |
| SRAM | 32 KB | 32 KB | 32 KB | 32 KB | 32 KB | 32 KB | 32 KB (MCU) + 8 MB (FPGA SDRAM) | 32 KB |
| EEPROM | No | No | No | No | No | No | No | No |
| CLOCK SPEED | 32.768 kHz, 48 MHz | 32.768 kHz, 48 MHz | 32.768 kHz, 48 MHz | 32.768 kHz, 48 MHz | 32.768 kHz (RTC), 48 MHz | 32.768 kHz (RTC), 48 MHz | 32.768 kHz, 48 MHz | 32.768 kHz, 48 MHz |
| LED\_BUILTIN | 6 | 6 | 6 | 32 | 6 | 6 | 6 | 6 |
| LENGTH | 67.64 mm | 67.64 mm | 61.5 mm | 61.5 mm | 67.64 mm | 67.64 mm | 83 mm | 61.5 mm |
| WIDTH | 25 mm | 25 mm | 25 mm | 25 mm | 25 mm | 25 mm | 25 mm | 25 mm |
| WEIGHT | 32 g | 32 g | 32 g | 32 g | 32 g | 32 g | 43.5 g | 32 g |
| FULL-SPEED USB DEVICE, EMBEDDED HOST | No | No | No | No | Yes | No | Yes | Yes |
| ANTENNA GAIN | 2 dB | 2 dB | N/A | N/A | 2 dB | 2 dB | N/A | N/A |
| CARRIER FREQUENCY | LTE bands 1–5, 8, 12, 13, 18–20, 25, 26, 28 | 850, 900, 1800, 1900 MHz | N/A | N/A | 433/868/915 MHz | 433/868/915 MHz | N/A | N/A |
| WORKING REGION | Multiregion | Global | N/A | N/A | EU/US | EU/US | N/A | N/A |
| SIM CARD | MicroSIM (not included) | MicroSIM (not included) | — | — | — | — | — | — |
| POWER CLASS (RADIO) | LTE Cat M1 / NB1: Class 3 (23 dBm) | — | — | — | — | — | — | — |
| DATA RATE (LTE M1 HALF-DUPLEX) | UL 375 kbps / DL 300 kbps | — | — | — | — | — | — | — |
| DATA RATE (LTE NB1 FULL-DUPLEX) | UL 62.5 kbps / DL 27.2 kbps | — | — | — | — | — | — | — |
| DEVICE LOCATION | GNSS via modem | — | — | — | — | — | — | — |
| POWER CONSUMPTION (LTE M1) | min 100 mA / max 190 mA | — | — | — | — | — | — | — |
| POWER CONSUMPTION (LTE NB1) | min 60 mA / max 140 mA | — | — | — | — | — | — | — |

</div>

---

[← Back to Home](../index.md) 
