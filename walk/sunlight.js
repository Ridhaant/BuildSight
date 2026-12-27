import { Color, MathUtils, Vector3, Vector4 } from 'three'

// Artistic time study for the sample homes, not solar ephemerides. Stay in
// linear light from the emitters to the HDR transform. All surfaces share
// these uniforms, including models streamed after the user moves the slider.
export function daylightStudy(scene) {
  const cycle = { value: new Vector4(0, 0, 1, 1) }
  const windowLight = { value: new Vector3(1, 1, 1) }
  const cityLight = { value: 1 }
  const roomScale = { value: new Vector3(1, 1, 1) }
  const exposure = new Vector3(1, 1, 1)
  const captured = new Vector3(1, 1, 1)
  const smooth = MathUtils.smoothstep
  function trackCapture(probes) {
    const bake = probes.bake
    probes.bake = (renderer) => {
      if (probes.uniforms.captured.value) return
      captured.copy(exposure)
      roomScale.value.setScalar(1)
      bake(renderer)
    }
  }
  function bind({ root, sun, amb, batches, width, depth }) {
    const sunBase = sun.color.clone()
    const sunset = new Color(1, 0.49, 0.206)
    const noon = sun.position.clone().sub(sun.target.position)
    const shadow = sun.shadow.camera
    const original = { right: shadow.right, top: shadow.top }
    const ambientSky = amb.color.clone()
    const ambientFloor = amb.groundColor.clone()
    const bulbs = root.children.filter((obj) => obj.isPointLight).map((obj) => [obj, obj.intensity])
    const emitters = new Map()
    for (const { mat, shape } of batches.values()) {
      if (mat.name === 'opal' || mat.name === 'light' || shape === 'pleats' || mat.emissive?.getHex()) {
        emitters.set(mat, { base: mat.color?.clone(), radiance: mat.emissiveIntensity })
      }
    }
    let lastHour = 14,
      lastOn = true
    function setLight(hour = 14, lightsOn = true) {
      hour = MathUtils.clamp(Number.isFinite(+hour) ? +hour : 14, 6, 22)
      if (hour === lastHour && lightsOn === lastOn) return
      const morning = hour < 14
      const low = morning ? 1 - smooth(hour, 6.56, 12) : smooth(hour, 14, 18.56)
      const dusk = morning ? 0.91 * (1 - smooth(hour, 5.67, 7.32)) : smooth(hour, 17.2, 19.7)
      const amber = morning
        ? 0.84 * smooth(hour, 5.96, 7.31) * (1 - smooth(hour, 7.31, 10.64))
        : smooth(hour, 14.2, 18.06) * (1 - smooth(hour, 18.06, 19.72))
      const direct = morning ? smooth(hour, 6.34, 8.71) : 1 - smooth(hour, 17.1, 18.6)
      const blue = morning ? 0.1 * (1 - smooth(hour, 8.73, 14)) : 0
      const late = 1 - 0.32 * smooth(hour, 20, 22)
      cityLight.value = late
      const lamp = lightsOn ? 1 + 0.47 * dusk : 0
      cycle.value.set(amber, dusk, lamp, direct)
      const tint = windowLight.value.set(
        (1 - 0.19 * amber - blue) * (1 - dusk) + 0.024 * dusk * late,
        (1 - 0.43 * amber) * (1 - dusk) + 0.049 * dusk * late,
        (1 - 0.67 * amber + blue) * (1 - dusk) + 0.102 * dusk * late,
      )
      // Retain the original box-projected detail as the light changes,
      // re-exposing it relative to the lighting when the probes were made.
      // Planar glass and marble still render the actual new scene each time.
      exposure
        .copy(tint)
        .multiplyScalar(0.74)
        .addScaledVector(lampColor, lamp * 0.26)
      roomScale.value.copy(exposure).divide(captured)
      if (hour !== lastHour) {
        sun.position.copy(noon)
        sun.position.y *= 1 - 0.81 * low
        // Sweep the morning key toward the bedroom glazing. Equal
        // horizontal length keeps the beam and floor shadow in register.
        if (morning) {
          const angle = Math.atan2(-noon.z, -noon.x)
          const azimuth = angle + (1.19 - angle) * (1 - smooth(hour, 7.4, 14))
          const length = Math.hypot(noon.x, noon.z)
          sun.position.x = -length * Math.cos(azimuth)
          sun.position.z = -length * Math.sin(azimuth)
          // Refit the orthographic shadow camera as the beam crosses the
          // apartment, including the far corners of the widest penthouses.
          const side = Math.abs(sun.position.x) / length
          const front = Math.abs(sun.position.z) / length
          const across = width * front + depth * side
          const along = width * side + depth * front
          const height = (along * sun.position.y + 3.32 * length) / sun.position.length()
          shadow.right = 0.52 * across
          shadow.top = 0.52 * height
        } else {
          shadow.right = original.right
          shadow.top = original.top
        }
        shadow.left = -shadow.right
        shadow.bottom = -shadow.top
        shadow.updateProjectionMatrix()
        sun.position.add(sun.target.position)
        sun.updateMatrixWorld(true)
        sun.intensity = 9.25 * direct
        sun.color.copy(sunBase).lerp(sunset, amber)
        scene.userData.dirtyShadows = true
      }
      amb.color.copy(ambientSky)
      amb.groundColor.copy(ambientFloor)
      const bounce = lightsOn ? 0.23 * dusk : 0
      for (const color of [amb.color, amb.groundColor]) {
        color.r = color.r * tint.x + bounce
        color.g = color.g * tint.y + bounce * 0.68
        color.b = color.b * tint.z + bounce * 0.41
      }
      for (const [light, level] of bulbs) light.intensity = lamp * level
      for (const [mat, { base, radiance }] of emitters) {
        if (mat.name === 'opal')
          mat.uniforms.lampRadiance.value = lightsOn ? 2.78 * lamp : 0.14 * (1 - 0.9 * dusk)
        else if (mat.isMeshBasicMaterial) {
          if (lightsOn) mat.color.copy(base).multiplyScalar(lamp)
          else mat.color.setRGB(tint.x, tint.y, tint.z).multiplyScalar(mat.name === 'light' ? 0.086 : 0.21)
        } else mat.emissiveIntensity = radiance * lamp
      }
      lastHour = hour
      lastOn = lightsOn
    }
    scene.userData.setLight = setLight
    return setLight
  }
  const lampColor = new Vector3(1, 0.78, 0.56)
  exposure.copy(lampColor).multiplyScalar(0.26).addScalar(0.74)
  return { uniforms: { cycle, windowLight, roomScale, cityLight }, trackCapture, bind }
}

