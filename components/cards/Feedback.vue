<script setup lang="ts">
import type { FeedbackEntry, Author } from '~/types'

defineProps({
  feedback: {
    type: Object as () => FeedbackEntry,
    required: true,
  },
  compact: Boolean,
})

function formatDate(date: Date): string {
  const formatter = new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  })
  return formatter.format(date)
}

function formatInitials(author: Author): string {
  return `${author.firstName.trim()[0]}${author.lastName.trim()[0]}`
}

function formatName(author: Author): string {
  return `${author.firstName.trim()} ${author.lastName.trim()}`
}
</script>
<template>
  <figure class="surface-card p-5 sm:p-7">
    <figcaption class="mb-5 flex items-center gap-3">
      <div
        aria-hidden="true"
        class="grid size-11 shrink-0 place-items-center rounded-full bg-[var(--tint)] font-serif text-[var(--plum)]"
      >
        {{ formatInitials(feedback.author) }}
      </div>
      <div>
        <p class="card-title">
          {{ formatName(feedback.author) }}
        </p>
        <p class="mt-1 text-sm text-[var(--muted)]">
          {{ feedback.author.role }} · {{ feedback.author.company }}
        </p>
        <time
          v-if="!compact"
          class="eyebrow"
          :datetime="feedback.givenAt.toISOString().slice(0, 10)"
        >
          {{ formatDate(feedback.givenAt) }}
        </time>
      </div>
    </figcaption>
    <blockquote class="whitespace-pre-line text-[var(--muted)]">
      {{
        (compact && feedback.excerpt
          ? feedback.excerpt
          : feedback.feedback
        ).trim()
      }}
    </blockquote>
  </figure>
</template>
