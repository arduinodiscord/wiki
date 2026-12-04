---
title: Development Roadmap
description: Features that are completed, in progress, and planned for the Arduino Discord Wiki.
---

<script setup>
import CheckBoxList from '../vue/CheckBoxList.vue'
import { InProgress, Completed, Planned } from '../static/dev_roadmap'
</script>

# Arduino Docs Development Roadmap { .text-[#e67e22] }

[← Back to Home](./index.md)

This will contain a list of features that are in progress, completed, and planned.

## Completed

<CheckBoxList
    :options="{...Completed}"
/>

## In Progress

<CheckBoxList
    :options="{...InProgress}"
/>

## Planned

<CheckBoxList
    :options="{...Planned}"
/>

---

[← Back to Home](./index.md) 
