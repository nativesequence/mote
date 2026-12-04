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
