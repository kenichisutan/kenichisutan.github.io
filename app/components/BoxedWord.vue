<script setup lang="ts">
// Hand-placed quirks by letter position: cell quirks move the whole box, glyph quirks only the letter inside it.
const props = withDefaults(
  defineProps<{
    text: string;
    cellQuirks?: Readonly<Record<number, string>>;
    glyphQuirks?: Readonly<Record<number, string>>;
  }>(),
  { cellQuirks: () => ({}), glyphQuirks: () => ({}) },
);

const letters = computed(() =>
  [...props.text].map((char, index) => ({
    char,
    cell: props.cellQuirks[index] ?? '',
    glyph: props.glyphQuirks[index] ?? '',
  })),
);
</script>

<template>
  <span v-for="(letter, index) in letters" :key="index" class="boxed-cell" :class="letter.cell" aria-hidden="true">
    <span class="glyph" :class="letter.glyph">{{ letter.char }}</span>
  </span>
</template>

<style scoped>
.tilt-left {
  transform: rotate(-4deg);
}

.tall {
  transform: scaleY(1.25);
}

.tilt-right {
  transform: rotate(5deg);
}

.italic {
  font-style: italic;
}

.wide {
  transform: scaleX(1.3);
}

.tilt-left-soft {
  transform: rotate(-3deg);
}

.glyph {
  display: inline-block;
}

.lean-right {
  transform: rotate(9deg) translateY(-2px);
}

.lean-left {
  transform: rotate(-10deg) translateY(1px);
}

.slant-tall {
  transform: skewX(-14deg) scaleY(1.18);
}

.sink {
  transform: translateY(3px) rotate(-6deg);
}

.swell {
  transform: scale(1.22) rotate(-8deg);
  font-style: italic;
}

.squash {
  transform: scale(1.25, 0.82);
}
</style>
