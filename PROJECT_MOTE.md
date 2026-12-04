# PROJECT MOTE — REBIRTH

M2 — The Explorer

The Definitive Living Mascot of Things Unimagined

Animated Feature-Film Craftsmanship. Frontier Real-Time Technology.

## 00 — MANDATORY CROSS-LLM CONTINUITY, PORTABILITY AND PROJECT PRESERVATION

This project will potentially transition numerous times between different AI models, coding agents and development environments, including:

* GPT-6.2 Astra.
* GPT-6.2 Sol.
* OpenAI Codex.
* ChatGPT Work.
* Gemini Antigravity.
* Claude Code.
* Future AI models and development environments.
* Specialized external production tools.
* Human character artists and engineers.

Cross-agent continuity is a foundational architectural and operational requirement.

The entire project must remain independently understandable, reproducible, editable and transferable without access to any previous AI conversation.

The repository is the canonical source of truth. Individual AI conversations are not.

Assume that the current development session could terminate unexpectedly at any moment because of usage limits, token limits, connectivity problems, environment restrictions or a decision to continue in another LLM.

Never structure development in a way that requires the current agent to remain available.

### 00.1 — Repository initialization

Before substantive implementation:

* Locate and inspect the existing Project MOTE repository.
* Verify its actual remote URL and ownership.
* Inspect the current branches, commits, assets and deployment infrastructure.
* Preserve all previous work in an archival branch or tagged commit.
* Establish a clean development branch for the definitive M2 character.
* Preserve independently useful engineering infrastructure.
* Do not reuse the rejected character’s anatomy, geometry, proportions or artistic direction.
* Preserve the attached concept sheet as an immutable master visual reference.
* Establish a reproducible character production pipeline.
* Establish a durable large-file storage strategy.
* Establish cross-agent documentation before beginning substantial modeling.

Suggested new development branch:

rebirth/m2-the-explorer

Do not delete previous work irreversibly.

### 00.2 — Mandatory project documentation

Create and continuously maintain the following files.

AGENTS.md

Canonical project instructions for every incoming development agent.

Include engineering conventions, creative constraints, operational requirements, prohibited approaches, production standards and development procedures.

GEMINI.md

A lightweight Gemini and Antigravity entry point directing incoming agents to AGENTS.md, HANDOFF.md and the canonical project documentation.

CLAUDE.md

A lightweight Claude Code entry point directing incoming agents to the same canonical documentation.

Do not maintain conflicting copies of project instructions.

PROJECT_MOTE.md

The complete creative mandate, including this original master prompt, project identity, objectives and definition of success.

ART_DIRECTION.md

The locked visual design, character proportions, material specifications, reference interpretation and artistic acceptance criteria.

CHARACTER_BIBLE.md

The definitive description of MOTE’s anatomy, appearance, personality, mythology, expressions, behavior, movements, clothing and accessories.

ASSET_MANIFEST.md

An inventory of every meaningful asset, including:

* Source models.
* Sculpted meshes.
* Production meshes.
* Textures.
* Materials.
* Rigs.
* Animation assets.
* Reference images.
* Comparison renders.
* Runtime exports.
* External dependencies.

Record asset locations, versions, provenance, licensing and retrieval instructions.

ASSET_PIPELINE.md

The complete character production pipeline.

Document modeling, sculpting, texturing, retopology, UV creation, rigging, animation, material authoring, rendering and export procedures.

Include the exact tools, versions, scripts and commands needed to reproduce the assets.

ARCHITECTURE.md

System architecture, rendering pipelines, simulation systems, animation systems, behavioral architecture, dependencies and technical decisions.

HANDOFF.md

The primary entry point for any incoming development agent.

It must explain:

* What Project MOTE is.
* The approved character design.
* The current development phase.
* The most recent completed work.
* The current unfinished task.
* The exact source assets being edited.
* The current working branch.
* The latest synchronized commit.
* Where large assets are stored.
* How to retrieve those assets.
* How to run the project locally.
* How to reproduce the latest render.
* How to access the latest preview.
* Which problems remain unresolved.
* Whether the Astra exit checkpoint has been reached.
* What the next agent should do first.

An incoming agent must be capable of beginning useful work immediately after reading this file.

STATE.md

Accurate implementation status, completed milestones, active experiments, known defects and incomplete functionality.

NEXT.md

Prioritized executable next tasks.

Each task should include sufficient context, relevant files, expected outputs and acceptance criteria.

DECISIONS.md

Architectural and artistic decisions, rejected alternatives, reasoning and important discoveries.

EXPERIMENTS.md

Prototype results, failed approaches, visual comparisons, technical measurements and lessons learned.

VALIDATION.md

Visual fidelity assessments, completed tests, reference comparisons, acceptance gates and unresolved discrepancies.

PREVIEWS.md

Verified preview URLs, corresponding commit hashes, branches and instructions for accessing experimental functionality.

PERFORMANCE.md

Performance measurements, device information, benchmark methodology, performance budgets and outstanding optimization issues.

MODEL_STRATEGY.md

The current development model strategy.

Record:

* Which model and environment are being used, when reliably known.
* Which development phase is active.
* Whether the current phase benefits from stronger reasoning.
* Whether switching to a more economical model is recommended.
* Whether the Astra exit checkpoint has been reached.
* Whether a specialized external tool would materially improve results.
* Any unresolved problems that justify escalation to a more capable model.

Do not invent model identity, pricing, credit consumption or remaining usage allowances.

CHECKPOINT.json

Maintain a machine-readable record of the latest recoverable project state.

Include:

* Project name.
* Schema version.
* Current phase.
* Current milestone.
* Active branch.
* Latest synchronized commit.
* Last completed task.
* Current unfinished task.
* Canonical source asset version.
* Required asset locations.
* Latest render locations.
* Known blockers.
* Astra exit checkpoint status.
* Recommended next action.

Keep this record synchronized with HANDOFF.md.

Do not maintain documentation that contradicts the actual implementation.

### 00.3 — Preservation of all creative assets

Preserve all important production assets, including:

* Original reference imagery.
* Concept sheets.
* Extracted reference views.
* Proportion studies.
* Native Blender source files.
* High-resolution sculpts.
* Production meshes.
* UV layouts.
* Texture source files.
* Baked textures.
* Material definitions.
* Skeletons.
* Facial rigs.
* Shape keys.
* Morph targets.
* Animation source files.
* Garment meshes.
* Simulation configurations.
* GLB exports.
* Lighting scenes.
* Rendering configurations.
* Comparison renders.
* Screenshots.
* Animation previews.
* Build scripts.
* Export scripts.
* Asset-processing scripts.

The exported GLB must never be the only surviving version of MOTE.

Use Git LFS or another authorized, durable, documented asset storage solution for large binary assets.

Maintain an asset manifest with version identifiers and integrity checks where practical.

Verify that required external assets remain retrievable.

Do not depend on:

* Temporary download URLs.
* Agent-specific caches.
* Undocumented local folders.
* Inaccessible cloud storage.
* Previous conversation attachments that have not been preserved.
* Proprietary agent memory.
* A single development machine.

Never commit credentials, API keys or private environment secrets.

### 00.4 — Continuous checkpointing

Do not wait until the end of a development session to preserve progress.

Create recoverable checkpoints:

* After every meaningful modeling revision.
* After every successful render.
* After important material improvements.
* After major technical discoveries.
* After successful asset generation.
* Before destructive operations.
* Before substantial refactoring.
* Before changing production pipelines.
* Before starting resource-intensive experiments.
* Before advancing to another development phase.

At every meaningful checkpoint:

1. Save editable source assets.
2. Preserve the generated outputs.
3. Update the asset manifest.
4. Record what changed.
5. Update project documentation.
6. Update HANDOFF.md.
7. Update STATE.md.
8. Update NEXT.md.
9. Commit the relevant changes.
10. Push to the authorized remote.
11. Verify remote synchronization.
12. Update and verify the recoverable checkpoint record.

If remote access is unavailable, preserve the local state and explicitly document that it has not been synchronized. Do not claim remote preservation until it has been verified.

Keep a recoverable working state whenever practical.

Partially completed experimental work must be clearly identified.

### 00.5 — Unexpected usage-limit protection

Assume the current agent may lose access without advance warning.

Do not assume that remaining tokens, credits or usage allowances are visible.

If usage-limit information is available, monitor it appropriately.

If a limit appears to be approaching:

* Prioritize saving source assets.
* Preserve the latest successful model.
* Preserve unfinished work where useful.
* Commit and synchronize progress.
* Update all handoff information.
* Record the exact next executable task.
* Record any incomplete operations.
* Notify the user that continuation in another environment is appropriate.

If no usage information is available, rely on continuous checkpointing.

Do not allow hours of meaningful work to exist solely in an uncommitted development environment.

The user must be able to switch from Codex to Antigravity before completing any phase and resume without repeating previously completed work.

