<template>
  <span class="redacted" role="img" aria-label="redacted" />
</template>

<style scoped>
.redacted {
  display: inline-block;
  width: 6.15em;
  overflow: hidden;
  border-radius: 2px;
  background: var(--text);
  color: var(--text);
  line-height: 1.15;
  text-align: center;
  vertical-align: text-bottom;
  white-space: nowrap;
  user-select: none;
}

/* Generated content is never part of the copied text. */
.redacted::before {
  content: '-------------';
}
</style>
