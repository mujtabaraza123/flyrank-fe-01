# AI-Assisted Workflow Comparison

Comparing the two rounds shows a clear difference between a vague AI task and a constrained one. In Round 1, the prompt was simply: "Create a settings form with validation." That produced a broad implementation spanning 12 files, with 2,544 insertions and 105 deletions. It created multiple new components and utilities, including ProfileSection, PreferencesSection, SecuritySection, PasswordStrengthIndicator, ToggleSwitch, Toast, settings types, and validation utilities. In Round 2, the prompt used a detailed specification with file/context requirements, constraints, accessibility requirements, edge cases, and a plan → implement → verify workflow. The result was much smaller: 3 files changed, 541 insertions, and the final verification showed typecheck passed with no errors and build exited successfully.

## 1. Correctness
Both approaches were validated with npm run typecheck and npm run build. However, the evidence shows Round 2 had stronger correctness confidence: typecheck passed with no errors and build passed with exit code 0. Round 1 also ran those checks, but the larger implementation created more surface area to validate, review, and potentially regress. The key difference is not that Round 1 was definitively wrong, but that the broader scope made correctness harder to assess and maintain.

## 2. Accessibility
Round 2 explicitly included accessibility requirements in the prompt. Round 1 did not. That matters because accessible behavior is often not a default outcome from a vague request; it has to be specified. The evidence supports the idea that precise prompts help the AI implement requirements intentionally rather than leaving them implicit.

## 3. Edge-case handling
Round 2 explicitly covered edge cases in the brief, while Round 1 did not. This suggests the more detailed prompt was more likely to surface validation states, constraint handling, and boundary conditions before implementation. In AI-assisted development, edge cases are often skipped when the prompt is broad and shallow.

## 4. Review and fixing effort
A concrete AI mistake emerged during review of Round 1: the vague prompt caused the AI to make many unrequested assumptions and generate a much larger implementation than necessary. The AI expanded the feature into 12 files with multiple reusable components and utilities that were not explicitly requested. The review burden was higher because the patch introduced more code and abstractions to inspect. This was not a runtime bug, but it was a verifiable AI workflow mistake: the lack of constraints allowed scope drift and increased review and potential fixing effort.

## 5. Scope control and unnecessary complexity
Round 2 demonstrated far better scope control. It changed only App.tsx, SettingsForm.tsx, and index.css. Round 1 created many components and utilities beyond the likely minimum needed for a settings form, increasing complexity without clear justification. This shows that vague prompts can encourage overbuilding.

## 6. What I learned about AI-assisted development
The strongest lesson is that AI performance improves when the request is specific, constrained, and paired with verification. Clear prompts reduce drift, smaller diffs are easier to review, and explicit accessibility and edge-case requirements produce more intentional output. The precise workflow was more controlled because it framed the task, limited scope, and required verification.

In conclusion, precise prompts, explicit constraints, and verification steps produced a more controlled workflow than the vague prompt. They reduced unnecessary complexity, improved reviewability, and made correctness easier to validate.