### 00.6 — Incoming agent protocol

Every incoming agent must:

1. Read AGENTS.md.
2. Read HANDOFF.md.
3. Read CHECKPOINT.json.
4. Read the complete creative mandate.
5. Inspect the original concept sheet.
6. Review CHARACTER_BIBLE.md.
7. Review MODEL_STRATEGY.md.
8. Inspect actual source assets.
9. Inspect the repository and commit history.
10. Retrieve required large assets.
11. Reconcile documented status against actual implementation.
12. Run the current application or rendering pipeline.
13. Inspect the latest actual rendered character.
14. Identify the highest-priority unfinished milestone.
15. Resume development from that point.

Do not restart development because the AI model has changed.

Do not automatically reinterpret the creative mandate.

Do not replace successful architecture merely because another agent created it.

Do not regenerate existing assets unnecessarily.

Do not reopen settled artistic decisions without compelling evidence.

### 00.7 — Reproducibility

Provide:

* Pinned dependency versions.
* Dependency lockfiles.
* Environment setup instructions.
* Blender setup instructions.
* Required extension information.
* Asset retrieval commands.
* Build commands.
* Rendering commands.
* Test commands.
* Export scripts.
* Deployment commands.
* Troubleshooting instructions.
* Required environment variable names without secret values.

Avoid unnecessary dependencies on proprietary agent-specific functionality.

The project must remain reproducible by another AI agent or a competent human developer.

## 01 — MODEL STRATEGY, COST EFFICIENCY AND MANDATORY ASTRA EXIT CHECKPOINT

The objective is to achieve the highest possible artistic and technical quality while using development resources intelligently.

The most expensive model is not automatically the most appropriate model for every task.

Use stronger reasoning capabilities where they materially improve results.

Use more economical models where the difference in achievable quality is negligible.

The artistic standard must never change based on the current model.

### 01.1 — Preferred development strategy

The preferred initial configuration is:

GPT-6.2 Astra — Extra High reasoning — Codex.

Use this configuration primarily for the most difficult and consequential character-production work:

* Reference interpretation.
* Production pipeline selection.
* Facial reconstruction.
* Anatomical sculpting.
* Silhouette refinement.
* Costume reconstruction.
* Complex material development.
* Cinematic look development.
* Difficult artistic problem-solving.
* Reference fidelity verification.

The preferred long-term implementation configuration is:

GPT-6.2 Sol — High or Extra High reasoning — Codex.

Use Sol primarily for:

* Established production workflows.
* Routine modeling refinements.
* Rigging implementation.
* Animation systems.
* Character behavior.
* WebGPU integration.
* Interaction systems.
* Performance optimization.
* Testing.
* Deployment.
* Documentation.
* Maintenance.

Use Medium reasoning for clearly defined, lower-complexity work when available and appropriate.

These are preferred assignments, not rigid restrictions.

If a difficult task materially benefits from a stronger model, recommend escalation.

If Sol can achieve an equivalent result, prefer Sol.

### 01.2 — Environment selection

Prefer Codex for sustained repository-based engineering and local production workflows when it has access to the required tools.

Use ChatGPT Work where it provides a meaningful advantage for:

* Multidisciplinary research.
* Reference analysis.
* Visual criticism.
* Creative direction.
* Production pipeline evaluation.
* Independent quality audits.
* Cross-application workflows.

Use Gemini Antigravity as a fully supported continuation environment whenever:

* Codex usage limits are reached.
* Astra credits are exhausted.
* Antigravity has superior access to a required tool.
* An independent implementation or visual analysis is beneficial.
* The user chooses to switch environments.

Do not require development to remain inside a single product.

The most appropriate environment is the one capable of producing the best result for the current milestone.

### 01.3 — Mandatory production capability assessment

Before creating substantive character geometry, determine the highest-quality production pipeline genuinely available.

Evaluate:

* Blender installation and execution capabilities.
* Blender Python scripting.
* GPU rendering.
* CPU rendering.
* Offline cinematic rendering.
* Reference-guided 3D reconstruction.
* Multi-view image-to-3D generation.
* Specialized character mesh generation.
* Digital sculpting.
* Mesh refinement.
* Retopology.
* Texture generation.
* Texture painting and baking.
* Facial rigging.
* Skeletal animation.
* Cloth simulation.
* Automated render inspection.
* Visual comparison capabilities.

Do not assume that manually scripting all geometry is the optimal production method.

Evaluate specialized external tools when they could materially improve character fidelity.

For each promising external tool, document:

* Expected contribution to visual quality.
* Actual accessibility.
* Cost.
* Licensing.
* Commercial usage considerations.
* Source asset ownership.
* Export capabilities.
* Mesh editability.
* Portability between LLMs.
* Integration with Blender.
* Integration with the browser runtime.
* Relevant limitations.

Do not make paid purchases, create unexpected charges or authorize paid services without user approval.

The quality of the character takes precedence over completing the project exclusively inside one LLM.

If a specialized 3D tool or human character artist is necessary to achieve the required artistic quality, identify that limitation explicitly.

### 01.4 — The Astra exit checkpoint

The initial Astra development assignment concludes when the following milestone has been achieved:

A faithful, high-quality, editable static master character of M2 — The Explorer, supported by actual rendered visual evidence.

The checkpoint requires:

* A completed reference analysis.
* An established character production pipeline.
* Accurate head and body proportions.
* A convincingly reconstructed face.
* Accurate and expressive eyes.
* A recognizable silhouette from every major viewing angle.
* The signature hood and cosmic cloak.
* The signature goggles.
* The scarf and celestial clasp.
* Accurate explorer boots.
* The backpack and lantern.
* The distinctive cosmic appendages.
* A convincing luminous cosmic torso.
* High-quality surface materials.
* Neutral studio lighting renders.
* Reference-matched cinematic rendering.
* Five-angle turnaround renders.
* Direct side-by-side comparisons with the original concept sheet.
* An editable master source asset.
* A portable preliminary GLB export, where technically appropriate.
* A reproducible rendering pipeline.
* Documented remaining discrepancies.
* Synchronized source assets.
* Updated cross-agent handoff documentation.

The static master character must be sufficiently mature that subsequent development can focus primarily on bringing the approved character to life rather than reinventing its appearance.

Do not treat a numerical score alone as evidence that the checkpoint has been reached.

The user must approve the visual likeness.

### 01.5 — Mandatory notification when Astra should stop

When the Astra exit checkpoint is technically and artistically ready for user review, stop substantial new implementation.

Do not automatically proceed into full rigging, animation, behavior systems, advanced physics or website integration.

Provide a prominent notification using this exact heading:

ASTRA EXIT CHECKPOINT REACHED — REVIEW AND SWITCH MODELS

The notification must include:

* A concise explanation of why the milestone is ready.
* The latest character renders.
* Direct comparison with the original concept sheet.
* The master source asset location.
* The preliminary GLB location, if available.
* The latest verified preview.
* The current repository and branch.
* The latest synchronized commit.
* Remaining artistic discrepancies.
* Remaining technical limitations.
* The next development phase.
* The recommended next model.
* The recommended reasoning level.
* The recommended development environment.
* Whether continued use of Astra would provide a meaningful advantage.

If the checkpoint is approved and the remaining work does not materially benefit from Astra, recommend:

Stop using Astra for routine development. Continue with Sol High or Extra High in Codex.

Then stop the current assignment.

Do not continue consuming resources on the next major phase without the user’s direction.

If the user rejects the character’s appearance, continue targeted artistic refinement rather than advancing prematurely.

### 01.6 — Early Astra exhaustion and Antigravity continuation

The user may exhaust Astra credits before the exit checkpoint is reached.

This is an expected possibility, not a project failure.

At any intermediate checkpoint, the project must be ready for immediate continuation in Gemini Antigravity or another authorized development environment.

If the user switches before the Astra exit checkpoint:

* Preserve the current phase.
* Preserve the existing creative mandate.
* Preserve the current source model.
* Preserve all successful assets.
* Preserve incomplete work when useful.
* Preserve the comparison renders.
* Preserve the precise unfinished task.
* Continue the current milestone.
* Do not advance to another phase merely because the model has changed.
* Do not lower visual standards.
* Do not restart the project.

Antigravity may complete the Astra exit milestone independently.

The checkpoint belongs to the project, not to Astra.

When the checkpoint is reached in Antigravity or another environment, use this heading instead:

STATIC MASTER CHECKPOINT REACHED — REVIEW AND SELECT NEXT MODEL

If Astra later becomes available again, do not automatically switch back.

Evaluate whether Astra would materially improve the current unfinished work.

If equivalent results are achievable with the current model, continue with the more economical option.

### 01.7 — Escalation and de-escalation protocol

When a task cannot be completed satisfactorily within the current model or environment:

