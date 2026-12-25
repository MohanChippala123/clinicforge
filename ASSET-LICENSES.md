# Asset provenance

- The rigged seated patient adapts Grab3D's [Man in T-Shirt and Jeans](https://grab3d.com/models/characters/man-in-t-shirt/) under CC0. Grab3D identifies the base mesh and textures as AI-assisted. The seated pose and idle motion were authored for PreClinic in Blender. The browser mesh is decimated, retaining the original UVs and skinning.

- Architectural millwork uses the diffuse and OpenGL normal maps from [Oak Veneer 01 by Jenelle van Heerden](https://polyhaven.com/a/oak_veneer_01), distributed by Poly Haven under CC0.

- Application code, UI copy, CSS, fictional patient, authored fixture, rubric, and demo script were created for this project. No Medkit content was reused.
- The case briefing and patient card use a Blender portrait rendered from the same seated patient mesh.
- The original clinic, furniture, and seated patient are original procedural geometry. These assets serve as a fallback during loading or if the detailed Blender asset is unavailable. System fonts are used.
- Three.js: MIT, https://github.com/mrdoob/three.js/blob/dev/LICENSE
- React and React DOM: MIT, https://github.com/facebook/react/blob/main/LICENSE
- Vite: MIT, https://github.com/vitejs/vite/blob/main/LICENSE
- TypeScript: Apache-2.0, https://github.com/microsoft/TypeScript/blob/main/LICENSE.txt
- openapi-typescript: MIT, https://github.com/openapi-ts/openapi-typescript/blob/main/LICENSE
- FastAPI: MIT, https://github.com/fastapi/fastapi/blob/master/LICENSE
- Pydantic: MIT, https://github.com/pydantic/pydantic/blob/main/LICENSE
- Uvicorn: BSD-3-Clause, https://github.com/Kludex/uvicorn/blob/main/LICENSE.md
- pytest: MIT, https://github.com/pytest-dev/pytest/blob/main/LICENSE
- HTTPX: BSD-3-Clause, https://github.com/encode/httpx/blob/master/LICENSE.md
- Psycopg and psycopg-binary: LGPL-3.0-only (installed package metadata), https://github.com/psycopg/psycopg/blob/master/LICENSE.txt

Dependency lockfiles record exact installed versions, including transitive packages. This list records principal direct dependencies and is not a complete generated software bill of materials. Existing upstream license files and notices remain applicable. No redistribution license for the new application has been selected by its owner.

The connected clinic interior GLB uses PreClinic's original architecture and medical equipment together with the detailed assets listed below. The browser uses lighting tuned for Three.js. The fallback Alex mesh and idle animation are original procedural work.

## Detailed clinic edition

The clinic asset includes third-party meshes and physical materials released under CC0 1.0. The models were resized and placed in Blender, fitted to the room layouts, and exported with texture maps optimized for the browser.

| Source | Use |
| --- | --- |
| [Man Sitting on Chair, Mint](https://mint.gg/free-3d-models/man-sitting-on-chair) | Textured seated base mesh for fictional Alex. Breathing and head turn morphs authored for PreClinic. |
| [Modern Arm Chair 01, Poly Haven](https://polyhaven.com/a/modern_arm_chair_01) | Consultation, exam, and planning chairs. |
| [Modern Wooden Cabinet, Poly Haven](https://polyhaven.com/a/modern_wooden_cabinet) | Consultation and planning storage. |
| [Potted Plant 02, Poly Haven](https://polyhaven.com/a/potted_plant_02) | Corridor and room plants. Hidden soil geometry simplified. |
| [Medical Box, Poly Haven](https://polyhaven.com/a/medical_box) | Examination equipment case. |
| [Vintage Microscope, Poly Haven](https://polyhaven.com/a/vintage_microscope) | Diagnostics workbench prop. |
| [Office Notepads, Poly Haven](https://polyhaven.com/a/office_notepads) | Desk documents. |
| [Painted Plaster Wall](https://polyhaven.com/a/painted_plaster_wall), [Oak Veneer 01](https://polyhaven.com/a/oak_veneer_01), [Terrazzo Tiles](https://polyhaven.com/a/terrazzo_tiles) | Scanned surface maps for walls, worktops, rails, and floors. |

See [Poly Haven's CC0 license](https://polyhaven.com/license) and the [CC0 1.0 deed](https://creativecommons.org/publicdomain/zero/1.0/).

The revised clinic also uses these CC0 models, fitted and textured in Blender.

- Poly Haven's [Metal Office Desk](https://polyhaven.com/a/metal_office_desk), [Wheelchair 01](https://polyhaven.com/a/wheelchair_01), [Metal Stool 02](https://polyhaven.com/a/metal_stool_02), [Tool Cart](https://polyhaven.com/a/tool_cart), [Industrial Microscope](https://polyhaven.com/a/industrial_microscope), and [Wall Clock](https://polyhaven.com/a/wall_clock).
- Mint's [Hospital Exam Table](https://mint.gg/free-3d-models/hospital-exam-table), [Medical Examination Lamp](https://mint.gg/free-3d-models/medical-examination-lamp), and [Desktop Computer Monitor](https://mint.gg/free-3d-models/desktop-computer-monitor).

- [Modern Coffee Table 01, Poly Haven](https://polyhaven.com/a/modern_coffee_table_01), CC0. Earlier consultation side table, retained in the source asset library.
- [Palermo Park, Poly Haven](https://polyhaven.com/a/palermo_park), CC0. Cropped and desaturated panorama used beyond the modeled consultation courtyard. The corridor directory, window frame, and fittings are original ClinicForge work.

- [Source Sans 3](https://github.com/adobe-fonts/source-sans) and [Newsreader](https://github.com/productiontype/Newsreader) are bundled as Latin WOFF2 variable fonts from [Fontsource](https://fontsource.org/). Their SIL Open Font License notices are in `web/src/assets/fonts/`.

Additional fictional patients use Grab3D CC0 assets [Female Athlete](https://grab3d.com/models/characters/female-athlete/), [Woman in Sweater](https://grab3d.com/models/characters/woman-in-sweater/) and [Businessman](https://grab3d.com/models/characters/businessman/). PreClinic uses simplified meshes, a seated pose, idle animation and matching Blender-rendered portraits.
