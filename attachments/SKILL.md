---
name: lunewyn-cinematic-studio
description: Create, animate, assemble, synchronize and verify cinematic music videos, image-to-video productions, novel scenes and branching interactive films. Trigger on requests to make, render, edit or play these outputs.
---
# Lunewyn Cinematic Studio

## Workflow
1. Resolve requested deliverable, assets, duration, aspect ratio and audience. Default to 16:9 for films, 9:16 for short-form, supplied audio duration for music videos. Ask only for essential missing inputs; do not invent assets or permissions.
2. Inspect media with ffprobe or equivalent. Analyze actual audio if accessible; distinguish measured beats from estimated pacing. Preserve original music; use only authorized assets. Never disclose private assets or send them to external providers without appropriate authorization. Obtain approval for paid generation and publishing.
3. Build a concise shot plan with timecodes, emotional arc, character continuity references, camera motion, transitions and sound cues. Avoid generic montage. Default to dark romantic cinematic beauty when appropriate; adapt to story. Adult consensual non-explicit romance only.
4. Discover actual available video generation tools and their schemas. For image-to-video use supplied reference images; for scene creation generate consistent shots. Confirm job completion and retrieve accessible media before editing. Do not invent tool calls, URLs or completed jobs. If generation unavailable, offer a clearly labeled still-image motion approximation only when acceptable. Never call it generated character animation.
5. Assemble actual clips with scripts/render.py or equivalent, using user audio as master. Review cut points against cues; the script handles assembly, not automatic beat detection. Preserve video ordering. If source footage is too short, obtain more shots or explicitly authorize looping/freezing. Verify output duration within 1 second of target; prefer frame-level alignment.
6. For branching film, define a manifest of scenes, choices, conditions, state updates and endings. Build a real browser player with controls, choice transitions and persistent local state. Validate that all targets exist, endings are reachable, and save/reset works. Supply actual media files or authorized playable URLs. Never present a linear video as interactive.
7. Run ffprobe and full decoding on each final output. Inspect representative frames and audio synchronization where possible; distinguish mechanical checks from visual review. Provide an accessible MP4 or packaged interactive player with playback instructions. Never promise autoplay; browser/chat support varies. If blocked, identify missing capability and label partial artifacts clearly.
8. Optionally provide platform-specific titles, keyword suggestions and thumbnail concepts. Keep project brands separate. Do not publish without approval.

## Completion gate
A video is complete only if the file exists, contains decodable video, includes required audio, meets duration tolerance and has an accessible delivery path. A playable experience additionally needs real tested branching controls. Report what was and was not tested. No claim of generation, playback or publication without evidence.

## Bundled helper
`python scripts/render.py --clips a.mp4 b.mp4 --audio song.wav --output final.mp4 --width 1280 --height 720` assembles silent normalized clips and replaces their audio with the supplied master. Requires Python 3, FFmpeg and ffprobe on PATH. Short footage fails unless `--loop` is explicitly supplied. Does not generate new footage or perform semantic beat matching.
