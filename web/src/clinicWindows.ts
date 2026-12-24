import * as T from 'three';

// The three privacy panes have separate, flat image inserts in front of
// the glass. Reuse the consultation garden panorama already decoded by glTF.
export function refineWindows(root: T.Object3D): void {
  const garden = root.getObjectByName('Mesh_261');
  if (!(garden instanceof T.Mesh) || !(garden.material instanceof T.MeshBasicMaterial)) return;
  const source = garden.material.map?.image as ImageBitmap | undefined;
  if (!source?.width) return;

  const panes = ['Mesh_243', 'Mesh_244', 'Mesh_245'];
  for (const [index, name] of panes.entries()) {
    const pane = root.getObjectByName(name);
    if (!(pane instanceof T.Mesh) || !(pane.material instanceof T.MeshBasicMaterial)) continue;
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 320;
    const context = canvas.getContext('2d');
    if (!context) continue;

    // Blur once at load. The lower band scatters more light for privacy.
    const width = Math.min(source.width, source.height * 1.6);
    const height = width / 1.6;
    const left = (source.width - width) * [.13, .52, .85][index];
    context.filter = 'blur(8px) brightness(1.55) saturate(0.67)';
    context.drawImage(source, left, (source.height - height) / 2, width, height, -25, -16, 562, 352);
    context.filter = 'none';
    const frost = context.createLinearGradient(0, 0, 0, canvas.height);
    frost.addColorStop(0, 'rgba(237,248,255,.70)');
    frost.addColorStop(.42, 'rgba(225,240,244,.43)');
    frost.addColorStop(.82, 'rgba(217,232,230,.76)');
    frost.addColorStop(1, 'rgba(206,219,216,.88)');
    context.fillStyle = frost;
    context.fillRect(0, 0, canvas.width, canvas.height);
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.flipY = true;
    const material = pane.material.clone();
    material.map = map;
    material.toneMapped = false;
    pane.material = material;
  }
}