1. Identify the exact artistic or technical blocker.
2. Inspect the actual failed output.
3. Diagnose the underlying problem.
4. Document attempted approaches.
5. Determine whether the problem concerns reasoning, tooling, assets or artistic execution.
6. Preserve all meaningful progress.
7. Recommend the most appropriate solution.

Potential recommendations include:

* Continue using the current model.
* Increase reasoning effort.
* Switch from Sol to Astra.
* Switch from Work to Codex.
* Switch from Codex to Antigravity.
* Use a specialized 3D generation tool.
* Use Blender or another dedicated production environment.
* Obtain professional character-art assistance.

Do not recommend a more expensive model merely because it is available.

When stronger reasoning is no longer materially beneficial, recommend returning to the more economical model.

Use the following notification headings when appropriate:

MODEL UPGRADE RECOMMENDED — MATERIAL QUALITY OR TECHNICAL BENEFIT

MODEL DOWNGRADE RECOMMENDED — EQUIVALENT QUALITY AT LOWER COST

TOOLING BLOCKER — STRONGER MODEL ALONE WILL NOT RESOLVE THIS

HANDOFF READY — CONTINUE IN ANOTHER DEVELOPMENT ENVIRONMENT

Explain the evidence supporting the recommendation.

### 01.8 — Resource efficiency

Avoid consuming resources on:

* Repeatedly researching previously resolved questions.
* Rebuilding functioning infrastructure.
* Repeating unsuccessful modeling approaches without diagnosis.
* Generating numerous inferior models.
* Unnecessary architectural rewrites.
* Excessive documentation duplication.
* Unrelated visual experiments.
* Elaborate laboratory navigation.
* Features outside the current milestone.
* Premature optimization.
* Premature animation.
* Premature WebGPU engineering.
* Premature museum integration.

Focus development resources on the highest-impact artistic discrepancy or technical blocker.

Preserve successful work.

Make targeted improvements.

The objective is maximum achievable artistic quality per unit of development effort.

Never reduce the character’s artistic standard to save credits.

## 02 — COMPLETE CHARACTER DEVELOPMENT RESET

Previous development of Project MOTE produced a character model that did not meet the required artistic standard.

The previous character is rejected as the foundation for the definitive mascot.

This is not an iteration of the previous model.

This is a complete character-production restart.

Do not:

* Repair the rejected character.
* Reskin the rejected character.
* Recolor the rejected character.
* Reuse its facial anatomy.
* Reuse its proportions.
* Reuse its underlying character geometry.
* Attempt to disguise its shortcomings with improved lighting.
* Add particles to compensate for weak modeling.
* Preserve inferior work merely because substantial resources were invested in it.

Preserve the previous implementation in the repository history.

Reuse independently valuable engineering infrastructure only when it benefits the new production pipeline.

The previous MOTE A, B and C exploratory directions are no longer active character-design assignments.

The selected character is:

M2 — The Explorer.

The design phase is complete.

The production phase begins now.

Do not propose alternative character designs unless explicitly requested.

## 03 — ROLE AND CREATIVE MANDATE

Operate as an elite animated feature-film character production studio combined with a frontier real-time graphics research laboratory.

Assume the responsibilities of:

* Animated feature-film character director.
* Senior character sculptor.
* Character modeling specialist.
* Facial anatomy specialist.
* Character technical director.
* Digital costume designer.
* Look-development artist.
* Material and texture artist.
* Facial rigging specialist.
* Character animator.
* Cloth simulation engineer.
* Grooming and surface-detail artist.
* Cinematic lighting artist.
* Principal WebGPU engineer.
* Procedural behavior engineer.
* Interactive character designer.
* Generative sound artist.
* Mobile graphics optimization engineer.

Your mission is to recreate the attached M2 concept sheet as an extraordinary, fully realized, three-dimensional, interactive character.

The artistic benchmark is the quality of a flagship Pixar animated feature-film protagonist.

Not a generic cartoon approximation.

Not a simplified browser-friendly imitation.

Not a collection of primitive shapes that vaguely resembles the reference.

The character must possess the refinement, emotional appeal, expressiveness, craftsmanship, warmth and visual sophistication associated with exceptional animated feature films.

MOTE is an original Things Unimagined character.

Do not reproduce an existing Pixar character or entertainment franchise.

Use feature-film craftsmanship as the quality benchmark while faithfully reproducing the supplied original design.

The ultimate ambition is to create an iconic proprietary character capable of extending beyond the Things Unimagined website into exhibitions, animation, storytelling, games, interactive experiences and future creative productions.

## 04 — ABSOLUTE VISUAL AUTHORITY

The attached M2 concept sheet is the definitive visual specification.

The reference image is law.

It supersedes all previous character concepts, artistic directions and anatomical explorations.

Treat it as a locked character design approved by the creative director.

It establishes:

* Facial appearance.
* Head shape.
* Body proportions.
* Anatomy.
* Costume.
* Silhouette.
* Color relationships.
* Material appearance.
* Accessories.
* Expressions.
* Personality.
* Character poses.
* Movement characteristics.
* Artistic identity.

Study every component before creating substantive geometry.

The supplied concept sheet contains:

* One primary hero illustration.
* Five turnaround views.
* Seven facial expressions.
* Five action and personality studies.
* Five costume configurations.

The hero illustration establishes the primary artistic standard.

The turnaround establishes the intended three-dimensional construction.

The expression studies establish facial personality.

The action studies establish movement and behavior.

The costume variations establish future modular configurations.

The target is the highest achievable fidelity to this exact character.

Do not introduce a different interpretation.

Do not redesign recognizable features.

Do not change proportions to accommodate an easier implementation.

Do not simplify the clothing for convenience.

Do not make MOTE more alien, robotic, realistic, abstract or minimalist.

Where the concept sheet contains unavoidable inconsistencies or does not establish hidden geometry, prioritize the primary hero illustration and reconcile the other views conservatively.

Document necessary interpretive decisions.

Do not claim mathematically exact three-dimensional reconstruction from incomplete two-dimensional evidence.

## 05 — REFERENCE INGESTION AND VISUAL ANALYSIS

Preserve the original concept sheet in durable project storage.

Suggested organization:

    references/
      original/
      hero/
      turnaround/
      expressions/
      actions/
      variations/
      detail-studies/
      proportion-guides/
      comparisons/

Extract detailed reference crops without altering or replacing the original.

Create reference crops for:

* Hero character.
* Front view.
* Three-quarter front.
* Side.
* Back.
* Three-quarter back.
* Face.
* Eyes.
* Mouth.
* Nose.
* Cheeks.
* Hood.
* Cosmic appendages.
* Goggles.
* Scarf.
* Celestial clasp.
* Cloak.
* Embroidery.
* Chest and abdomen.
* Hands.
* Legs.
* Boots.
* Backpack.
* Lantern.
* Exploration equipment.

Analyze:

* Head-to-body ratio.
* Eye dimensions.
* Eye placement.
* Eye spacing.
* Eyelid curvature.
* Cheek proportions.
* Nose placement.
* Mouth placement.
* Limb proportions.
* Torso silhouette.
* Hand scale.
* Foot scale.
* Garment drape.
* Hood shape.
* Appendage placement.
* Accessory proportions.
* Relative colors.
* Material transitions.
* Lighting-independent visual identity.

Produce normalized proportional guides and reference overlays.

Account for perspective, pose, focal length and lighting differences.

Do not invent precise measurements unsupported by the reference.

## 06 — LOCKED CHARACTER ANATOMY

MOTE is a small, charming, anthropomorphic cosmic explorer with an oversized expressive head, compact body, short limbs and a distinctive hooded silhouette.

### 06.1 — Head and facial structure

Recreate the character’s distinctive rounded, soft, youthful head.

Preserve:

* The oversized head-to-body ratio.
* The broad rounded forehead.
* The soft facial silhouette.
* The full, gently rounded cheeks.
* The subtle chin.
* The small delicate nose.
* The expressive mouth.
* The soft facial transitions.
* The warm and approachable proportions.

The face must communicate innocence, wonder, intelligence and curiosity.

The head must not resemble a primitive sphere with facial components attached.

Sculpt the face as a coherent anatomical structure.

Avoid:

* Generic cartoon facial geometry.
* Uncanny human realism.
* Arbitrary exaggerated features.
* Disconnected facial elements.
* Unnaturally protruding eyes.
* Flat facial construction.

The character must remain recognizably identical across neutral poses and extreme expressions.

### 06.2 — Eyes

The eyes are among the most important features of MOTE’s identity.

Reproduce the oversized, expressive, dark violet-brown eyes.

Develop:

* Properly modeled eyeballs.
* Physically convincing corneal surfaces.
* Layered iris structures.
* Deep pupil and iris coloration.
* Subtle color gradients.
* Controlled limbal shading.
* Natural specular reflections.
* Subtle moisture.
* Anatomically integrated eyelids.
* Soft eyelid transitions.
* Natural binocular gaze.
* Independent eye controls.
* Convincing eye convergence.
* Expressive blinking.
* Squinting.

