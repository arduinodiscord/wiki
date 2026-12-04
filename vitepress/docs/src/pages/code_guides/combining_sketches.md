---
title: Combining Sketches
description: Learn how to identify and combine the different parts of multiple Arduino sketches into one working project.
---

# Combining Sketches { .text-[#e67e22] }

[← Back to Home](../index.md)

*This page is about combining multiple Arduino sketches into one.*

This section describes how to identify and combine the different parts of Arduino sketches.

::: tip Sketch Sections
Arduino basic sketches have sections:

* Block comments
* Single line comments
* Library Include Section
* Definition Section
* Global Variables
* Functions
* Setup
* Loop

Let's look at each of these sections in more detail.
:::

## Block Comments

These can appear anywhere in the code. You will see them appear the most at the top with the author, description, etc.

Comments are ignored by the Arduino compiler. They are there to help you understand the code.

They can be used to temporarily disable code. This is useful when you are testing a section of code and you want to disable the rest of the code.

**Example**

```cpp
/*
 * This is a block comment
 */
```

The block comments start with `/*` and end with `*/`.

## Single-Line Comments

A single line comment starts with `//` and ends at the end of the line.

**Example**

```cpp
// This is a single line comment
```

When combining sketches, you can ignore the comment lines and comment blocks, if you want, as Arduino code ignores these.

## Library Include Section

This section appears at the very top of the sketch.

::: info Special Cases

There are some **very special cases** where a library requires a directive before it can be loaded. This is unusual but can happen — it appears as a `#define` statement before the include:

```cpp
#define SOME_PIN 20
```

or

```cpp
#define SOME_VALUE
```

The `#include` command loads libraries in the standard path:

```cpp
#include <library file name>
```

If the library file is in your sketch's directory (not the standard library path), you can use quotes:

```cpp
#include "library file name"
```

This is the only exception — normally, libraries should be in the standard library path and use angle brackets.
:::

## Definition Section

Usually, a sketch will have constants here. These are variables that do not change.

**Example**

```cpp
#define led_pin 13
#define num_leds 20
```

> **Note**: `#define` statements are preprocessor directives and **do not** use semicolons.

## Global Variables

A variable that is declared above `setup()` may or may not change value over time, and is used throughout the sketch — it has a global scope. This means the variable can be accessed anywhere in the sketch.

**Example**

```cpp
int led_counter = 10;     // this is a global variable
int button_state;         // with no initial value
Servo myservo;            // this is a global object
```

## Functions

This is a section that may or may not be in the sketch. Usual coding practice is to have any functions that are used in the sketch located here.

These functions may be simple or complex.

**Example**

```cpp
void blinkLED() {
    digitalWrite(led_pin, HIGH);
    delay(1000);
    digitalWrite(led_pin, LOW);
    delay(1000);
}
```

In the program, you would call this function with:

```cpp
blinkLED();
```

## Setup

```cpp
void setup() {
    Serial.begin(9600);
}
```

This is a special function that runs once when the Arduino starts.

Here, we place commands to start devices and/or libraries. Set up serial ports — basically anything that needs to be done **once** when the Arduino starts.

**Example**

```cpp
void setup() {
    Serial.begin(9600);       // start serial port
    pinMode(led_pin, OUTPUT); // set LED pin to output
    pinMode(2, INPUT);        // set switch pin to input
    myservo.attach(servo_pin); // attach servo to servo pin
}
```

## Loop

This is the section that runs all the time after setup.

Once setup has run, loop runs continuously. This is where your main code will be.

**Example**

```cpp
void loop() {
    bool switchstate = digitalRead(2); // read switch state
    if (switchstate == HIGH) {
        digitalWrite(3, HIGH);         // turn on LED
        digitalWrite(4, LOW);          // turn off LED
        digitalWrite(5, LOW);          // turn off LED
    }
}
```

## Walkthrough: Combining Two Sketches

In this lesson on combining sketches, we will be using two sketches from the examples for two libraries.

One from LiquidCrystal Library:

![Arduino IDE Library Manager showing LiquidCrystal library installation](../../assets/images/CombiningSketches/LiquidCrystalLibrary.png "Screenshot of Arduino IDE Library Manager with LiquidCrystal library selected for installation")

The other from Adafruit DHT Sensor Library:

