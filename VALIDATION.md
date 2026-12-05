# VALIDATION
Only the source digest and archive ref have been verified. No likeness score.

001 neutral front and three-quarter renders show a continuous molded nose and smile but the eyes have severe speckling, lower lids form shelves, the chin is too deep and facial warmth is weak. The front plate looks slightly up and sideways; the frontal camera and pupils both look too straight ahead. First correct the overlapping cornea geometry, socket seating and lower-face depth. No score or Phase 1 pass.

002. Rebuilt the optical assembly with a continuous sclera/pigment mesh and a Fresnel tear surface, seated it deeper, shortened the chin and warmed the cheek paint. Render inspection confirms the irregular speckling on the iris is gone and the lower lids flow into the cheeks. The mouth has acquired pinches beneath its corners, the nose bridge is too tall, and the side study shows an underdeveloped body and a hand without digits. Preserve the eye construction and correct the oral topology and lower face before wardrobe work.

003. Projecting interpolated oral loops onto the cheek surface removed the deep pinches. The open hero smile and recessed oral bowl read at body scale. The tongue intersects the lower lip, and the camera lacks the hero's diagonal eye line. The reference shows a taller near eye with a larger ivory crescent and a softer upper lid. The hand still reads as a mitten in front view. Use measured landmarks to register a hero camera; correct these before judging likeness.

Revision 004. The hero camera uses twelve named features, robust least squares and an orthographic approximation. A two-dimensional drawing does not determine focal length. Its source crop, orientation and per-landmark residuals are stored in production/hero-camera.json and the scene. The fit makes the smile easier to compare. It reveals a weak far-eye silhouette, insufficient upper-lid curvature and excessive sclera below the pigment. The near lower-lid correspondence misses by about 27 original pixels. Confirm landmarks on each revision; never interpret this number as a likeness score. Sculpt rotated orbital planes, then compare under the same measurement scheme. The torso now has fused fingers and thumbs, still requiring palm detailing and posture work.

005. The fitted violet cowl frames the face for silhouette inspection. The outer corner residual moved from 22.6 to 7.4 pixels on the near eye and from 20.5 to 2.1 on the far eye after rotating the orbital planes. The near lower lid still misses by about 23 pixels. In the hero render the left temple breaks through the cowl, the eye highlights read dull and the cheek lacks the plush plane transition in the drawing. Next correct cowl clearance at the evaluated mesh, reshape lower lids, reduce mouth width and validate the optical highlights under moving cameras.

006. The camera-left scalp breakthrough has cleared in the registered hero render. The native groom and shifted cheek volume give a finer facial edge. The upper and lower eyelids still meet at angular corners, and the two eyes do not appear focused on one object. The hand-picked point residual can improve at one corner while worsening elsewhere. Compare continuous opening outlines from both the hero and turnaround before accepting this face.

## Independent recovery audit, 2026-12-04 (Claude Fable 5.2, Perplexity Computer)

Fresh clone of rebirth/m2-the-explorer at 0a2f820. Local and remote heads matched, the working tree was clean, all seven LFS objects downloaded and `sha256sum -c production/assets.sha256` passed. No uncommitted or unsynchronized work from earlier sessions was reachable; the repository is the complete recoverable state.

Revision 006 was reopened in the official Blender 4.3.2 build and rendered from front, three-quarter, side, back, three-quarter rear and face cameras (`assets/mote/renders/006-audit-sheet.png`). Findings, judged against the locked sheet:

- Phase 0 is complete. Phase 1 is partial. Phases 2 and 3 had not started: there is no finished hood, cloak, goggles, embroidery, scarf, clasp, boots, pack, lantern, appendage or galaxy torso geometry anywhere in the repository.
- Face, geometry: the lid openings are almond shaped with a height to width ratio near 0.72; the sheet shows round openings near 0.9. The skull reads tall with a deep chin; the sheet shows a wide low mochi mass whose widest point is the cheek below the eye line. No lilac fringe or side locks exist.
- Face, material: irises are saturated magenta with a small pupil; the sheet shows a near-black centre, a pupil around half the iris diameter, an amber lower crescent and a violet outer ring. Skin is clean but lacks the plush fibre read at body scale.
- Body: an undressed sculpt base with slim legs. No boots, no fur cuffs.
- Hood: a removable fitting shell only, without rim band, point, ornament or goggles.
- Studio: the infinity cove occludes the back and three-quarter rear cameras, so no turnaround was possible in the stored scene.
- Evidence quality: earlier renders were 512 px, 32 samples and undenoised because the Debian build lacked OpenImageDenoise. The official build provides it.

No likeness score is assigned to 006. Its validated techniques (analytic cranium with projected lid and lip loops, separated pigment and tear surfaces, BVH clearance fitting, grown fibre groom) carry forward into the full-character master builder under production/m2/.
