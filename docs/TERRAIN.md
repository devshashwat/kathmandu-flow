# Kathmandu terrain v1

Global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey.

The street scene reads [a local height grid](../public/terrain/valley-v1.bin). The six source tiles come from the [AWS Terrain Tiles archive](https://registry.opendata.aws/terrain-tiles/), in Mapzen's Skadi HGT format. Mapzen documents [how it combines elevation sources](https://github.com/tilezen/joerd/blob/master/docs/data-sources.md) and identifies both [SRTM](https://github.com/tilezen/joerd/blob/master/docs/attribution.md#srtm) and [GMTED2010](https://github.com/tilezen/joerd/blob/master/docs/attribution.md#gmted2010) as public domain. These global land sources permit redistribution. The archive uses SRTM at this resolution in Nepal. The NASA/NGA Shuttle Radar Topography Mission measured the surface in February 2000. USGS began releasing global one-arcsecond coverage in 2014. The archived tiles date to April 2016. This snapshot was retrieved and generated on 2026-12-13 UTC.

## Coverage and limitations

[The sampler](../src/street/elevation.ts) accepts WGS 84 longitude and latitude in degrees and returns approximate metres above mean sea level. These bounds include the outermost samples.

| Region                      | Longitude east | Latitude north | Interval | Columns × rows | Height range  |
| --------------------------- | -------------- | -------------- | -------- | -------------- | ------------- |
| Central valley              | 85.22–85.42    | 27.61–27.81    | 1″       | 721 × 721      | 1,029–2,661 m |
| Valley and foothills        | 85.00–85.70    | 27.37–28.00    | 4″       | 631 × 568      | 284–3,489 m   |
| Distant ridges and Himalaya | 84.05–86.90    | 27.01–28.99    | 18″      | 571 × 397      | 77–8,071 m    |

One arcsecond is roughly 27 m east–west and 31 m north–south in Kathmandu. Radar returns can include trees and buildings. Filtering reduces noise and softens narrow ridges and summits. Use these data for visual relief only. They cannot resolve individual street grades, steps or present-day construction. The renderer uses bilinear interpolation and blends nested grids over the outer eight sample intervals. Beyond the outermost grid the sampler clamps to its nearest edge.

## Reproduction

Use the project's [locked Python 3.12 data environment](../tools/data/README.md) with NumPy. From the repository root run the following command, choosing an external cache path.

```sh
tools/data/.venv/bin/python tools/data/scripts/prepare_terrain.py --cache /tmp/skadi-kathmandu
```

The [generator](../tools/data/scripts/prepare_terrain.py) pins the SHA-256 of each compressed input from `https://s3.amazonaws.com/elevation-tiles-prod/skadi/{latitude}/{latitude}{longitude}.hgt.gz`. It downloads each pairing of N27 and N28 with E084, E085 and E086 once. Only the derived grid ships with the app.

The central grid applies weights of 1, 4, 6, 4, 1 divided by 16 along each axis. The other grids use a centred box average over each sample interval with half weight at the endpoints. Samples round to whole metres. The three grids follow the table order with rows from north to south and columns from west to east. Each grid stores horizontal then vertical first differences as little-endian signed 16-bit integers, using zero beyond the first column and row. A single gzip stream wraps all three.

| Output                   |     Bytes | SHA-256                                                            |
| ------------------------ | --------: | ------------------------------------------------------------------ |
| Packed `valley-v1.bin`   |   849,743 | `e89e564bc7c1141b54417e2edda16040980b83c990a53182cec7f3276039ccd6` |
| Uncompressed differences | 2,209,872 | `8ca13483af9790edd052b4e294dd032f72e5f90a963786e938ac9b63892dbb82` |

Compare the uncompressed digest across platforms because gzip implementations can produce different byte streams.

## Sentinel-2 colour layers

Contains modified Copernicus Sentinel data (2025). [Copernicus data terms](https://dataspace.copernicus.eu/terms-and-conditions) allow reproduction, adaptation and redistribution with attribution. The EU and ESA do not endorse the illustrated scene.

Source [Sentinel-2C Level-2A true-colour COG](https://sentinel-cogs.s3.us-west-2.amazonaws.com/sentinel-s2-l2a-cogs/45/R/UL/2025/11/S2C_45RUL_20251125_0_L2A/TCI.tif), tile 45RUL, acquired 25 November 2025. The [Element 84 Earth Search](https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a/items/S2C_45RUL_20251125_0_L2A) scene-wide cloud estimate was 0.05443%. The original file named TCI.tif has SHA-256 `1a4ead3e1a50b88d8de10895df0485e62ae588e61fd8319e17f30dc477a18e98`.

On 13 December 2026 UTC, GDAL 3.10.3 reprojected the image into two north-up WGS84 RGB WebP files. Reproduce with the following commands from the project root, substituting the path to the downloaded TCI file. The renderer supplies the bounding boxes directly. GDAL's auxiliary metadata files are unnecessary.

```sh
gdalwarp -t_srs EPSG:4326 -te 85.035 27.46 85.635 27.98 -ts 2304 2048 -r average -of WEBP -co QUALITY=78 TCI.tif public/terrain/valley-s2.webp
gdalwarp -t_srs EPSG:4326 -te 85.242 27.633 85.402 27.773 -ts 1536 1536 -r bilinear -of WEBP -co QUALITY=83 TCI.tif public/terrain/centre-s2.webp
```

| Layer  | SHA-256                                                            |
| ------ | ------------------------------------------------------------------ |
| Valley | `e24e7c221bc8c6d1b91bbf44938d1c183b4924b98d173f97c12c6f23b16b6ff5` |
| Centre | `08673ff30b827923d4f17934304ed97aa48bb73a0eff3ff451930114bcc1e4c7` |

The central image also provides an approximate vegetation mask from the relative green, red and blue channel values. The renderer blends the two colour layers and applies directional lighting, haze and colour grading. It smooths local relief at block scale, levels the pond and selected monument bases, and progressively exaggerates distant relief up to 2.2 times to make ridgelines visible on a small screen. Snow, cloud cover, roadside trees and individual building finishes are illustrative. The scene combines different years, seasons and levels of detail. It does not describe present weather, a surveyed road gradient or legal walking access.
