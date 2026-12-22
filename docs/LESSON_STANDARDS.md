# Learnspace lesson authoring standards

This guide is the editorial and engineering checklist for **every new topic** in AI, Python, Android, Kotlin, cloud, security and other learning paths.

## Standard lesson flow

1. **Title and metadata:** Exact course/topic title, level, prerequisites, estimated total learning time. Do not overpromise how quickly a student can master a topic.
2. **Learning outcomes:** 3–5 observable actions such as explain, compare, calculate, implement or evaluate.
3. **Everyday analogy:** A relatable situation with a clear note about where the analogy stops working.
4. **Concept and vocabulary:** Precise definitions, key terms and important distinctions; do not mistake ordinary automation for AI.
5. **Diagram:** At least one accessible, relevant visual with a descriptive label and caption. Avoid decorative visuals that don't explain anything.
6. **Worked example:** Explain assumptions, inputs, steps and expected output. Identify fictional, illustrative or production data accurately.
7. **Technical implementation:** Runnable code, expected output and explanation when code helps. Prefer small tested examples before complex systems.
8. **Real-world application:** Connect the concept to a practical use case without suggesting that experimental code is production-safe.
9. **Common mistakes and tradeoffs:** Include misleading intuitions, limitations, privacy and security considerations where relevant.
10. **Student practice:** At least one exercise with clear success criteria and a **collapsible worked solution**. Do not reveal the answer immediately.
11. **Quick revision:** 3–6 concise key takeaways.
12. **Assessment and interview preparation:** Topic-specific knowledge checks with explanations; include one meaningful question and answer.
13. **Further reading:** Prefer stable, authoritative documentation and reliable references, without implying that a link has been recently checked.

## Content quality gates

- Check technical accuracy, terminology, numerical examples, code execution claims and unit consistency.
- Keep learning objectives aligned with actual content and assessments.
- Explain *why* an approach is appropriate, not merely *how* to use the latest tool.
- Distinguish training, inference and evaluation, and distinguish illustrative policies from secure production authorization.
- Use fabricated or publicly available exercise data; no personal/customer secrets.
- Write for a first-time learner, but add an optional engineering connection for experienced learners.
- Ensure that diagrams have alternative descriptive text and are readable on narrow screens.
- Validate external references and flag outdated or unverified material before a public launch.
- If a chapter is unfinished, label it explicitly as **planned**, not completed.
- Review lesson text and accompanying quiz together after every change.

## Release checklist

- [ ] Lesson follows the standard flow.
- [ ] Definitions and formulas reviewed.
- [ ] At least one useful visual included.
- [ ] Worked example is logically and mathematically correct.
- [ ] Exercise solution supplied and clearly hidden until requested.
- [ ] Quiz targets the lesson's learning objectives.
- [ ] Accessibility and responsive display checked.
- [ ] Local build and any applicable tests pass.
- [ ] Preview reviewed before production publishing.

## Platform notes

The current first four AI Fundamentals lessons include diagrams, examples, exercises and quick checks. This does **not** mean that the remaining modules are completed. Personal progress is still browser-local; authentication requires Supabase configuration.

## Foundations prerequisite map

The AI Fundamentals sequence now covers: Introduction → AI/ML/DL/GenAI distinctions → Data/Features/Labels → Supervised/Unsupervised/Self-supervised/Reinforcement learning → Training/Inference → AI applications → Responsible AI → AI project lifecycle. These concepts prepare learners to study Python, mathematics, ML, neural networks and LLM engineering.

## Foundations depth requirement

Explain the input-to-output mechanism, demonstrate with a numerical or visual example, differentiate a teaching simulation from a production model, and include two explained assessment questions per lesson. Whenever meaningful, include an interactive activity and an exercise with a hidden worked solution.

## Beginner-first lesson requirement

Every chapter must begin with a plain-language explanation, a relatable story, four concrete visual steps, and a short takeaway before technical terms and formulas. Move from intuition to technical explanation to working code, and avoid overwhelming learners with jargon before they know why it matters.

## Introduction lesson visual benchmark

Use `content/introduction.mdx` as the example for future Fundamentals content: start with plain language, use a custom accurate diagram immediately after each conceptual explanation, compare fixed rules with learned patterns, demonstrate a relatable example, and reinforce understanding through a low-stakes interactive activity. Each visual must have alternative descriptive text and explain the related concept; avoid stock imagery that adds no instructional value.

## Visual benchmark implementation note

The introduction uses `IntroIllustration` for consistent object illustrations and explanatory cards, `IntroDiagram` for learning flows, `IntroActivity` for interaction and `LessonTable` for semantic comparisons. Avoid duplicated decorative assets and preserve illustrated alt labels and captions. Audit mobile readability after each addition.

## Intro conceptual clarity check

Do not skip the model-in-the-app mental picture: teach input, processing, predicted output and review before discussing model training. Clarify that user feedback is not necessarily training, AI output is not guaranteed correct, and AI is broader than machine learning. Avoid equating machine learning with all artificial intelligence.
