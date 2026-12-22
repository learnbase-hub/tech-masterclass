# Introduction to Artificial Intelligence — Visual Lesson Implementation Plan

**Course:** AI Fundamentals · **Lesson:** 01 · **Route:** `/learn` → Introduction to Artificial Intelligence  
**Status:** Approved implementation plan; visuals not yet all implemented  
**Primary learner:** A complete beginner who may not know Python, ML, models, or computer science vocabulary  
**Instructional goal:** The learner can explain AI in their own words, distinguish tasks that need learned or reasoning-based techniques from those handled by ordinary software, and describe training versus inference using a cat-versus-dog example.

## Design principle

**Show → Explain → Trace → Try → Recap.** Start with a recognizable picture, explain it in plain language, use a diagram to trace what happens, offer a practical activity, and summarize the takeaway. No decoration-only imagery. Use the same simple visual language throughout: light backgrounds, violet/blue accents, large readable labels, short captions, consistent icons, and mobile-first layouts. Images must have descriptive alt text. Avoid implying that every search algorithm is AI or that confidence scores are facts.

## Current repository audit (December 1, 2026)

| Existing artifact | Location | Current status | Planned action |
| --- | --- | --- | --- |
| Beginner intro card | `components/BeginnerGuide.tsx` | Implemented | Retain; align hero with its message |
| Everyday life diagram | `IntroDiagram.tsx` (everyday) | Implemented as SVG | Enhance with relatable illustrations |
| Rules vs learning diagram | `IntroDiagram.tsx` (rules-versus-learning) | Implemented as SVG | Add visual sample emails |
| Training/inference diagram | `IntroDiagram.tsx` (training-inference) | Implemented as SVG | Add cat/dog example photographs or purpose-built illustrations |
| Camera pipeline | `IntroDiagram.tsx` (camera-flow) | Implemented as SVG | Enhance with four phone/product-state visuals |
| AI-or-not activity | `IntroActivity.tsx` | Implemented | Add illustrated scenarios and keyboard/feedback checks |
| Comparison tables | `LessonTable.tsx` | Implemented, but current lesson passes empty outer columns | **Fix immediately before visual polishing** |
| MDX lesson | `content/introduction.mdx` | Published with prose, diagrams and exercises | Reorder and add remaining visual sections |
| Mobile layout | `app/style.css` | Diagram currently uses horizontal scrolling on narrow screens | Make core illustrations readable without requiring horizontal scrolling |

The table converter produced inputs resembling `headers={["", "Your goal", "A sensible starting approach", "Why?", ""]}`. Correct the empty first/last fields and row cells. Check all Fundamentals lessons affected by the same conversion.

## Exact lesson composition

| Order | Section / question | Visual type | Component proposal | Learner's expected understanding | Priority |
| --- | --- | --- | --- | --- | --- |
| 01 | What is AI? | Clear hero image featuring phone camera, text assistant, map and alarm (AI vs non-AI) | `IntroHeroIllustration.tsx` | AI is a family of methods, not all computing | P2 |
| 02 | Where do we see AI? | Four illustrated example cards with captions: recognition, language, planning, alarm | `IntroEverydayGallery.tsx` | Compare everyday use cases and spot the counterexample | P1 |
| 03 | What does AI cover? | Four-branch concept diagram: perception, language, reasoning, planning | `IntroDiagram variant="ai-capabilities"` | AI is broader than chatbots | P2 |
| 04 | Which solution should we choose? | Accessible table with thumbnail/icon, goal, starting approach, reason | `LessonTable` improved or `IntroComparison.tsx` | Fixed arithmetic and alarms don't need AI | P0 |
| 05 | Fixed rule or learned classifier? | Two illustrated email message cards alongside existing flow diagram | `IntroEmailExample.tsx` | Explicit rules differ from learned patterns | P1 |
| 06 | How does training work? | Labeled cat and dog examples → training → trained model; new unseen photo → prediction | `IntroCatDogWalkthrough.tsx` | Training updates parameters; inference uses them | P1 |
| 07 | What do the new terms mean? | Seven flip/reveal vocabulary cards with one-line definitions | `IntroVocabularyCards.tsx` | Dataset, feature, label, model, training, inference, prediction | P2 |
| 08 | How can an Android app use it? | Four-image product walkthrough: camera, preprocessing, model, uncertainty-aware result UI | `IntroCameraStory.tsx` | AI is part of an app pipeline with ordinary engineering around it | P1 |
| 09 | Can you identify AI uses? | Four illustrated quiz scenarios with immediate explanations | Extend `IntroActivity.tsx` | Apply the distinction independently | P2 |
| 10 | Can AI be wrong? | Dog photo predicted as cat → user review and correction | `IntroMistakeExample.tsx` | Output isn't guaranteed to be true | P2 |
| 11 | Can you design an example? | Fillable five-step worksheet with a model answer | `IntroProjectWorksheet.tsx` | Input → training examples → inference → output → fallback | P3 |
| 12 | What should you remember? | Compact five-concept recap diagram | `IntroRecap.tsx` | Explain key ideas unaided | P2 |

**Important:** The everyday gallery, rules-vs-learning flow, training/inference flow, and camera flow already have an SVG foundation. Extend/refactor those rather than duplicating them or embedding the same illustrations twice.

## Image content and art direction

