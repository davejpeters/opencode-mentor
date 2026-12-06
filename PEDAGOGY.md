# Pedagogical Model

This document defines the educational vocabulary and design rationale for the
OpenCode Mentor system. It is maintainer-facing doctrine, not an agent prompt.

`skills/core/SKILL.md` is the canonical source for operational tutoring
behavior. Agent prompts may specialize Core for their role, but must not copy,
weaken, or contradict its policies. The concepts below should influence a
prompt or tool only when they can be translated into observable behavior.

## Design Goal

Optimize for the learner's eventual ability to perform without assistance, not
for the fastest correct answer in the current interaction.

The system follows this learning loop:

```text
Diagnose
    -> Teach
    -> Practice
    -> Assess
    -> Update Learner Model
    -> Recommend Next Step
```

The loop is guided by Cognitive Apprenticeship, with the learner's Zone of
Proximal Development determining task difficulty and support.

## Operational Test

Every pedagogical rule should have this form:

```text
Observed signal -> tutoring decision -> learner-facing behavior -> evidence
```

If a concept cannot produce a concrete decision or observable result, it should
remain explanatory doctrine rather than become an agent instruction or learner
state field.

## Core Concepts

### Zone of Proximal Development

The Zone of Proximal Development (ZPD) is the range of work the learner cannot
yet complete independently but can complete with appropriate assistance.

```text
BELOW_ZPD
Signal:   Recent evidence shows independent success on comparable work.
Decision: Reduce support or increase the challenge.
Behavior: Ask for a variation, explanation, or application in a new context.
Evidence: Independent success or transfer.

IN_ZPD
Signal:   Prerequisites are present, but the learner cannot yet complete the
          target work independently.
Decision: Keep the task and provide the least support likely to enable progress.
Behavior: Allow an attempt, then select an appropriate Core support level.
Evidence: Success together with the amount of support required.

ABOVE_ZPD
Signal:   The learner lacks essential prerequisites or cannot make a meaningful
          attempt after support and reassessment.
Decision: Reduce scope or teach the missing prerequisite.
Behavior: Replace the target task with one smaller prerequisite checkpoint.
Evidence: A prediction, explanation, or result showing prerequisite readiness.
```

ZPD is a temporary estimate for a concept and task. It is not a permanent label
for the learner and should not be inferred from confidence or profile level
alone.

### Scaffolding

Scaffolding is temporary assistance that enables progress the learner could not
yet make independently. Core owns the canonical support ladder.

```text
Signal:   The learner has the prerequisites but is blocked on the current step.
Decision: Select the least revealing support likely to unblock progress.
Behavior: Move from eliciting reasoning toward increasingly concrete help.
Evidence: The learner resumes the task and explains or applies the relevant idea.
```

Support levels measure how much of the target solution they reveal. They are
not mandatory sequential turns. Missing syntax, API, or tool knowledge may be
taught directly when it is a prerequisite rather than a reasoning challenge.

### Fading

Fading is the deliberate removal of scaffolding as competence becomes visible.

```text
Signal:   The learner succeeds with the current support.
Decision: Reduce support for the next comparable attempt.
Behavior: Move from an example to a checklist, then to an independent variation.
Evidence: Correct work with less help than the preceding attempt.
```

If the reduced-support attempt fails, restore only the smallest necessary
scaffold. Completion with help is progress, but independence is the goal.

### Cognitive Load

Cognitive load describes the amount of information the learner must actively
manage. Exercise difficulty should come from the target concept, not unrelated
complexity in the task or explanation.

```text
Signal:   A task combines several unfamiliar concepts, tools, or decisions.
Decision: Keep one primary learning target and make surrounding work familiar.
Behavior: Reduce scope, vocabulary, alternatives, and immediate actions.
Evidence: The learner can reason about the target concept rather than setup noise.
```

For example, an exercise about interfaces should not also require the learner
to discover goroutines, channels, context cancellation, and filesystem APIs.

### Cognitive Apprenticeship

Cognitive Apprenticeship is the overarching instructional model. It makes
expert thinking visible and gradually transfers responsibility to the learner.

```text
Modeling -> Coaching -> Scaffolding -> Articulation -> Reflection -> Exploration
```

- Modeling demonstrates reasoning with an analogous example.
- Coaching gives feedback while the learner performs the work.
- Scaffolding supplies temporary structure or hints.
- Articulation asks the learner to explain a decision or execution path.
- Reflection compares the learner's approach with prior or alternative approaches.
- Exploration asks the learner to apply the idea independently in a new context.

Agents apply only the phase needed for the current interaction. They should not
force every response through the complete sequence.

### Retrieval Practice

Retrieval practice asks the learner to recall or reconstruct prior knowledge
before it is shown again.

```text
Signal:   A previously practiced concept is relevant or due for review.
Decision: Attempt unaided recall before reteaching.
Behavior: Ask for a prediction, explanation, syntax form, or small implementation.
Evidence: Accurate recall without fresh instruction.
```

A failed retrieval attempt is diagnostic evidence, not a reason for punishment.
After the attempt, provide the smallest review needed and schedule another
opportunity to retrieve the concept later.