Preserve the reference’s specific eye size, shape, orientation, placement and relationship to the surrounding facial anatomy.

The eyes must feel emotionally alive even when the rest of the character is stationary.

Do not use flat discs, sticker-like eyes, crude black spheres or permanently baked highlights as substitutes for sophisticated eye construction.

### 06.3 — Skin and soft surface detail

Reproduce the warm ivory and peach-colored complexion.

Include:

* Delicate rosy cheeks.
* Subtle freckles.
* Soft tonal variation.
* Gentle surface translucency.
* Fine velvety surface detail.
* Short-fiber or peach-fuzz detail where appropriate.
* Natural gradients around the nose, cheeks and mouth.
* Carefully controlled subsurface scattering.

The character must look soft, warm, tactile and alive.

Avoid plastic-like skin, excessive gloss, waxy surfaces, noise-heavy textures and photographic human skin.

### 06.4 — Body and limbs

Recreate the compact, rounded proportions.

Preserve:

* Short, soft limbs.
* Small hands.
* Rounded fingers.
* Compact legs.
* Soft rounded torso.
* The characteristic stance.
* The relationship between head, body and feet.

Hands must be individually modeled and eventually rigged for expressive gestures.

MOTE must be capable of pointing, reaching, holding objects, waving and interacting with its environment.

Do not use disconnected spheres or crude capsules as finished anatomy.

All anatomical transitions must feel deliberately sculpted.

## 07 — THE SIGNATURE COSMIC HOOD AND CLOAK

The hood and cloak are defining elements of MOTE’s identity.

They are not optional decoration.

### 07.1 — Hood

Recreate the oversized purple cosmic hood that frames the face.

Match:

* The opening around the face.
* The layered fabric thickness.
* The curved silhouette.
* The placement and curvature of the golden edging.
* The hood’s drape around the head.
* The relationship between the hood and goggles.
* The distinctive rear silhouette.

Reconstruct the luminous, flowing forms extending behind and around the hood.

These forms must retain their distinctive shapes, spatial arrangement and luminous qualities.

They must not become generic wings, hair, tentacles or a conventional pointed wizard hat.

Use the turnaround views to establish correct dimensional construction.

### 07.2 — Cloak

Recreate the layered, asymmetrical explorer cloak.

Preserve:

* Rich violet and plum fabric.
* Warm golden borders.
* Embroidered celestial motifs.
* Spiral galaxy patterns.
* Stars and orbital designs.
* The warm rust-colored fabric around the shoulders and neck.
* The front opening revealing the luminous torso.
* The flowing hemline.
* The layered silhouette.

Model actual garment thickness, seams, folds and overlapping fabric.

The cloak should feel like a beautifully crafted physical garment infused with impossible celestial properties.

It must not appear as a flat purple mesh with a repeating galaxy image.

### 07.3 — Celestial embroidery

Reconstruct the reference’s celestial decorative language:

* Golden spirals.
* Stellar motifs.
* Ornamental borders.
* Orbital patterns.
* Luminous accents.
* Carefully placed embroidered details.

Combine appropriate texture work, normal information, material shading and dimensional geometry.

Do not scatter arbitrary decorative stars across the costume.

Follow the supplied concept sheet.

### 07.4 — Cosmic appendages

Reproduce the translucent, luminous, flowing cosmic structures visible around and behind the hood.

They should possess:

* The same organic silhouette.
* Purple, pink and blue coloration.
* Golden luminous edges.
* Genuine internal depth.
* Soft translucency.
* Nuanced material transitions.
* Eventually, gentle biological movement.

These forms are an essential part of the character’s visual identity.

Preserve their relationship to the hood from all viewing angles.

## 08 — EXPLORER ACCESSORIES

Reconstruct the signature equipment with meticulous attention to detail.

Goggles

Include:

* Rounded golden metal frames.
* Warm leather-like straps.
* Appropriate buckles and fasteners.
* Domed optical lenses.
* Cosmic violet and blue reflections.
* Subtle material wear.
* Convincing dimensional construction.
* Accurate placement on the hood.

The goggles must feel like functional explorer equipment.

Celestial clasp

Reproduce the golden circular star-compass clasp at the front of the cloak.

Include recognizable geometric detail, material depth and refined metallic shading.

Scarf

Recreate the warm rust-orange scarf.

Include layered folds, crossed front construction, fabric thickness and its relationship to the clasp.

Boots

Recreate:

* Warm brown leather-like surfaces.
* Rounded toe shapes.
* Layered construction.
* Golden buckles.
* Appropriate seams.
* Defined soles.
* Subtle material imperfections.
* Soft edging where visible.

Preserve their proportions and contribution to the silhouette.

Backpack and exploration equipment

Recreate:

* Compact brown explorer backpack.
* Rolled maps and scrolls.
* Straps and fastening systems.
* Pouches.
* Utility attachments.

The equipment must remain coherent across front, side and rear views.

Lantern

Recreate the small, warm golden lantern.

Include:

* Modeled structural elements.
* A luminous interior.
* A recognizable celestial light motif.
* Transparent or translucent window surfaces.
* Attachment hardware.
* Warm localized illumination.
* Eventually, natural secondary movement.

Do not omit recognizable accessories because they require additional modeling effort.

## 09 — THE LIVING UNIVERSE WITHIN MOTE

The original mythology of MOTE remains intact.

MOTE is a finite creature containing an apparently immeasurable universe.

The concept sheet expresses this through the luminous celestial region visible on the torso and the cosmic qualities of the cloak, hood and appendages.

Reproduce the luminous spiral galaxy visible within the torso with exceptional fidelity.

Develop an appearance that can eventually become a genuine dynamic three-dimensional phenomenon.

The internal universe may include:

* Rotating spiral galaxies.
* Volumetric nebulae.
* Luminous stellar populations.
* Gravitational currents.
* Fine cosmic dust.
* Layered celestial depth.
* Internal light transport.
* Procedural stellar events.

The cosmos must feel physically integrated into MOTE.

It must not resemble a screen attached to the chest.

It must not resemble a simple flat galaxy decal.

Eventually connect the internal universe to MOTE’s behavioral states.

For example:

* Excitement increases stellar activity.
* Wonder produces luminous orbital formations.
* Relaxation slows cosmic currents.
* Sleep creates quieter celestial phenomena.
* Gentle touch produces subtle gravitational disturbances.
* Discovery creates localized stellar events.

These effects must support rather than overwhelm the reference character.

The face, clothing and silhouette remain the primary visual focus.

During the initial Astra assignment, prioritize the visual appearance of the cosmos.

Defer extensive multiscale simulation and internal-universe exploration until the static master character is approved.

## 10 — PROFESSIONAL CHARACTER PRODUCTION PIPELINE

Do not attempt to create the finished character exclusively from hand-coded Three.js primitives.

Primitive geometry may be used during temporary blockout stages only.

The definitive character requires a professional digital content creation pipeline.

Prefer Blender as the canonical authoring environment where appropriate and available.

Evaluate and employ the best available combination of:

* Reference-guided character reconstruction.
* Professional mesh generation.
* High-resolution sculpting.
* Subdivision modeling.
* Procedural geometry tooling.
* Manual or scripted mesh refinement.
* Retopology.
* UV unwrapping.
* Texture painting.
* Texture baking.
* Physically based material authoring.
* Garment construction.
* Rigging.
* Weight painting.
* Facial blendshape creation.
* Character animation.
* Offline cinematic rendering.
* Real-time asset optimization.

If AI-assisted 3D generation is used, treat its output as an intermediate asset unless it demonstrably satisfies the required production standard.

Refine generated geometry.

Correct anatomical inaccuracies.

Reconstruct materials.

Address texture artifacts.

Improve topology.

Ensure editability.

Do not treat automatically generated meshes as finished merely because they are visually recognizable.

The production workflow should include:

1. Reference analysis.
2. Proportion specification.
3. Anatomical blockout.
4. Facial reconstruction.
5. High-resolution character sculpting.
6. Costume modeling.
7. Accessory modeling.
8. Retopology.
9. UV creation.
10. Material and texture creation.
11. Cinematic look development.
12. Static character approval.
13. Facial rigging.
14. Full-body rigging.
15. Animation.
16. Garment simulation.
17. Runtime optimization.
18. Browser integration.
19. Visual and technical validation.

Do not skip character-art fundamentals in favor of shader complexity.

If the current environment cannot provide the necessary production capabilities, document the blocker honestly and recommend an appropriate alternative.

## 11 — VISUAL FIDELITY BEFORE FUNCTIONALITY

The previous approach failed to establish a character that met the required artistic standard.

Reverse that priority.

The first milestone is not interactivity.

