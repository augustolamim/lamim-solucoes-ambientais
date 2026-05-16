# Design System

## Overview
- Register: brand
- Visual direction: coastal-territorial, precise, warm, non-generic
- Theme: light, sunlit, executive
- Motion level: restrained, purposeful

## Color
- Background: `oklch(0.96 0.012 95)`
- Surface: `oklch(0.985 0.006 95)`
- Surface alt: `oklch(0.92 0.02 86)`
- Text: `oklch(0.24 0.032 205)`
- Text muted: `oklch(0.43 0.026 205)`
- Border: `oklch(0.84 0.024 86)`
- Brand deep: `oklch(0.31 0.055 198)`
- Brand mid: `oklch(0.54 0.085 187)`
- Brand accent: `oklch(0.69 0.134 50)`

## Typography
- Display family: `Bricolage Grotesque`
- Body family: `Onest`
- Headline style: dense, tight tracking, high contrast
- Body line length: 65ch max
- Heading scale: fluid `clamp()`, strong step changes

## Layout
- Max width: `1180px`
- Rhythm: wide hero, banded service rows, full-bleed territorial section
- Corners: large radius only where surface objects deserve separation
- Containers: mixed, not every section is boxed identically

## Components
- Header with compact brand mark and single CTA
- Hero with copy block plus evidence panel
- Moving keyword ticker
- Horizontal service bands
- Territorial evidence section with factual data
- FAQ using native `details/summary`
- Contact card with placeholder channels

## Motion
- Page-load reveal only
- Marquee for service keywords
- Reduced motion respected globally

## Content Notes
- Real territorial evidence should replace generic placeholders whenever possible
- Contact data, domain, legal links and institutional proof still need final values
