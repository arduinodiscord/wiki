---
layout: page
title: About
description: Meet the contributors and philosophy behind the Arduino Discord Wiki.
---
<script setup>
import {
  VPTeamPage,
  VPTeamPageTitle,
  VPTeamMembers,
  VPTeamPageSection
} from 'vitepress/theme'

import { contributors } from '../static/contributors'
</script>

<div class="max-w-[1152px] mx-auto px-6 pt-6">
  <a class="custom-links" href="/">← Back to Home</a>
</div>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title>
      <div class="text-[#e67e22]">
        The Contributors
      </div>
    </template>
    <template #lead>
      The development of the Arduino Wiki is guided by an international
      team, some of whom have chosen to be featured below.<br>
        <br>
      Wiki developers are a group of people who are passionate about Arduino and all things electronic.
    </template>
  </VPTeamPageTitle>
  <VPTeamMembers
    size="medium"
    :members="contributors"
  />
  
  <VPTeamPageSection>
    <template #title>Philosophy</template>
    <template #lead>
        The <a class="custom-links" href="/getting_started/basics_of_programming">guides</a> on this website include some of our team's own notes (not all of them are polished) that we disclose for other people to use.<br>
        <br>
        Here, we hope you may find something useful to you.<br>
        <br>
        We advocate the <a class="custom-links" href="https://en.wikipedia.org/wiki/Open-source_model" target="_blank" rel="noopener noreferrer">Open Source model</a>.<br>
        <br>
        This is why we strive to make our work open to other people for consultation, replication, and reuse.
    </template>
  </VPTeamPageSection>
</VPTeamPage>

<div class="max-w-[1152px] mx-auto px-6 pb-12">
  <a class="custom-links" href="/">← Back to Home</a>
</div> 
