// AWD explained with the AquaNex paddy-field cross-section (3D scene in public/3d/aquanex/paddy.html):
// groundwater rises, the field floods and drains while the node signals. Locked view: no drag, rotate or zoom.
export function AwdGauge() {
  return (
    <div className="relative aspect-[5/6] w-full bg-[linear-gradient(#cfe3f1,#eef4f6_55%,#e9eee6)]">
      {/* colorScheme matches the embed so the browser keeps the frame transparent */}
      <iframe src="/3d/aquanex/paddy.html?ui=0&lock=1&view=well" title="AquaNex in a paddy field: the water level rises, floods the field and drains"
        loading="lazy" tabIndex={-1} className="pointer-events-none absolute inset-0 h-full w-full border-0" style={{ colorScheme: "light dark" }} />
    </div>
  );
}