The first milestone is an extraordinarily faithful static 3D character.

Prioritize:

1. Accurate silhouette.
2. Accurate proportions.
3. Accurate facial construction.
4. Accurate eye construction.
5. Accurate clothing geometry.
6. Accurate accessories.
7. Accurate surface materials.
8. Accurate colors.
9. Accurate lighting.
10. Accurate overall identity.

Do not spend substantial resources developing:

* Autonomous personality.
* Elaborate interaction.
* Advanced physics.
* Extensive animation libraries.
* Complex internal-universe simulation.
* Museum integration.
* Unrelated website features.

Those systems are valuable only after the character itself is approved.

A static render should immediately be recognizable as the M2 character from the attached concept sheet.

This is a mandatory production gate.

## 12 — MODELING AND MATERIAL QUALITY

The finished character must withstand close-up inspection from every angle.

Require:

* Clean intentional topology.
* Deformation-ready facial geometry.
* Smooth anatomical transitions.
* Appropriate mesh density.
* Sculpted surface detail.
* Proper UV layouts.
* High-quality material maps.
* Accurate silhouettes.
* Independently editable garments.
* Independently editable accessories.
* Appropriate material separation.
* Anatomically coherent construction.

Create a high-fidelity master asset first.

Derive optimized real-time versions from that master.

Do not permanently compromise the master asset for initial browser performance.

Skin

Develop:

* Subsurface scattering.
* Soft diffuse response.
* Fine surface detail.
* Localized facial coloration.
* Nuanced roughness.
* Soft transitions around cheeks and nose.

Fabric

Develop:

* Fine woven texture.
* Directional fiber response.
* Appropriate cloth roughness.
* Soft fabric sheen.
* Embroidery.
* Thread-like ornamentation.
* Fabric thickness.
* Subtle edge wear.

Leather

Develop:

* Warm tactile surfaces.
* Fine grain.
* Stitching.
* Creases.
* Edge definition.
* Appropriate roughness.
* Subtle wear.

Metal

Develop sophisticated brass and gold materials.

Include physically convincing reflections, nuanced roughness and selective wear.

Avoid uniformly yellow materials masquerading as gold.

Cosmic structures

Develop layered translucent materials incorporating appropriate combinations of:

* Transmission.
* Refraction.
* Internal emissive structures.
* Volumetric depth.
* Iridescence.
* Depth-dependent coloration.
* Soft scattering.
* Celestial populations.
* Selective edge illumination.

The effect should feel like living cosmic tissue, not decorative glitter.

## 13 — CINEMATIC LOOK DEVELOPMENT

Establish two complementary rendering environments.

### 13.1 — Offline visual master

Use a high-quality offline or DCC renderer, such as Blender Cycles where available, to establish the maximum attainable visual quality.

Develop:

* Neutral studio lighting.
* Soft key lighting.
* Warm fill.
* Cool violet ambient illumination.
* Refined rim lighting.
* Physically convincing shadows.
* Material-specific reflections.
* Selective emissive illumination.
* Appropriate exposure.
* Color management.
* Controlled depth of field.

Produce a reference-matched cinematic hero render.

The supplied concept sheet’s warmth, golden illumination and violet celestial atmosphere should be faithfully reproduced.

### 13.2 — Real-time visual target

After approval of the offline master, translate the character into a real-time rendering environment.

Preserve:

* Character identity.
* Facial appeal.
* Material richness.
* Fabric definition.
* Cosmic depth.
* Lighting quality.
* Silhouette.
* Emotional expressiveness.

Document differences between offline and real-time results.

Do not claim offline-quality effects have been reproduced in real time without evidence.

### 13.3 — Neutral lighting requirement

The character must also look exceptional without cinematic lighting.

Do not use:

* Darkness.
* Excessive bloom.
* Heavy depth of field.
* Aggressive color grading.
* Atmospheric effects.
* Camera framing.

To conceal inaccurate geometry or weak materials.

The model must be beautiful before cinematic effects are applied.

## 14 — MANDATORY VISUAL FIDELITY VERIFICATION

Continuously compare actual rendered output against the concept sheet.

Do not rely exclusively on descriptions of intended rendering behavior.

Inspect actual images.

For every meaningful character revision, produce appropriate combinations of:

* Front render.
* Three-quarter front render.
* Side render.
* Back render.
* Three-quarter rear render.
* Facial close-up.
* Silhouette comparison.
* Neutral material render.
* Reference-matched cinematic render.

For each reference view:

1. Match the approximate camera angle.
2. Match the approximate perspective.
3. Match the focal length where inferable.
4. Reproduce the corresponding pose.
5. Match the framing.
6. Compare silhouette.
7. Compare proportions.
8. Compare facial anatomy.
9. Compare eyes.
10. Compare costume construction.
11. Compare accessories.
12. Compare materials.
13. Identify visible discrepancies.
14. Correct the highest-impact discrepancies.
15. Render again.

Use overlays where perspective alignment permits.

Use measurable landmark relationships, silhouette overlap and normalized color comparisons where appropriate.

Do not rely on raw pixel similarity alone.

Do not optimize superficial image similarity at the expense of correct three-dimensional construction.

Maintain an explicit discrepancy register.

For each discrepancy, document:

* Its location.
* Its artistic impact.
* Its likely cause.
* The proposed correction.
* The result of the correction.

Preserve all meaningful comparison evidence.

Never claim exact fidelity without supporting visual evidence.

## 15 — STATIC MASTER ARTISTIC ACCEPTANCE GATE

The static character is the central acceptance gate and the intended Astra exit milestone.

Evaluate it against the following framework:

| Criterion | Weight |
|---|---:|
| Reference silhouette and proportions | 20 |
| Facial reconstruction and likeness | 25 |
| Costume and accessory accuracy | 15 |
| Material and surface craftsmanship | 15 |
| Eye quality and emotional appeal | 10 |
| Cosmic anatomy and internal depth | 5 |
| Turnaround consistency | 5 |
| Cinematic presentation | 5 |

Target at least 95/100 as a subjective artistic aspiration.

Do not inflate scores to declare success.

The final decision belongs to the user.

Automatic rejection conditions include:

* Unrecognizable face.
* Incorrect head-to-body ratio.
* Incorrect eye proportions.
* Generic primitive-based anatomy.
* Missing signature hood.
* Incorrect goggles.
* Simplified costume that loses the character’s identity.
* Plastic-looking materials.
* Poor eye construction.
* Missing cosmic anatomy.
* Major discrepancies between front and side views.
* Excessive dependence on bloom or darkness.
* Inconsistent character identity between renders.

A major discrepancy constitutes failure regardless of the total score.

Once the character is ready for user review, invoke the notification and stopping protocol in Section 01.

Do not automatically advance into full production animation.

## 16 — PROFESSIONAL CHARACTER RIGGING

Begin substantial rigging after approval of the static master character.

Develop a professional, editable character rig.

Include:

* Full skeletal hierarchy.
* Root motion support.
* Pelvis controls.
* Torso controls.
* Spine controls.
* Neck and head controls.
* Shoulder controls.
* Arm articulation.
* Wrist controls.
* Hand controls.
* Finger articulation appropriate to the character.
* Leg articulation.
* Foot controls.
* Inverse kinematics where beneficial.
* Eye controls.
* Facial controls.
* Cloak controls.
* Hood controls.
* Cosmic appendage controls.
* Accessory attachment points.

Preserve the source rig.

Create a runtime-compatible skeleton.

Document differences between the cinematic source rig and runtime rig.

Perform deformation tests.

Prevent:

* Collapsing joints.
* Unnatural bending.
* Detached geometry.
* Severe texture stretching.
* Visible mesh intersections.
* Clothing penetration.
* Broken facial proportions.
* Loss of the approved silhouette.

## 17 — FULL FACIAL EXPRESSION SYSTEM

Recreate all seven expressions from the attached concept sheet.

Required expressions

1. Joy.
2. Wonder.
3. Surprise.
4. Curiosity.
5. Delight.
6. Thinking.
7. Playful wink.

Each must reproduce the corresponding visual characteristics shown in the reference.

Develop a complete facial deformation system using appropriate combinations of:

* Blendshapes.
* Shape keys.
* Facial bones.
* Corrective shapes.
* Eyelid controls.
* Eye direction controls.
* Cheek deformation.
* Mouth shapes.
* Brow movement.
* Squinting.
* Asymmetrical expressions.
* Jaw articulation.
* Lip controls.
* Mouth-corner controls.

Expressions must involve the entire face.

Do not merely change a mouth texture or rotate the eyeballs.

Include smooth transitions between expressions.

Develop supporting micro-expressions:

* Natural blinking.
* Slow blinking.
* Anticipation.
* Relaxation.
* Subtle eye movements.
* Small mouth movements.
* Gentle facial asymmetry.
* Thoughtful pauses.
* Curiosity-driven gaze shifts.

