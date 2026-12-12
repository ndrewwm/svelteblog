---
title: Looking at Idaho's population changes
author: andrew
description: >
  This is where the description would go.
date: "2026-12-08"
template: post
---

<script>
  import { Plot, Line, Text } from "svelteplot";

  let { data } = $props();
  let idaho = $derived(data.states.filter((state) => state.name === "Idaho"));

  // let states = $derived(data.states.filter((year) => [2013, 2025].includes(year.year)));
  let states = $derived(data.states);
</script>

<!-- {@debug states} -->
{@debug idaho}

Here's what Idaho's population has looked like over the past 15 years of available data from the US Census's annual population estimates. The jump during 2020 appears to have been a one-time increase, specific to the pandemic. The state's growth appears to be returning to its pre-2020 trend.

<Plot
  x={{ domain: [2009.7, 2025.3], label: "" }}
  y={{ 
    domain: [1490000, 2110000],
    ticks: [1500000, 1600000, 1700000, 1800000, 1900000, 2000000, 2100000],
    tickFormat: (d) => `${(d / 1000000).toFixed(1)}M`,
    label: "↑ Estimated population (millions)"
  }}
  grid
  class="mt-2"
>
  <Line
    data={[{ year: 2009, popest: 1525000 }, { year: 2026, popest: 1950000 }]} 
    x="year"
    y="popest"
    strokeDasharray="3,3"
    opacity={0.3}
  />
  <Text x={2022} y={1830000} text="y = 25k*(x - 2012) + 1.6M" opacity={0.41} rotate={-18} />

  <Line data={idaho} x="year" y="popest" marker="dot" />
</Plot>

Among its neighbors, Idaho is not among the fastest growing states. Washington and Utah changed the most over the period, while Idaho and Oregon grew at comparable rates.

<Plot
  grid
  inset={10}
  margin={35}
  x={{ label: "", type: "point", ticks: [2010, 2015, 2020, 2025] }}
  y={{ tickFormat: (d) => `${(d / 1000000)}M`, label: "↑ Estimated population (millions)" }}
  class="mt-2"
>
  <Line data={states} x="year" y="popest" marker="dot" fx="name" />
</Plot>

