import { BoxGeometry, Group, Mesh } from 'three'

// The panel travels in the middle of the partition. Its geometric opening
// follows distance to the doorway, so reversing or skipping a walk can never
// leave the camera on the wrong side of an animation.
export function pocketDoors(scene, root, material, point) {
  const geometry = new BoxGeometry(1, 1, 1)
  const doors = []
  function fit(centre, z) {
    const group = new Group()
    group.name = 'Recessed door'
    root.add(group)
    function part(id, x, y, depth, w, h, d) {
      const obj = new Mesh(geometry, material(id))
      obj.position.set(x, y, depth)
      obj.scale.set(w, h, d)
      obj.receiveShadow = true
      group.add(obj)
    }
    const bath = z > 5
    part('darkwood', 0, 1.169, 0, 1.067, 2.278, 0.042)
    for (const face of [-1, 1]) {
      part(bath ? 'wood' : 'darkwood', -0.078, 1.17, face * 0.022, 0.903, 2.271, 0.012)
      part('wood', 0.458, 1.17, face * 0.022, 0.139, 2.271, 0.012)
      part('brass', 0.38, 1.17, face * 0.027, 0.006, 2.271, 0.004)
      // Shallow recessed pulls fit inside the pocket on both sides.
      part('brass', 0.458, 1.084, face * 0.03, 0.046, 0.235, 0.008)
      part('trim', 0.458, 1.084, face * 0.034, 0.032, 0.214, 0.003)
      part('brass', 0.47, 1.084, face * 0.036, 0.006, 0.204, 0.002)
    }
    group.position.set(centre, 0, z)
    const [X, Z] = point(centre, z)
    doors.push({ group, centre, X, Z })
  }
  scene.userData.moveDoors = (pose) => {
    let openCount = 0
    for (const { group, centre, X, Z } of doors) {
      // Respond to a head-on approach sooner than a path past the jamb.
      const x = Math.max(0, Math.abs(pose.x - X) - 0.3)
      const distance = Math.hypot(3.4 * x, pose.z - Z)
      const k = Math.max(0, Math.min(1, (1.52 - distance) / 0.85))
      const offset = k * k * (3 - 2 * k) * 1.106
      if (k === 1) openCount++
      if (group.position.x === centre - offset) continue
      group.visible = k < 1
      group.position.x = centre - offset
      group.updateMatrixWorld(true)
    }
    return openCount
  }
  return fit
}
