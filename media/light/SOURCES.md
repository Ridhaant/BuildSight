# Lighting and surface maps

The walkable apartments use these [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) texture sources.

- [Marble 001 by ambientCG](https://ambientcg.com/view?id=Marble001) supplies the pale stone in `calacatta-1536.webp` and `calacatta-4096.webp`. The filenames refer to the palette in the model.
- [Marble 006 by ambientCG](https://ambientcg.com/view?id=Marble006) supplies `noir-1536.webp` and `noir-4096.webp` for the dark polished accents.
- [Rough Linen from Poly Haven](https://polyhaven.com/a/rough_linen) supplies the weave in `linen.webp` and `weave.webp`. The albedo is desaturated to allow the apartment's finish colours to show through.
- [Oak Veneer 01 from Poly Haven](https://polyhaven.com/a/oak_veneer_01) supplies the surface normal in `grain.webp`. The existing wood albedo files are listed in [the media inventory](../index.json).

The stone files are WebP encodings of the 4K colour maps with a smaller version for interactive rendering. The weave and grain normal textures use the OpenGL convention. The room illumination fields are calculated directly from the geometry of each model.

The living room includes reproductions from [The Metropolitan Museum of Art's Open Access collection](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access). All four object records designate the images as public domain.

- [Carpet with Palm Trees, Ibexes, and Birds](https://www.metmuseum.org/art/collection/search/446999) supplies the patterned wool surface in `carpet446999.webp`. The model adapts the pattern to the dimensions of the sitting area.
- [Wheat Field with Cypresses by Vincent van Gogh](https://www.metmuseum.org/art/collection/search/436535) supplies the framed print in `met436535.webp`. The WebP reproduction uses a 2,560-pixel long edge.

- [Under the Wave off Kanagawa by Katsushika Hokusai](https://www.metmuseum.org/art/collection/search/45434) supplies the bedroom woodblock print in `met45434.webp`.
- [A Woman Seated beside a Vase of Flowers by Edgar Degas](https://www.metmuseum.org/art/collection/search/436121) supplies the entrance painting in `met436121.webp`.

The two additional prints are WebP encodings of the museum's public domain images, with a 1,900-pixel long edge. These decorative choices belong to the illustrative model. Neither object is documented as part of a residence at this address.