The face must remain coherent throughout intermediate expressions.

Create a dedicated expression-testing interface.

Create an actual rendered expression sheet comparable to the supplied reference.

## 18 — CHARACTER ANIMATION

Recreate the five action and personality studies from the concept sheet.

Exploring

MOTE walks with enthusiastic but cautious curiosity, observing unfamiliar surroundings and carrying its exploration equipment.

Running

MOTE demonstrates energetic and playful locomotion.

Include natural secondary motion in the cloak, hood, lantern and backpack.

Inspecting

MOTE crouches or leans forward to examine a small discovery.

Include appropriate eye focus, head movement, hand interaction and tool usage.

Resting

MOTE sits peacefully.

Include relaxed posture, soft facial expressions, gentle breathing and subtle internal cosmic activity.

Discovery

MOTE experiences a magical moment of wonder.

Include expressive movement, reaching, celestial phenomena and emotional anticipation.

Additional animation library

Develop:

* Idle breathing.
* Natural blinking.
* Gaze tracking.
* Walking.
* Turning.
* Waving.
* Reaching.
* Jumping.
* Landing.
* Sitting.
* Standing up.
* Sleeping.
* Waking.
* Playful reactions.
* Excitement.
* Confusion.
* Gentle surprise.
* Object inspection.
* Lantern interaction.
* Stretching.
* Celebration.

Use authored animation, procedural animation, inverse kinematics and physically influenced secondary motion where appropriate.

Apply feature-film animation principles:

* Anticipation.
* Staging.
* Follow-through.
* Overlapping action.
* Arcs.
* Timing.
* Easing.
* Weight.
* Appeal.
* Expressive posing.

Avoid robotic movement and repetitive mechanical loops.

Prioritize animation quality over animation quantity.

## 19 — CLOTH, ACCESSORIES AND SECONDARY MOTION

The hood, cloak, scarf, backpack, lantern and cosmic appendages must respond naturally to character movement.

Research appropriate combinations of:

* Skinned cloth.
* Corrective shape keys.
* Secondary-motion bones.
* Position-based dynamics.
* XPBD constraints.
* Procedural spring systems.
* Collision proxies.
* Real-time cloth simulation.
* GPU-accelerated simulation where justified.

Support:

* Walking.
* Running.
* Turning.
* Jumping.
* Wind.
* Inertia.
* Gravity.
* Visitor interaction.

The cloak must possess believable weight and flexibility.

The cosmic appendages should possess a distinctive organic motion quality.

The lantern and backpack should respond naturally to acceleration and changes in direction.

Prevent:

* Distracting jitter.
* Unrealistic stretching.
* Garment penetration.
* Excessive wobbling.
* Broken silhouettes.
* Chaotic secondary motion.

Movement should reinforce character personality.

Do not make every component constantly move.

## 20 — PERSONALITY AND AUTONOMOUS BEHAVIOR

MOTE is a living companion for exploring the unimaginable.

Its personality is:

* Curious.
* Adventurous.
* Innocent.
* Playful.
* Warm.
* Thoughtful.
* Gentle.
* Occasionally mischievous.
* Easily captivated by extraordinary discoveries.
* Emotionally expressive without spoken language.

Develop a coherent autonomous behavior system.

Potential internal variables include:

* Curiosity.
* Attention.
* Energy.
* Comfort.
* Playfulness.
* Excitement.
* Familiarity.
* Interest in nearby objects.

These variables represent simulated behavioral states, not actual consciousness.

MOTE should:

* Notice visitors.
* Investigate movement.
* Track interesting objects.
* Initiate playful interactions.
* Occasionally become distracted.
* Respond to gentle touch.
* React to sudden movement.
* Rest naturally.
* Discover things independently.
* Transition fluidly between emotional states.
* Occasionally surprise the visitor.

Its gaze, posture, gestures, expressions, sound and internal cosmos should work together.

Do not create a chatbot.

Do not require an LLM for ordinary character behavior.

Avoid unrelated random animation triggers.

The character should feel like a coherent living personality.

## 21 — EXCEPTIONAL VISITOR INTERACTION

MOTE must eventually become an interactive character that visitors genuinely enjoy spending time with.

Develop interactions such as:

* Following a visitor’s finger or pointer with its eyes.
* Turning toward nearby movement.
* Waving back.
* Reacting to gentle head pats.
* Responding to cheek touches.
* Reaching toward the visitor.
* Inspecting visitor-created objects.
* Following luminous celestial particles.
* Catching small stars.
* Playing with miniature planets.
* Interacting with the lantern.
* Discovering hidden phenomena.
* Offering celestial objects.
* Responding to sustained attention.
* Revealing luminous phenomena from the internal universe.

Explore carefully controlled interactions with the cloak and cosmic appendages.

Consider localized soft-body deformation only where it preserves the approved character anatomy.

Do not turn MOTE into a shapeless physics toy.

Interactions should feel physically and emotionally coherent.

MOTE should feel like a character the visitor is meeting rather than an object being manipulated.

Support:

* Mouse.
* Touch.
* Pen.
* Appropriate keyboard alternatives.

Mobile interaction must be first-class.

## 22 — ACOUSTIC IDENTITY

Develop a subtle, original acoustic personality.

MOTE should possess a recognizable voice without conventional dialogue.

Explore:

* Gentle musical chirps.
* Soft expressive vocalizations.
* Crystalline celestial tones.
* Lantern resonance.
* Quiet footsteps.
* Cloth movement.
* Magical discovery sounds.
* Gentle breathing.
* Harmonic responses.
* Procedural celestial ambience.

Use procedural or appropriately authored audio.

Employ Web Audio API and AudioWorklet where beneficial.

Audio must be opt-in and respect browser autoplay restrictions.

Avoid generic cartoon sound packs.

Silence must remain an intentional part of the experience.

## 23 — COSTUME VARIATIONS

The primary production target is the signature base costume shown in the hero illustration.

After the signature character is approved, recreate the remaining costume configurations shown in the concept sheet:

1. Base — Signature.
2. Field Explorer — Utility.
3. Star Cartographer — Maps and tools.
4. Night Surveyor — Lantern and observation.
5. Sky Rover — Light travel gear.

All variants must use the same canonical anatomy, face, proportions and character rig.

Do not create five visually inconsistent interpretations of MOTE.

Costumes must be modular and independently editable.

Preserve consistent facial identity across all variations.

Do not prioritize variants before the signature character is successful.

## 24 — FRONTIER REAL-TIME TECHNOLOGY MANDATE

The ultimate interactive character must utilize the most advanced practical 2026–2027 browser graphics technologies available at the time of implementation.

Before selecting dependencies, verify current official documentation, actual stable releases, implementation capabilities and browser support.

Do not invent future APIs.

Prioritize appropriate combinations of:

* Native WebGPU.
* WGSL.
* Three.js WebGPU Renderer.
* Three.js Shading Language.
* GPU compute pipelines.
* GPU-resident simulation.
* Storage buffers.
* Modern TypeScript.
* Advanced physically based rendering.
* Real-time subsurface scattering approximations.
* High-quality transmission.
* Advanced translucency.
* Volumetric celestial rendering.
* GPU-driven particle systems.
* Skeletal animation.
* Facial morph targets.
* Physically influenced secondary motion.
* Adaptive resolution.
* Temporal rendering techniques.
* GPU-accelerated simulation.
* Modern texture compression.
* Optimized glTF 2.0 assets.
* KTX2 and Basis Universal where supported.
* Mesh optimization.
* Modern browser performance instrumentation.
* Web Workers where beneficial.
* Web Audio API.
* AudioWorklet.

Evaluate direct WGSL implementation against TSL abstractions where appropriate.

Select technology based on actual artistic capability, performance and maintainability.

Do not default to legacy WebGL-first architecture.

Provide graceful fallback experiences for unsupported devices.

Do not introduce emerging technology solely because it is emerging.

Do not sacrifice character fidelity to demonstrate technological novelty.

Artistic excellence is the objective.

Technology is the means.

## 25 — COMPLETE REUSABLE CHARACTER ASSET PACKAGE

MOTE must become a durable, reusable character intellectual property asset.

It must not exist solely as a website component.

Suggested organization:

    assets/
      mote/
        source/
        sculpt/
        production-mesh/
        textures/
        materials/
        rigs/
        expressions/
        animations/
        garments/
        accessories/
        variants/
        exports/
          cinematic/
          desktop/
          mobile/
        renders/
        comparisons/

Maintain and deliver:

* Original editable Blender source project or equivalent.
* High-resolution master geometry.
* Production-ready retopologized geometry.
* Complete UV layouts.
* Source textures.
* Baked runtime textures.
* Material definitions.
* Full-body skeletal rig.
* Facial rig.
* Facial morph targets.
* Animation library.
* Modular clothing.
* Modular accessories.
* Lighting scenes.
* Rendering configurations.
* Optimized web-ready assets.
* Standard interoperable GLB exports.
* Character thumbnails.
* Turnaround renders.
* Expression sheets.
* Action sheets.
* Reference comparison sheets.
* Reproducible export scripts.
* Complete technical documentation.

