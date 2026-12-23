<script setup lang="ts">
import type { IconName } from '../types/icon'

defineProps<{ name: IconName }>()
</script>

<template>
  <svg
    class="ui-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.7"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <template v-if="name === 'window'">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M7 6.5h.01M10 6.5h.01" />
      <path d="M7 13h4m-4 3h7" />
    </template>
    <template v-else-if="name === 'shop'">
      <path d="M4 10v10h16V10M3 10l2-6h14l2 6" />
      <path d="M3 10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M9 20v-6h6v6" />
    </template>
    <template v-else-if="name === 'phone'">
      <rect x="7" y="2" width="10" height="20" rx="2" />
      <path d="M10 5h4m-3 14h2" />
    </template>
    <template v-else-if="name === 'compass'">
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </template>
    <template v-else-if="name === 'pencil'">
      <path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4 4 16.5Z" />
      <path d="m14.5 6 3.5 3.5M4 16.5l3.5 3.5" />
    </template>
    <template v-else-if="name === 'support'">
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="3" y="12" width="4" height="7" rx="2" />
      <rect x="17" y="12" width="4" height="7" rx="2" />
      <path d="M17 19a5 5 0 0 1-5 3h-1" />
    </template>
    <template v-else-if="name === 'chat'">
      <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 9 9 0 0 1-4-.9L4 20l1.5-3.5A7.2 7.2 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" />
      <path d="M8 12h.01M12 12h.01M16 12h.01" />
    </template>
    <template v-else-if="name === 'layers'">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5m-18 4 9 5 9-5" />
    </template>
    <template v-else-if="name === 'code'">
      <path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-12-2 14" />
    </template>
    <template v-else-if="name === 'rocket'">
      <path d="M14 4c2-2 5-2 6-2 0 1 0 4-2 6l-7 7-5-5 8-6Z" />
      <path d="m9 8-4 1-3 4 6 1m5 1 1 6 4-3 1-4" />
      <circle cx="16" cy="7" r="1.5" />
      <path d="M6 17c-1 0-2 1-2 3 2 0 3-1 3-2" />
    </template>
    <template v-else-if="name === 'checklist'">
      <rect x="5" y="3" width="15" height="18" rx="2" />
      <path d="m8 9 1.5 1.5L12 8m2 2h3m-9 5 1.5 1.5L12 14m2 2h3" />
    </template>
    <template v-else-if="name === 'document'">
      <path d="M6 3h8l5 5v13H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
      <path d="M14 3v5h5m-9 5h5m-5 4h5" />
    </template>
    <template v-else-if="name === 'chevron-left'">
      <path d="m15 18-6-6 6-6" />
    </template>
  </svg>
</template>
