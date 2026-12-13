"""Create the Kathmandu street renderer's local elevation grid from Skadi tiles."""

import argparse
import gzip
import hashlib
from pathlib import Path
from urllib.request import urlopen

import numpy as np

SOURCE = 'https://s3.amazonaws.com/elevation-tiles-prod/skadi/'
SHA256 = {
    'N27E084': '31c6ca2861dfd3da1b5e20e8d459584383069882c31ca84ddfab0cd77abe799c',
    'N27E085': 'a0db33f173a26e557fdc9393637118989cea02faeebaab5d287cf6460b40a9dc',
    'N27E086': '0e95b43508321ee2b3d9454797130bf1c972737377eff4cb07b4cf912138aad1',
    'N28E084': '83f19d50f954ea7e277bc28cdbe5310f2bd701cae066be3408d6bd2d2acdcce6',
    'N28E085': '0430900f931bfbd53b5f2cd84ecfc4b23150df5ede14120d28368a63025c0120',
    'N28E086': '492bbef252dc022aa91d7a80d0f1bd913c69b86cc57157e251f77549f1260f0c',
}

# Inclusive degrees west, north, east, south, then output interval in arcseconds.
GRIDS = [
    (85.22, 27.81, 85.42, 27.61, 1),
    (85.00, 28.00, 85.70, 27.37, 4),
    (84.05, 28.99, 86.90, 27.01, 18),
]


def mosaic(cache):
    """Six HGT tiles, north to south. Shared posts belong to the eastern/northern tile."""
    cache.mkdir(parents=True, exist_ok=True)
    result = np.empty((7201, 10801), dtype=np.int16)
    for key, digest in SHA256.items():
        path = cache / (key + '.hgt.gz')
        if path.is_file():
            data = path.read_bytes()
        else:
            with urlopen(SOURCE + key[:3] + '/' + path.name, timeout=60) as response:
                data = response.read(30_000_000)
        if hashlib.sha256(data).hexdigest() != digest:
            raise ValueError(f'Unexpected source bytes for {key}')
        if not path.exists():
            path.write_bytes(data)
        tile = np.frombuffer(gzip.decompress(data), dtype='>i2').reshape(3601, 3601)
        if tile.min() < 0 or tile.max() > 9000:
            raise ValueError(f'Missing or implausible elevation in {key}')
        row = (28 - int(key[1:3])) * 3600
        col = (int(key[4:]) - 84) * 3600
        result[row:row+3601, col:col+3601] = tile
    return result


def sample(dem, west, north, east, south, step):
    """Reduce radar noise and aliasing before sampling at each resolution."""
    left, right = [round((lng - 84) * 3600) for lng in (west, east)]
    top, bottom = [round((29 - lat) * 3600) for lat in (north, south)]
    kernel = [1, 4, 6, 4, 1] if step == 1 else [1] + [2] * (step - 1) + [1]
    radius = len(kernel) // 2
    # Separable low-pass filter with integer weights. Sum rows and columns separately.
    box = dem[top-radius:bottom+radius+1, left-radius:right+radius+1]
    width, height = right-left+1, bottom-top+1
    rows = sum(weight * box[i:i+height:step, :].astype(np.int32)
               for i, weight in enumerate(kernel))
    values = sum(weight * rows[:, i:i+width:step] for i, weight in enumerate(kernel))
    divisor = sum(kernel) ** 2
    return ((values + divisor // 2) // divisor).astype('<i2')


def build(cache, output):
    dem = mosaic(cache)
    decoded = bytearray()
    for spec in GRIDS:
        grid = sample(dem, *spec)
        print(spec, grid.shape, int(grid.min()), int(grid.max()))
        # Delta coding improves gzip compression in flat areas.
        grid[:, 1:] -= grid[:, :-1]
        grid[1:, :] -= grid[:-1, :]
        decoded.extend(grid.tobytes())
    packed = gzip.compress(bytes(decoded), compresslevel=9, mtime=0)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_bytes(packed)
    print('Raw', len(decoded), hashlib.sha256(decoded).hexdigest())
    print('Gzip', len(packed), hashlib.sha256(packed).hexdigest())


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--cache', type=Path, required=True)
    parser.add_argument('--output', type=Path, default=Path('public/terrain/valley-v1.bin'))
    args = parser.parse_args()
    build(args.cache, args.output)