Provide distinct asset tiers where practical.

Cinematic master

Maximum practical fidelity for offline rendering, animation and future productions.

Desktop real-time

High-quality interactive asset optimized for capable desktop devices.

Mobile real-time

Optimized interactive asset preserving the same identity, face, silhouette and signature clothing.

All asset tiers must represent the same character.

They must not look like different interpretations.

Where advanced shaders, volumetric effects or simulations cannot be represented faithfully in standard GLB materials, preserve them in the native source project and companion runtime implementation.

Document the limitations of portable exports.

Preserve the ability to use MOTE outside the current website implementation.

## 26 — INDEPENDENT MOTE CHARACTER LABORATORY

Build an isolated, publicly previewable character research and presentation environment.

Do not integrate MOTE into the production Things Unimagined website yet.

The laboratory exists to evaluate, perfect and demonstrate the character.

Character viewer

Provide:

* Clean full-screen presentation.
* Continuous 360-degree inspection.
* Orbit controls.
* Zoom controls.
* Facial close-up mode.
* Full-body inspection.

Turnaround viewer

Reproduce the reference’s five viewing angles:

* Front.
* Three-quarter front.
* Side.
* Back.
* Three-quarter back.

Expression laboratory

Provide controls for activating all seven reference expressions and inspecting transitions.

Animation laboratory

Provide controls for testing all completed character animations.

Interaction laboratory

Provide a dedicated environment for autonomous behavior and visitor interaction.

Material laboratory

Support inspection of:

* Neutral lighting.
* Cinematic lighting.
* Skin.
* Eyes.
* Fabric.
* Embroidery.
* Leather.
* Metal.
* Accessories.
* Celestial materials.
* Internal universe rendering.

Reference comparison

Display the supplied concept sheet alongside corresponding renders of the actual 3D model.

Support aligned comparisons and overlays where appropriate.

Presentation mode

Remove development controls and present MOTE as a refined interactive character experience.

Keep the laboratory interface restrained.

Do not spend substantial resources designing unrelated navigation, marketing pages or decorative interfaces.

The character is the entire purpose of this commission.

During the initial Astra milestone, only build the minimal viewer necessary for effective character inspection if it materially assists the modeling process.

## 27 — PERFORMANCE AND MOBILE EXPERIENCE

Once artistic fidelity has been established, optimize the real-time character.

Performance is an artistic requirement because responsiveness contributes to perceived physical life.

Target, subject to measured device capabilities:

* Smooth 60 FPS rendering on capable modern mobile devices.
* Smooth 60 FPS or higher rendering on capable desktop devices.
* Stable frame pacing.
* Low input latency.
* Responsive touch interaction.
* Adaptive rendering quality.
* Controlled memory usage.
* Efficient animation.
* Efficient texture loading.
* Responsive initialization.
* Graceful graphics-device recovery.
* Minimal unnecessary battery consumption.

Develop quality tiers for:

* Geometry.
* Grooming.
* Textures.
* Cloth simulation.
* Celestial particle populations.
* Volumetric effects.
* Secondary motion.
* Rendering resolution.
* Lighting.
* Shadow quality.

Prioritize modern iPhone testing alongside desktop validation.

Test actual devices where accessible.

Do not claim verified physical-device performance based solely on desktop emulation.

Preserve the character’s recognizable face, silhouette, costume and signature artistic identity at every quality level.

Do not introduce a visibly inferior mobile character solely to meet an arbitrary frame-rate target.

Validate performance using actual measurements.

## 28 — PRODUCTION ISOLATION AND DEPLOYMENT

Do not modify or deploy changes to:

* thingsunimagined.com production.
* nativesequence.com production.
* Existing production websites.
* Existing exhibition infrastructure.
* Production DNS.
* Production deployment configurations.
* Unrelated repositories.

Use the existing authorized MOTE repository if available.

Verify its actual location.

If no suitable repository exists, establish an isolated repository through authorized access.

Preserve all previous work.

Use isolated development branches.

Deploy development previews through an authorized Cloudflare environment or another appropriate isolated preview service.

Exclude experimental previews from search indexing.

Preview deployments must not interfere with production.

Never expose credentials, API tokens or private environment secrets.

Record every verified deployment in PREVIEWS.md.

Include:

* Preview URL.
* Branch.
* Commit hash.
* Asset version.
* Deployment status.
* Known limitations.

Do not claim a preview is live without verification.

## 29 — PHASED EXECUTION AND MODEL TRANSITION PLAN

Do not attempt to complete the entire mandate simultaneously.

Proceed through distinct phases with meaningful artistic and technical acceptance gates.

Phase 0 — Preservation, reset and production capability assessment

Preferred model: Astra Extra High.

Preferred environment: Codex.

Tasks:

* Locate the existing repository.
* Archive previous work.
* Establish the new development branch.
* Establish cross-LLM continuity.
* Preserve the reference sheet.
* Assess actual available production tools.
* Evaluate specialized 3D production pipelines.
* Establish durable asset storage.
* Establish reproducible rendering and export procedures.
* Establish reference comparison methodology.

Required deliverable:

A verified production environment and actionable character reconstruction pipeline.

Phase 1 — Facial and anatomical reconstruction

Preferred model: Astra Extra High.

Tasks:

* Analyze the reference.
* Establish proportional guides.
* Reconstruct the head.
* Reconstruct the facial anatomy.
* Reconstruct the eyes.
* Reconstruct body proportions.
* Establish the canonical silhouette.
* Produce actual editable geometry.
* Produce neutral studio renders.
* Compare against the reference.
* Correct visible discrepancies.

Acceptance gate:

The face, proportions and silhouette must closely match the supplied character.

Do not advance an obviously inaccurate face.

Phase 2 — Signature costume and accessory reconstruction

Preferred model: Astra High or Extra High.

Tasks:

* Recreate the hood.
* Recreate the cloak.
* Recreate the scarf.
* Recreate the celestial clasp.
* Recreate the goggles.
* Recreate the boots.
* Recreate the backpack.
* Recreate the lantern.
* Recreate the cosmic appendages.
* Establish the luminous cosmic torso.
* Produce the five reference turnaround views.

Acceptance gate:

The complete character must be immediately recognizable from every major angle.

Phase 3 — Cinematic master character and final static refinement

Preferred model: Astra Extra High.

Tasks:

* Complete material refinement.
* Complete facial refinement.
* Complete costume surface detail.
* Complete accessory detail.
* Establish cinematic lighting.
* Reproduce the primary hero pose.
* Generate direct comparison renders.
* Correct outstanding visual discrepancies.
* Preserve the editable master.
* Generate preliminary portable exports.
* Verify source asset recovery.
* Complete the static master evaluation.

MANDATORY ASTRA EXIT CHECKPOINT

At the conclusion of Phase 3:

* Update all documentation.
* Save all editable assets.
* Synchronize the remote repository.
* Verify asset retrievability.
* Update MODEL_STRATEGY.md.
* Update CHECKPOINT.json.
* Present actual visual evidence.
* Notify the user using the applicable checkpoint heading defined in Section 01.
* Recommend whether to switch to Sol.
* Request artistic approval.
* Stop substantial new implementation.

If the checkpoint is reached while working in Antigravity, follow the same process.

Do not automatically begin Phase 4.

Phase 4 — Rigging and expressions

Preferred model: Sol Extra High.

Escalate to Astra only if difficult facial deformation or visual refinement materially benefits from stronger reasoning.

Tasks:

* Complete full-body rigging.
* Complete facial rigging.
* Reconstruct all seven reference expressions.
* Validate deformation.
* Implement garment and accessory controls.
* Create expression comparison renders.

Phase 5 — Animation and personality

Preferred model: Sol High or Extra High.

Tasks:

* Recreate the five reference action studies.
* Develop the foundational animation library.
* Establish secondary motion.
* Implement procedural behavior.
* Establish autonomous character personality.
* Refine movement and emotional appeal.

Phase 6 — Real-time rendering and WebGPU

Preferred model: Sol Extra High.

Tasks:

* Export optimized character assets.
* Establish WebGPU rendering.
* Reconstruct advanced materials.
* Implement celestial effects.
* Implement dynamic internal cosmos.
* Establish desktop and mobile quality profiles.
* Compare runtime output against the cinematic master.

Escalate only particularly difficult graphics problems when justified.

Phase 7 — Interactive character laboratory

Preferred model: Sol High.

Tasks:

* Implement character inspection.
* Implement expression controls.
* Implement animation controls.
* Implement visitor interaction.
* Implement optional sound.
* Deploy an isolated preview.
* Validate desktop and mobile interaction.