// Shade the existing Mumbai plates in their native UVs. Detail on building
// facades guides the lit windows, so distant lights follow the architecture
// when looking around. They are illustrative, not a nighttime photograph.
export const eveningSky = `
  uniform vec4 cycle;
  uniform float cityLight;
  float cityHash(vec2 p) {
    vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  vec3 evening(vec3 day, float luminance, bool seaSide, vec2 uv, float v) {
    if(cycle.x+cycle.y<.001)return day;
    float horizon=seaSide?.657:.571;
    float skyBand=smoothstep(horizon-.1,horizon+.145,v);
    float air=skyBand*smoothstep(.105,.285,luminance);
    float falloff=exp(-abs(v-horizon)*4.2);
    vec3 amber=mix(vec3(.91,.51,.29),vec3(.32,.389,.64),smoothstep(horizon,horizon+.37,v));
    vec3 late=day*amber+falloff*air*vec3(.671,.235,.07);
    vec3 view=mix(day,late,cycle.x);
    if(cycle.y<.001)return view;
    vec3 city=day*vec3(.019,.038,.082);
    city+=air*vec3(.006,.029,.056);
    city+=falloff*vec3(.076,.044,.021)*(.16+.84*air);
    float mask=1.-smoothstep(horizon+.071,horizon+.18,v);
    if(seaSide)mask*=smoothstep(.455,.521,v);
    // A coarse sample separates the larger form of each facade from
    // lighter window lintels and the narrow shadows just underneath.
    vec3 coarse=seaSide?textureLod(shore,uv,2.75).rgb:textureLod(urban,uv,2.75).rgb;
    float mean=dot(coarse,vec3(.2126,.7152,.0722));
    float windows=smoothstep(.019,.115,abs(mean-luminance));
    vec2 grid=uv*(seaSide?vec2(518.,369.):vec2(558.,232.));
    float rand=cityHash(floor(grid));
    float building=cityHash(floor(grid*vec2(.139,.052)));
    float local=smoothstep(.69,.79,rand+.18*(building-.5));
    float shade=smoothstep(.015,.11,mean);
    // A narrow ledge separates floors. Filter the grille at distance
    // to keep it from shimmering as the viewer turns on the terrace.
    vec2 line=abs(fract(grid)-.5);
    vec2 radius=max(vec2(.01),.51*fwidth(grid));
    vec2 opening=1.-smoothstep(vec2(.416,.29)-radius,vec2(.416,.29)+radius,line);
    float lit=mask*windows*shade*local*(.29+.82*opening.x*opening.y);
    vec3 bulb=mix(vec3(1.,.555,.219),vec3(.58,.78,1.),smoothstep(.79,.93,building));
    city=city*cityLight+bulb*lit*(.41+rand*.83)*mix(.62,1.,cityLight);
    return mix(view,city,cycle.y);
  }`
