<template>
  <div class="main-section antialiased relative font-nunito text-sm font-normal">
    <component v-bind:is="mainLayout"></component>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue';

import appLayout from '@/layouts/app-layout.vue';
import authLayout from '@/layouts/auth-layout.vue';

import { useAppStore } from '@/store';

const store = useAppStore();
store.setMainLayout('auth');

const mainLayout = computed(() => {
  return store.mainLayout === 'auth' ? authLayout : appLayout;
});
</script>