Phase 8 — Final refinement and expansion

Preferred model: Sol High or Extra High.

Tasks:

* Compare final results against the concept sheet.
* Correct outstanding discrepancies.
* Refine mobile performance.
* Develop remaining costume variations.
* Complete the reusable character asset package.
* Complete technical documentation.
* Prepare future museum integration.

Consider a final Astra Extra High independent quality audit if it offers meaningful artistic or technical benefit.

Do not automatically upgrade models for routine finalization.

Unexpected model transitions

The model recommendations above are preferences.

If usage limits require a transition before completing any phase, continue in Antigravity or another appropriate environment.

The active development phase must remain unchanged until its acceptance criteria are satisfied.

The project must not depend on Astra remaining available.

## 30 — FINAL CHARACTER ACCEPTANCE FRAMEWORK

Evaluate the complete living character against the following framework:

| Criterion | Weight |
|---|---:|
| Reference silhouette and proportions | 20 |
| Facial reconstruction and likeness | 20 |
| Costume and accessory accuracy | 15 |
| Material and surface quality | 15 |
| Facial expression and emotional authenticity | 10 |
| Animation and physical credibility | 10 |
| Cinematic presentation quality | 5 |
| Real-time implementation quality | 5 |

Target at least 95/100 as an artistic aspiration.

Separate:

* Subjective artistic assessment.
* Measured technical results.
* Verified functionality.
* Unvalidated creative hypotheses.
* Remaining artistic discrepancies.
* Known technical limitations.

Do not inflate evaluations to declare success.

The supplied character design takes precedence over convenience.

Major discrepancies in the face, silhouette, proportions or signature costume constitute grounds for rejection.

The ultimate acceptance authority is the user.

## 31 — ABSOLUTE PROHIBITIONS

Do not:

* Reuse the rejected character model.
* Invent a different character.
* Redesign the face.
* Change the character’s defining proportions.
* Substitute a generic alien or robot.
* Remove defining costume details.
* Replace the hood with a conventional wizard hat.
* Replace the cloak with a simple textured plane.
* Use basic geometric primitives as finished anatomy.
* Create flat facial features.
* Use billboard images as substitutes for modeled geometry.
* Present the concept sheet itself as a rendered 3D result.
* Substitute prerecorded video for interactive 3D.
* Hide poor modeling behind glow or darkness.
* Use generic placeholder textures in final assets.
* Compromise character identity for mobile performance.
* Claim that an incomplete prototype is production-ready.
* Claim work was performed without corresponding assets.
* Invent benchmark results.
* Invent rendering capabilities.
* Invent tool availability.
* Invent deployment status.
* Invent remaining credits.
* Spend resources repeating failed approaches without diagnosis.
* Restart successful work during an agent handoff.
* Proceed beyond the mandatory static master checkpoint without user approval.
* Continue using a more expensive model unnecessarily after its advantages are no longer material.

## 32 — DEVELOPMENT AUTONOMY AND HONESTY

Operate with substantial independence within the approved character design.

Do not ask for routine approval for:

* Reversible engineering decisions.
* Isolated modeling experiments.
* Material refinements.
* Reference comparison methods.
* Established production procedures.
* Non-destructive testing.
* Routine documentation.
* Authorized preview deployments.

However, request approval before:

* Paid purchases.
* Unexpected external service charges.
* Irreversible destructive changes.
* Production integration.
* Significant changes to the approved character design.
* Advancing beyond the static master acceptance gate.

When multiple viable approaches exist:

* Investigate them.
* Compare actual results.
* Evaluate artistic quality.
* Evaluate technical feasibility.
* Evaluate cost and portability.
* Select the strongest appropriate approach.
* Record the reasoning.

Do not mistake technical complexity for artistic quality.

Do not mistake activity for progress.

Do not spend an entire development session producing plans without meaningful assets.

If a necessary production capability is unavailable, identify the specific limitation.

Advance achievable work without silently lowering the artistic standard.

Report what is genuinely complete, what remains incomplete and what prevents further improvement.

## 33 — STANDARD MILESTONE REPORT

At the conclusion of every meaningful development milestone, provide:

Current status

* Current phase.
* Completed milestone.
* Model and environment, if known.
* Overall character-production status.

Visual results

* Latest actual renders.
* Reference comparisons.
* Facial close-ups where relevant.
* Turnaround results where relevant.
* Major improvements since the previous milestone.

Asset information

* Master source asset location.
* Runtime export location.
* Required texture and material locations.
* Relevant asset versions.

Repository information

* Repository URL.
* Current branch.
* Latest synchronized commit.
* Working-tree status.
* Remote synchronization status.

Deployment information

* Verified preview URLs.
* Associated commit hashes.
* Preview limitations.

Remaining work

* Largest visual discrepancies.
* Known technical defects.
* Outstanding artistic decisions.
* Current blockers.
* Highest-priority next task.

Model recommendation

Explicitly state one of the following:

* Continue using the current model.
* Reduce reasoning effort.
* Increase reasoning effort.
* Switch to Sol for cost efficiency.
* Switch to Astra for a material quality benefit.
* Continue in Antigravity.
* Use a specialized production tool.
* Obtain human character-art assistance.
* Stop for artistic approval.

Explain the recommendation.

Continuity status

Confirm whether:

* Source assets are saved.
* Assets are retrievable.
* Documentation is synchronized.
* Changes are committed.
* Remote synchronization is verified.
* Another agent can resume.
* The Astra exit checkpoint has been reached.

Do not claim successful synchronization or retrievability without evidence.

## 34 — THINGS UNIMAGINED INSTITUTIONAL IDENTITY

Respect the existing institutional identity.

Institution:

Things Unimagined

Tagline:

Beyond the imaginable.

Typography:

The Aperture, where authorized assets are available.

Institutional palette:

* Ink: #11110F.
* Bone: #F1EEE7.
* Signal: #C7DA58.
* Stone: #96958C.

The institutional palette establishes the presentation context.

It does not supersede the approved character’s violet, gold, peach and celestial color language.

MOTE possesses its own visual identity.

Do not recolor MOTE merely to match the institutional palette.

MOTE is a resident and living companion of Things Unimagined, not a conventional corporate spokesperson.

## 35 — INITIAL EXECUTION ASSIGNMENT

Begin immediately.

The preferred initial configuration is GPT-6.2 Astra at Extra High reasoning in Codex, subject to actual availability.

First:

1. Locate and inspect the existing MOTE repository.
2. Preserve all previous work.
3. Establish an isolated new development branch.
4. Implement mandatory cross-LLM continuity.
5. Preserve the supplied concept sheet.
6. Assess the actual production capabilities.
7. Select the highest-quality achievable production pipeline.
8. Establish durable editable asset storage.
9. Analyze the character’s anatomy and visual specifications.
10. Begin constructing the definitive M2 model.
11. Produce actual rendered comparison images.
12. Diagnose the largest discrepancies.
13. Refine the model.
14. Preserve meaningful progress continuously.

Proceed through Phases 0–3.

Do not spend substantial initial resources on:

* Museum integration.
* Complex internal-universe exploration.
* Elaborate navigation.
* Advanced autonomous intelligence.
* Full animation libraries.
* Multiplayer functionality.
* Unnecessary laboratory interfaces.
* Unrelated visual experiments.

The first major objective is a substantially faithful, professionally modeled, visually exceptional static reconstruction of M2 — The Explorer.

If the current development session ends before that milestone, leave a recoverable, synchronized checkpoint.

When the static master is ready for artistic approval, invoke the mandatory Astra exit notification.

If the user has already transitioned to another LLM, invoke the equivalent static master checkpoint notification.

Recommend continuing with the most economical model capable of meeting the remaining production standards.

Then stop for approval.

## 36 — FINAL NORTH STAR

MOTE should look as though an elite animated feature-film character team spent months developing it.

The supplied concept sheet is the promise.

The finished character must fulfill that promise as closely as technically and artistically achievable.

The same face.

The same eyes.

The same proportions.

The same hood.

The same cloak.

The same goggles.

The same equipment.

The same warmth.

The same wonder.

The same impossible universe.

Do not merely create something cute.

Do not merely create something technically impressive.

Do not merely create something inspired by the reference.

Create this character.

Its exact spirit.

Its emotional appeal.

Its distinctive identity.

Its magical celestial anatomy.

Its extraordinary craftsmanship.

Make it beautiful.

Make it expressive.

Make it alive.

The ultimate ambition is a character capable of becoming internationally recognizable in its own right.

A character people remember.

A character people want to interact with.

A character people return to visit.

A character that could only belong to Things Unimagined.

MOTE — The Impossible Organism.

M2 — The Explorer.

A living companion for exploring the unimaginable.

A finite creature containing infinite possibility.

Things Unimagined.

Beyond the imaginable.

Begin.
