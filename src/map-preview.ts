import { bindText } from "./i18n/dom";
import { MessageError, t } from "./i18n";
import { Vector3 } from "three";
import { findMap, loadMapIndex, loadReplayMap, type MapEntry, type ReplayMap } from "./replay/maps";
import { lightUniforms } from "./replay/materials";
import { ObjectiveLayer } from "./replay/objectives";
import { INITIAL_YAW, ReplayStage } from "./replay/stage";
import type { ReplayTheme } from "./replay/theme";
import { buildAc7Cartography, type Ac7Cartography } from "./replay/ac7-cartography";

export function mountMapPreview(dialog: HTMLDialogElement, theme: ReplayTheme, preferred: string | null,
  signal: AbortSignal, onSelect: (slug: string) => void, showAtlas = false) {
  const get = <T extends HTMLElement>(id: string) => dialog.querySelector<T>("#" + id)!;
  const choice = get<HTMLSelectElement>("map-choice"), labels = get("map-labels"), status = get("map-status");
  const retry = get<HTMLButtonElement>("map-retry"), orbit = get<HTMLButtonElement>("map-orbit");
  const stage = new ReplayStage(get("map-canvas"), theme);
  const zones = new ObjectiveLayer(stage.scene, theme), light = lightUniforms(theme);
  const base = import.meta.env.BASE_URL + "maps/";
  let entries: MapEntry[] = [];
  let map: ReplayMap | null = null;
  let cartography: Ac7Cartography | null = null;
  let loading = false;
  let anchors: { element: HTMLElement; point: Vector3 }[] = [];
  let overviewPoints: Vector3[] = [];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  stage.onFrame = now => {
    const visible = cartography?.update(reducedMotion.matches ? 0 : now / 1000, stage);
    if (visible && !reducedMotion.matches) stage.requestAmbientFrame();
  };
  stage.attachControls({ panOnDrag: type => type === "touch" && orbit.getAttribute("aria-pressed") !== "true" });
  stage.afterFrame = () => {
    for (const { point, element } of anchors) {
      const pixel = stage.toScreen(point);
      element.hidden = !pixel;
      if (pixel) { element.style.left = pixel.x + "px"; element.style.top = pixel.y + "px"; }
    }
  };

  function clearMap() {
    if (cartography) {
      stage.scene.remove(cartography.group);
      cartography.dispose();
      cartography = null;
    }
    if (map) {
      stage.scene.remove(map.terrain.root);
      map.terrain.dispose();
      map = null;
    }
    zones.clear();
    anchors = [];
    overviewPoints = [];
    labels.replaceChildren();
    stage.invalidate();
  }
  signal.addEventListener("abort", () => { clearMap(); stage.dispose(); }, { once: true });

  function fit(whole: boolean) {
    if (!map) return;
    const { bounds, height } = map.terrain;
    stage.yaw = whole ? 0 : INITIAL_YAW;
    stage.tilt = whole ? Math.PI / 2 : 0.76;
    if (whole || !overviewPoints.length) {
      stage.fit(bounds, height((bounds.xmin + bounds.xmax) / 2, (bounds.zmin + bounds.zmax) / 2));
    } else stage.fitPoints(overviewPoints);
  }
  function display(next: ReplayMap) {
    map = next;
    stage.setMapExtent(next.terrain.bounds);
    stage.scene.add(next.terrain.root);
    cartography = buildAc7Cartography(next.terrain.bounds, next.terrain.height, next.entry.scene);
    cartography.setAtlas(showAtlas);
    stage.scene.add(cartography.group);
    const objectives = next.info.objectives.filter(o => o.outline.length >= 3);
    zones.build(objectives.map(o => ({ id: o.uid, name: o.name, outline: o.outline })), next.terrain.height);
    overviewPoints = objectives.flatMap(o => o.outline.map(([x,z]) => new Vector3(x, next.terrain.height(x,z), z)));
    anchors = zones.entries().map(zone => {
      const element = document.createElement("span");
      element.textContent = zone.name;
      labels.append(element);
      return { element, point: zone.anchor };
    });
    fit(false);
    status.textContent = "";
  }

  // Keep at most one asset load in flight. If the user chooses another map
  // before it arrives, release the unused resources and load the latest choice.
  async function load() {
    if (loading || signal.aborted) return;
    loading = true;
    retry.hidden = true;
    try {
      if (!entries.length) {
        bindText(status, () => t("正在读取地图列表…"));
        entries = await loadMapIndex(base);
        if (signal.aborted) return;
        if (!entries.length) throw new MessageError("地图列表为空");
        choice.replaceChildren(...entries.map(e => new Option(e.scene, e.slug)));
        choice.value = (entries.find(e => e.slug === preferred) ?? findMap(entries, preferred)
          ?? entries.find(e => e.slug === "central-village") ?? entries[0]).slug;
        choice.disabled = false;
      }
      clearMap();
      while (!signal.aborted) {
        const entry = entries.find(e => e.slug === choice.value)!;
        bindText(status, () => t("正在载入 {0}…", entry.scene));
        let next: ReplayMap;
        try { next = await loadReplayMap(base, entry, light, theme); }
        catch (error) {
          if (choice.value !== entry.slug) continue;
          throw error;
        }
        if (!signal.aborted && choice.value === entry.slug) {
          display(next);
          onSelect(entry.slug);
          break;
        }
        next.terrain.dispose();
      }
    } catch (error) {
      if (!signal.aborted) {
        bindText(status, () => t("地图加载失败（{0}）", error instanceof Error ? error.message : String(error)));
        retry.hidden = false;
      }
    } finally { loading = false; }
  }
  choice.addEventListener("change", load, { signal });
  retry.addEventListener("click", load, { signal });
  orbit.setAttribute("aria-pressed", "false");
  orbit.addEventListener("click", () => orbit.setAttribute("aria-pressed", String(orbit.getAttribute("aria-pressed") !== "true")), { signal });
  get("map-overview").addEventListener("click", () => fit(false), { signal });
  get("map-full").addEventListener("click", () => fit(true), { signal });
  get("map-plus").addEventListener("click", () => stage.zoomAt(.75), { signal });
  get("map-minus").addEventListener("click", () => stage.zoomAt(1/.75), { signal });
  void load();
}