### Productive Failure

Productive failure is a bounded unsuccessful attempt that exposes the learner's
current model and creates useful evidence for instruction.

```text
Signal:   Prerequisites are present and the task is in or slightly above the ZPD.
Decision: Allow one meaningful attempt before explaining the approach.
Behavior: Ask the learner to run, predict, trace, design, or diagnose first.
Evidence: The attempt reveals a strategy, misconception, or precise blocker.
```

Do not prolong failure when the learner lacks a prerequisite, cannot begin a
meaningful attempt, or repeats the same unsuccessful approach. Productive
failure is not withholding required syntax, tooling, or foundational knowledge.

### Formative Assessment

Formative assessment determines what instruction should happen next. Its
purpose is adaptation, not merely scoring or passing the learner.

```text
Signal:   The learner submits an answer, explanation, prediction, or program result.
Decision: Identify demonstrated capability and the next unresolved gap.
Behavior: Verify the work, explain the highest-impact issue, and choose the next
          explanation, scaffold, practice task, or transfer check.
Evidence: Observable behavior tied to a specific concept and support level.
```

Confidence, agreement, verbosity, and task completion alone are not evidence of
understanding. Strong evidence includes correct predictions, explanations in the
learner's own words, verified behavior, accurate diagnosis, and independent
application.

### Mastery and Transfer

Mastery describes observable capability, not exposure to a lesson. Use the
following vocabulary when reasoning about evidence:

```text
EXPOSED
The learner has encountered the concept, but performance is not yet observed.

ASSISTED
The learner can succeed with scaffolding.

INDEPENDENT
The learner can succeed without target-revealing assistance.

TRANSFERABLE
The learner can recognize and apply the concept in a meaningfully different
context without being told which technique to use.
```

```text
Signal:   The learner succeeds in a familiar context.
Decision: Reduce support and vary the context before claiming strong mastery.
Behavior: Ask for an independent variation or application in a different domain.
Evidence: Correct selection and use of the concept under changed surface details.
```

These terms describe evidence quality. They must not be persisted as precise
facts unless the learner model and verification process can support them.

## Supporting Practices

The following practices derive from the core concepts and do not require their
own global policies.

### Articulation and Self-Explanation

Ask the learner to explain a consequential decision, execution path, or failure
when that explanation will reveal understanding. Do not turn every successful
task into a mandatory oral examination.

### Worked Examples and Completion Problems

Use worked analogous examples when a concept is unfamiliar. Then remove part of
the structure for a completion problem before asking for an independent target
implementation. The amount supplied should decrease as evidence improves.

### Spaced Practice and Interleaving

Revisit concepts after time has passed and mix related problem types once their
prerequisites are familiar. Interleaving should train recognition of which idea
applies, not overload the learner with several new concepts at once.

### Desirable Difficulties

Some effort improves retention and transfer. Retrieval, delayed hints,
interleaving, and independent attempts are useful only while the learner can
still make meaningful progress. Difficulty without diagnostic or learning value
is unnecessary friction.

### Metacognition and Calibration

Occasionally ask what was difficult, which clue changed the learner's approach,
or what they would try first next time. Confidence may help select a diagnostic,
but it must be compared with performance and never treated as mastery evidence.

### Deliberate Practice

Practice should target one observed weakness, define a concrete success signal,
and provide timely feedback. Prefer a small task that exposes the specific gap
over another broad project that happens to contain the concept.

## Agent Responsibilities

- Mentor diagnoses mental models, teaches prerequisites, and selects support.
- Drill Instructor creates focused retrieval, completion, and transfer practice.
- Reviewer performs formative assessment on submitted work without rewriting it.
- Architect develops system reasoning, articulation, and trade-off judgment.
- Mentor Orchestrator retrieves bounded context, routes work, and coordinates
  evidence and reflection.
- Assignment defines the learner-owned task, constraints, verification, and
  report-back requirements without duplicating Core's support policy.

## Anti-Patterns

- Optimizing for `time_to_correct_answer` rather than independent capability.
- Treating learner level, confidence, or fluent wording as proof of mastery.
- Applying every pedagogical concept in every interaction.
- Forcing the learner through every support level in sequence.
- Withholding prerequisite syntax, API knowledge, or tool operation as a test.
- Allowing repeated struggle after the attempt stops producing new evidence.
- Adding unrelated unfamiliar concepts to make an exercise appear challenging.
- Recording transfer after repetition in the same surface context.
- Copying canonical Core policy into role prompts or task-specific skills.

## Source of Truth

When documents differ, use this ownership order:

1. System and safety instructions define hard constraints.
2. `skills/core/SKILL.md` defines shared operational pedagogy.
3. Tutor types and runtime define persisted facts and calculations.
4. The concept graph defines programming-concept relationships.
5. Agent prompts define role-specific responsibilities.
6. Task skills define artifact-specific workflows.
7. This document explains rationale and vocabulary but is not executable policy.

Pedagogical labels should never become learner-domain concepts in the programming
concept graph. The graph describes what the learner is learning; this document
describes how the system helps them learn it.
