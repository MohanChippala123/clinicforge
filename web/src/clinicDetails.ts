import * as T from 'three';

// Unsplash photographs, stored locally so the walkthrough works offline.
// images.unsplash.com/photo-1470770841072-f978cf4d019e
// images.unsplash.com/photo-1470071459604-3b5ec3a7fe05
// images.unsplash.com/photo-1464822759023-fed622ff2c3b
// images.unsplash.com/photo-1500530855697-b586d89ba3ee
const prints = [
  ['Sky001', new URL('./assets/clinic-print-0.jpg', import.meta.url).href],
  ['Sky', new URL('./assets/clinic-print-1.jpg', import.meta.url).href],
  ['Sky002', new URL('./assets/clinic-print-2.jpg', import.meta.url).href],
  ['Artwork_field001', new URL('./assets/clinic-print-3.jpg', import.meta.url).href],
] as const;

export function refineDetails(root: T.Object3D, onReady: () => void): void {
  // Empty bed: the monitor is powered down. Keep the black display and bezel.
  root.traverse(o=>{
    if(!(o instanceof T.Mesh))return;
    if (/^(Trace|Vital_signs)(00[12])?$/.test(o.name)) o.visible=false;
    // Keep the lid, band, label and bottle together when offsetting a row.
    const piece=/^(?:Reagent|Label|Band|Closure)([0-9]*)$/.exec(o.name);
    if(piece && o.position.x < -2 && o.position.z<0 && o.position.y>1.2){
      const slot=Number(piece[1]);
      o.position.z+=.023*Math.sin(slot*1.7);
      o.position.x+=.005*Math.cos(slot*.85);
    }
  });
  // The exam room dispenser covers the original frame. Hang it on the
  // clear wall beyond the window, keeping its mat and frame together.
  for (const name of ['Artwork_field001', 'Artwork_frame001', 'Artwork_print001']) {
    const part = root.getObjectByName(name);
    if (part) part.position.z = 6.55;
  }
  root.updateMatrixWorld(true);
  // Keep each original oak frame and mat. The imported landscape is
  // composed of four flat silhouettes above a rectangular sky panel.
  const loader = new T.TextureLoader();
  const layers: T.Mesh[] = [];
  root.traverse(object => {
    if (object instanceof T.Mesh && /^Landscape_print/.test(object.name)) layers.push(object);
  });
  for (const [name, url] of prints) {
    const panel = root.getObjectByName(name);
    if (!(panel instanceof T.Mesh) || !panel.parent) continue;
    const size = new T.Box3().setFromObject(panel).getSize(new T.Vector3());
    const facing = -Math.sign(panel.position.x);
    const map = loader.load(url, onReady);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    const photo = new T.Mesh(
      new T.PlaneGeometry(size.z, size.y),
      new T.MeshStandardMaterial({ map, roughness: .64, color: 0xf5f3ed }),
    );
    photo.name = 'Framed photograph ' + name;
    photo.position.copy(panel.position);
    photo.position.x += facing * (size.x / 2 + .001);
    photo.rotation.y = facing * Math.PI / 2;
    photo.receiveShadow = true;
    panel.parent.add(photo);
    for (const layer of layers) {
      const center = new T.Box3().setFromObject(layer).getCenter(new T.Vector3());
      if (center.distanceTo(panel.position) < .5) layer.visible = false;
    }
  }
}

// Render at the monitor's native aspect once per encounter. Mipmaps keep
// fine lettering stable while approaching the workstation.
export function terminalDisplay(title: string, patient: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 1320;
  canvas.height = 720;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#122c34';
  ctx.fillRect(0, 0, 1320, 720);
  ctx.fillStyle = '#21434a';
  ctx.fillRect(0, 0, 1320, 112);
  ctx.fillStyle = '#a0e4d2';
  ctx.fillRect(56, 49, 46, 14);
  ctx.fillRect(72, 33, 14, 46);
  ctx.font = '600 40px Arial';
  ctx.fillStyle = '#effaf7';
  ctx.fillText('PreClinic', 126, 70);
  ctx.textAlign = 'right';
  ctx.font = '32px Arial';
  ctx.fillStyle = '#c1dcd8';
  ctx.fillText('Clinical workstation', 1256, 68);
  ctx.textAlign = 'left';
  ctx.font = '600 72px Arial';
  ctx.fillStyle = '#f5faf9';
  ctx.fillText(title, 68, 270, 1184);
  ctx.fillStyle = '#9ec5c5';
  ctx.font = '34px Arial';
  ctx.fillText('Current patient', 72, 365);
  ctx.font = '48px Arial';
  ctx.fillStyle = '#e3f1ef';
  ctx.fillText(patient, 70, 431, 1180);
  ctx.fillStyle = '#34565b';
  ctx.fillRect(72, 526, 1176, 2);
  ctx.fillStyle = '#a0e4d2';
  ctx.font = '40px Arial';
  ctx.fillText('Select this screen or press E to open', 72, 625);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.flipY = true;
  texture.anisotropy = 4;
  return texture;
}