![Arduino IDE Library Manager showing Adafruit DHT sensor library installation](../../assets/images/CombiningSketches/AdafruitDHTSensorLibrary.png "Screenshot of Arduino IDE Library Manager with Adafruit DHT sensor library selected for installation")

This is the first file, called `DHT_Unified_Sensor`:

![DHT sensor library example code showing temperature and humidity reading](../../assets/images/CombiningSketches/DHTSensorLibraryExample.png "Arduino IDE showing the DHT_Unified_Sensor example code for reading temperature and humidity data")

This is the second file, called `Hello World`:

![LiquidCrystal library Hello World example code for LCD display](../../assets/images/CombiningSketches/LiquidCrystalExample.png "Arduino IDE showing the LiquidCrystal Hello World example code for displaying text on an LCD")

These files are accessible via the **File > Examples** menu as shown — **after** you load the libraries using the Library Manager.

Here are the two files side by side. With the IDE you can open two files and set them up side by side. Basically open the IDE twice.

![Two Arduino IDE windows open side by side showing different example sketches](../../assets/images/CombiningSketches/sidebyside.png "Screenshot showing two Arduino IDE windows arranged side by side for comparing and combining different example sketches")

In each file there is a large comments block. To tidy up, we will remove them. This is optional.

This gives us the two files in a form that is a little easier to work on:

![Two example sketches side by side with top comment blocks removed](../../assets/images/CombiningSketches/sidebyside2.png)

First up, we copy the library load section:

![Highlighting the library include section in the right-hand sketch](../../assets/images/CombiningSketches/sidebyside3.png)

This is the section copied from the right file to the left file:

![Library include section pasted into the left-hand combined sketch](../../assets/images/CombiningSketches/sidebyside4.png)

The next section is the Definition Section.

In these particular files, there are definitions in only one file. We copy from the right side to the left side sketch.
Check that there are no definitions with the same names and/or different values.

![Highlighting the #define directives in the right-hand sketch](../../assets/images/CombiningSketches/sidebyside5.png)

This is the section copied from the right file to the left file:

![Definition directives pasted into the left-hand combined sketch](../../assets/images/CombiningSketches/sidebyside6.png)

Next is the Global Variables Section:

![Highlighting the global variables and objects in the right-hand sketch](../../assets/images/CombiningSketches/sidebyside7.png)

Copy the variables and library initializer values.
Again check that there are no variables with the same names and/or different values.

This is the section copied from the right file to the left file:

![Global variables and library initializers pasted into the left-hand combined sketch](../../assets/images/CombiningSketches/sidebyside8.png)

Next section is the Setup:

![Highlighting the contents of setup() in the right-hand sketch](../../assets/images/CombiningSketches/sidebyside9.png)

**Note:** The contents of the Setup are copied, but **not** the:

![Do not copy the void setup() opening line](../../assets/images/CombiningSketches/nosetup.png)

Or the:

![Do not copy the closing curly brace of setup()](../../assets/images/CombiningSketches/nobracket.png)

at the end.

This is the section copied from the right file to the left file:

![Setup contents merged inside the left-hand sketch setup() function](../../assets/images/CombiningSketches/sidebyside10.png)

Next is the loop:

![Highlighting the contents of loop() in the right-hand sketch](../../assets/images/CombiningSketches/sidebyside11.png)

> **Note**: Copy the contents of the `loop()` function but **not** the `void loop()` declaration or the final closing brace.

```cpp
void loop() {
```

Or the closing brace:

```cpp
}
```

![Loop contents merged inside the left-hand combined sketch](../../assets/images/CombiningSketches/sidebyside12.png)

The two sketches are combined.

If you now run Verify, the sketch on the left should be able to compile.

![Arduino IDE verify/compile button and successful compilation message](../../assets/images/CombiningSketches/verifycompile.png "Arduino IDE showing the verify/compile button and successful compilation status message")

![Arduino IDE compilation output showing successful sketch verification](../../assets/images/CombiningSketches/verifycompile2.png "Arduino IDE compilation output window displaying successful sketch verification with memory usage statistics")

This combined sketch is complete except for changing the code to use both sketches' features.

![Animated demonstration of combined sketch functionality showing LCD displaying sensor data](../../assets/images/CombiningSketches/filecombodemo.gif "Animated GIF showing the final combined sketch in action - LCD display showing temperature and humidity readings from DHT sensor")

In this case, using the LCD to display the temperature and humidity readings.

---

[← Back to Home](../index.md) 
