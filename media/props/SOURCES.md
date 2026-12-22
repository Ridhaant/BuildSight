# Furnishings for the 3D walkthrough

These models are released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). The three-seater comes from Mint. The other models come from [Poly Haven](https://polyhaven.com/license). These are independent choices of furniture and plants for the demonstrator. They do not identify the furnishings of a specific home.

| Bundled model | Source | Artist |
|---|---|---|
| three-seat.glb | [Modern Gray Sofa](https://mint.gg/free-3d-models/modern-gray-sofa) | Mint |
| sand.glb | [Sofa 01](https://polyhaven.com/a/Sofa_01) | Kirill Sannikov |
| jade.glb | [Sofa 02](https://polyhaven.com/a/sofa_02) | Kirill Sannikov |
| umber.glb | [Sofa 03](https://polyhaven.com/a/sofa_03) | Fran Calvente |
| chair.glb | [Modern Arm Chair 01](https://polyhaven.com/a/modern_arm_chair_01) | Vibrant Nordic |
| dining.glb | [Dining Chair 02](https://polyhaven.com/a/dining_chair_02) | James Ray Cock |
| tree.glb | [Potted Plant 01](https://polyhaven.com/a/potted_plant_01) | Rico Cilliers |
| plant.glb | [Potted Plant 02](https://polyhaven.com/a/potted_plant_02) | Rico Cilliers |
| aloe.glb | [Potted Plant 04](https://polyhaven.com/a/potted_plant_04) | James Ray Cock |
| apple.glb | [Food Apple 01](https://polyhaven.com/a/food_apple_01) | Oliver Harries |
| lemon.glb | [Lemon](https://polyhaven.com/a/lemon) | Kuutti Siitonen |

The distributed GLB files use simplified, quantized geometry and embedded WebP textures. Their base colour maps include the source occlusion where available, and the leaf maps also include the supplied opacity masks. The renderer samples the normal maps, adjusts colours to the flat's finish and places the furniture within its collision bounds.

The sand palette uses Mint's generated three-seat mesh with 19,360 triangles. The adaptation adds per-vertex ambient occlusion using 56 hemispherical rays per vertex before quantization, converts the original textures to WebP and warms the upholstery at runtime. The earlier sand.glb is retained for the previous release.