### Everyday gallery — four images
- **Recognition:** A phone camera viewing a cat with a cautious recognition label. Caption: "A trained image model predicts what it sees."
- **Writing assistant:** A conversational interface simplifying a lesson. Caption: "A generative model drafts text."
- **Planning:** A map with two candidate routes, without implying all route algorithms use ML.
- **Alarm:** A simple 7:00 AM alarm interface. Label: "Ordinary software — a fixed rule."

### Training vs inference — critical teaching illustration
Use consistent cat/dog images throughout the entire sequence. Three distinct visual beats:
1. **Training dataset:** a few example cat and dog pictures with visible correct labels. Clearly state that real training needs many suitable examples.
2. **Learning process:** images and labels → model training → learned parameters. No claim that the model recognizes every cat.
3. **Inference:** one **new** cat image (not a training sample) → trained model → "Possible: Cat". Include a "May be incorrect" message.

### Spam example
Two readable email cards: "Claim your free prize" and "Your free library book is ready." The fixed-keyword rule wrongly flags both. Beside this, show labeled examples feeding a classifier. Explicitly state that an ML classifier may also be wrong.

### Android pipeline and errors
Use a fictional leaf photo, cropped prepared input, model block and mock phone result reading "Possible: Mango leaf". Add an alternate uncertain result reading "Unable to identify reliably." The UI is illustrative, not a claim about real model performance.

### Summary artwork
Five short connected cards: **AI is broad → ordinary rules are sometimes enough → ML learns from examples → training differs from inference → verify results**.

## Component and asset strategy

- Use **purpose-built local illustrations** or well-licensed photos checked into an appropriate `public/learning/intro/` asset directory. Don't hotlink unreliable stock-image search results.
- Keep flow diagrams as SVG/React components for sharp text, responsive layout, semantic captions and simple revisions.
- Prefer images when depicting real objects (cat, dog, leaves, phone use). Prefer SVG diagrams for processes, comparisons and relationships.
- All image assets must be optimized, with meaningful alt text; decorative layers should be hidden from assistive technologies.
- Reuse the existing `IntroDiagram`, `IntroActivity`, `BeginnerGuide` and `LessonTable` components.
- Use a shared visual token set from `app/style.css`; avoid adding another CSS framework.
- Avoid duplicating explanations in giant illustrations; labels should be brief and captions should do the teaching.
- Any new UI activity must have keyboard-friendly controls, visible focus, explanatory feedback and an easy reset.

## Implementation passes

### Pass 0 — render integrity (P0)
- [ ] Remove spurious empty first and last columns from the converted lesson tables; audit other Fundamentals tables.
- [ ] Check semantic headings, table headers, screen-reader table navigation and Markdown rendering.
- [ ] Run `npm run typecheck` and `npm run build`.

**Acceptance:** A clean three-column "A simple comparison" table, two-column fixed-rule comparison and two-column vocabulary table display correctly, with no literal pipe Markdown visible.

### Pass 1 — teach the core concepts visually (P1)
- [ ] Illustrated everyday-life cards, including a clearly marked non-AI alarm.
- [ ] Email examples showing the fixed rule's false positive.
- [ ] Cat/dog visual training dataset and separate unseen photo inference.
- [ ] Android camera-to-prediction story with correct/uncertain result states.
- [ ] Tighten adjacent prose: each image follows or precedes exactly the concept it explains.

**Acceptance:** A learner can describe the difference between ordinary software and learned models, and between training and inference, without reading the code snippets.

### Pass 2 — learning reinforcement (P2)
- [ ] Hero image plus simple AI capabilities diagram.
- [ ] Seven vocabulary cards and clear glossary explanations.
- [ ] Illustrated interactive AI-or-not scenarios.
- [ ] Failure/uncertainty example and five-item visual recap.

**Acceptance:** Text, images, diagrams and interactive feedback tell the same conceptual story; no misleading claims, no unnecessary visual repetition.

### Pass 3 — polish and validate (P3)
- [ ] Simple optional project worksheet and worked solution.
- [ ] Desktop, tablet and narrow-mobile screenshot review.
- [ ] Light/dark theme, color contrast, touch target and keyboard accessibility review.
- [ ] Image load/size and basic performance audit.
- [ ] Verify generated illustrations are consistent across scenes.
- [ ] Content review with a complete beginner; ask them to explain the main ideas in their own words.
- [ ] Verify quiz, bookmark, notes, next lesson navigation and completion controls.

**Acceptance:** All visuals are legible at 360px, 768px and desktop widths; essential content doesn't require horizontal scrolling; interactive controls are operable by keyboard; the beginner can answer simple concept questions.

## Definition of done

- [ ] The learner sees relevant visuals rather than a wall of text.
- [ ] The hero and four example cards are attractive but factually accurate.
- [ ] Cat/dog training and inference explicitly use separate examples.
- [ ] The spam rule illustration demonstrates the danger of oversimplified rules.
- [ ] All tables render correctly and have clear headings.
- [ ] All images/diagrams have meaningful alternative text or equivalent captions.
- [ ] Interactive activities provide correct/incorrect explanations.
- [ ] The layout is readable on mobile.
- [ ] The source code builds, typechecks, and passes a manual browser check.
- [ ] Core concepts can be explained in ordinary language after completing the lesson.

## Rollout guidance

Implement **Pass 0 and Pass 1 first**. Evaluate clarity before adding more visuals. Subsequent lessons should inherit the same illustration quality, reuse components where applicable and adapt content rather than mechanically copying the number of images.

**Scope boundary:** This file is an implementation specification, not a claim that the proposed new images have already been added.
