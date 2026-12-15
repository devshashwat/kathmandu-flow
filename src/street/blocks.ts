import { Box3, BufferGeometry, Mesh, Sphere, type MeshLambertMaterial } from 'three'

// Keep the district's shared vertex buffers. Separate triangle indices by block
// so the camera can discard streets behind the player before vertex shading.
export function streetBlocks(
  source: BufferGeometry,
  material: MeshLambertMaterial,
  split: boolean,
) {
  const cells = new Map<number, { bounds: Box3; indices: number[] }>()
  const index = source.index!.array,
    p = source.attributes.position.array
  if (split) {
    for (let i = 0; i < index.length; i += 3) {
      const start = index[i] * 3
      const key = Math.floor(p[start] / 56) * 10000 + Math.floor(p[start + 2] / 56)
      let cell = cells.get(key)
      if (!cell) {
        cell = { bounds: new Box3(), indices: [] }
        cells.set(key, cell)
      }
      const { min, max } = cell.bounds
      for (let j = i; j < i + 3; j++) {
        const n = index[j] * 3
        cell.indices.push(index[j])
        min.x = Math.min(min.x, p[n])
        min.y = Math.min(min.y, p[n + 1])
        min.z = Math.min(min.z, p[n + 2])
        max.x = Math.max(max.x, p[n])
        max.y = Math.max(max.y, p[n + 1])
        max.z = Math.max(max.z, p[n + 2])
      }
    }
  }
  const parts = split
    ? Array.from(cells.values(), ({ indices, bounds }) => {
        const g = new BufferGeometry()
        g.attributes = source.attributes
        g.setIndex(indices)
        g.boundingSphere = bounds.getBoundingSphere(new Sphere())
        return g
      })
    : [source]
  return parts.map((g) => {
    const m = new Mesh(g, material)
    m.receiveShadow = m.castShadow = true
    return m
  })
}
