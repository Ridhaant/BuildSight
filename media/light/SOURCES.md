# Lighting and surface maps

The walkable apartments use these [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) texture sources.

- [Marble 001 by ambientCG](https://ambientcg.com/view?id=Marble001) supplies the pale stone in `calacatta-1536.webp` and `calacatta-4096.webp`. The filenames refer to the palette in the model.
- [Marble 006 by ambientCG](https://ambientcg.com/view?id=Marble006) supplies `noir-1536.webp` and `noir-4096.webp` for the dark polished accents.
- [Rough Linen from Poly Haven](https://polyhaven.com/a/rough_linen) supplies the weave in `linen.webp` and `weave.webp`. The albedo is desaturated to allow the apartment's finish colours to show through.
- [Oak Veneer 01 from Poly Haven](https://polyhaven.com/a/oak_veneer_01) supplies the surface normal in `grain.webp`. The existing wood albedo files are listed in [the media inventory](../index.json).

The stone files are WebP encodings of the 4K colour maps with a smaller version for interactive rendering. The weave and grain normal textures use the OpenGL convention. The room illumination fields are calculated directly from the geometry of each model.
