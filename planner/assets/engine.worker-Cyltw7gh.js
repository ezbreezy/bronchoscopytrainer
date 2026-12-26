var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n)),l=`{\r
  "version": "0.1",\r
  "description": "Canonical airway names used for labels, trachea to segmental bronchi. Display the full name; the code is an optional cross-reference. Directions are unit-ish hints in LPS (+x patient left, +y posterior, +z superior) used only for automatic suggestions; 'medial'/'lateral' are resolved per side. A name with \\"variant_of\\": \\"<id>\\" is an alternative way to name the same territory when the branching differs from the usual pattern (lb1 + lb2 together stand in for lb1_2 when the apicoposterior segment arises as separate apical and posterior bronchi). Variant names are never matched by prototype; the label stage suggests them by rank, and checklists count the base name as satisfied when the base name or all of its variant names are assigned (so the segmental checklist stays at 18 and variant names are not counted separately).",\r
  "names": [\r
    { "id": "trachea", "name": "Trachea", "level": "trachea", "side": null, "lobe": null, "code": null, "parent": null },\r
\r
    { "id": "rmb", "name": "Right main bronchus", "level": "main", "side": "R", "lobe": null, "code": null, "parent": "trachea" },\r
    { "id": "lmb", "name": "Left main bronchus", "level": "main", "side": "L", "lobe": null, "code": null, "parent": "trachea" },\r
\r
    { "id": "rul", "name": "Right upper lobe bronchus", "level": "lobar", "side": "R", "lobe": "RUL", "code": null, "parent": "rmb" },\r
    { "id": "bi", "name": "Bronchus intermedius", "level": "lobar", "side": "R", "lobe": null, "code": null, "parent": "rmb" },\r
    { "id": "rml", "name": "Right middle lobe bronchus", "level": "lobar", "side": "R", "lobe": "RML", "code": null, "parent": "bi" },\r
    { "id": "rll", "name": "Right lower lobe bronchus", "level": "lobar", "side": "R", "lobe": "RLL", "code": null, "parent": "bi" },\r
    { "id": "rll_basal", "name": "Right lower lobe basal trunk", "level": "trunk", "side": "R", "lobe": "RLL", "code": null, "parent": "rll" },\r
    { "id": "lul", "name": "Left upper lobe bronchus", "level": "lobar", "side": "L", "lobe": "LUL", "code": null, "parent": "lmb" },\r
    { "id": "lul_upper", "name": "Left upper lobe bronchus, upper division", "level": "trunk", "side": "L", "lobe": "LUL", "code": null, "parent": "lul" },\r
    { "id": "lingula", "name": "Lingular bronchus", "level": "trunk", "side": "L", "lobe": "LUL", "code": null, "parent": "lul" },\r
    { "id": "lll", "name": "Left lower lobe bronchus", "level": "lobar", "side": "L", "lobe": "LLL", "code": null, "parent": "lmb" },\r
    { "id": "lll_basal", "name": "Left lower lobe basal trunk", "level": "trunk", "side": "L", "lobe": "LLL", "code": null, "parent": "lll" },\r
\r
    { "id": "rb1", "name": "Right upper lobe bronchus, apical segment", "level": "segmental", "side": "R", "lobe": "RUL", "code": "RB1", "parent": "rul", "dir": [0, 0, 1] },\r
    { "id": "rb2", "name": "Right upper lobe bronchus, posterior segment", "level": "segmental", "side": "R", "lobe": "RUL", "code": "RB2", "parent": "rul", "dir": [-0.3, 1, 0.3] },\r
    { "id": "rb3", "name": "Right upper lobe bronchus, anterior segment", "level": "segmental", "side": "R", "lobe": "RUL", "code": "RB3", "parent": "rul", "dir": [-0.3, -1, 0] },\r
    { "id": "rb4", "name": "Right middle lobe bronchus, lateral segment", "level": "segmental", "side": "R", "lobe": "RML", "code": "RB4", "parent": "rml", "dir": [-1, -0.5, -0.3] },\r
    { "id": "rb5", "name": "Right middle lobe bronchus, medial segment", "level": "segmental", "side": "R", "lobe": "RML", "code": "RB5", "parent": "rml", "dir": [0.3, -1, -0.5] },\r
    { "id": "rb6", "name": "Right lower lobe bronchus, superior segment", "level": "segmental", "side": "R", "lobe": "RLL", "code": "RB6", "parent": "rll", "dir": [0, 1, 0.2] },\r
    { "id": "rb7", "name": "Right lower lobe bronchus, medial basal segment", "level": "segmental", "side": "R", "lobe": "RLL", "code": "RB7", "parent": "rll_basal", "dir": [0.5, 0, -1] },\r
    { "id": "rb8", "name": "Right lower lobe bronchus, anterior basal segment", "level": "segmental", "side": "R", "lobe": "RLL", "code": "RB8", "parent": "rll_basal", "dir": [-0.3, -1, -1] },\r
    { "id": "rb9", "name": "Right lower lobe bronchus, lateral basal segment", "level": "segmental", "side": "R", "lobe": "RLL", "code": "RB9", "parent": "rll_basal", "dir": [-1, 0.2, -1] },\r
    { "id": "rb10", "name": "Right lower lobe bronchus, posterior basal segment", "level": "segmental", "side": "R", "lobe": "RLL", "code": "RB10", "parent": "rll_basal", "dir": [-0.2, 1, -1] },\r
\r
    { "id": "lb1_2", "name": "Left upper lobe bronchus, apicoposterior segment", "level": "segmental", "side": "L", "lobe": "LUL", "code": "LB1+2", "parent": "lul_upper", "dir": [0.2, 0.5, 1] },\r
    { "id": "lb1", "name": "Left upper lobe bronchus, apical segment", "level": "segmental", "side": "L", "lobe": "LUL", "code": "LB1", "parent": "lul_upper", "dir": [0, 0.1, 1], "variant_of": "lb1_2" },\r
    { "id": "lb2", "name": "Left upper lobe bronchus, posterior segment", "level": "segmental", "side": "L", "lobe": "LUL", "code": "LB2", "parent": "lul_upper", "dir": [0.6, 0.6, 0.4], "variant_of": "lb1_2" },\r
    { "id": "lb3", "name": "Left upper lobe bronchus, anterior segment", "level": "segmental", "side": "L", "lobe": "LUL", "code": "LB3", "parent": "lul_upper", "dir": [0.3, -1, 0.3] },\r
    { "id": "lb4", "name": "Lingular bronchus, superior segment", "level": "segmental", "side": "L", "lobe": "LUL", "code": "LB4", "parent": "lingula", "dir": [1, -0.5, 0] },\r
    { "id": "lb5", "name": "Lingular bronchus, inferior segment", "level": "segmental", "side": "L", "lobe": "LUL", "code": "LB5", "parent": "lingula", "dir": [0.3, -1, -0.7] },\r
    { "id": "lb6", "name": "Left lower lobe bronchus, superior segment", "level": "segmental", "side": "L", "lobe": "LLL", "code": "LB6", "parent": "lll", "dir": [0, 1, 0.2] },\r
    { "id": "lb7_8", "name": "Left lower lobe bronchus, anteromedial basal segment", "level": "segmental", "side": "L", "lobe": "LLL", "code": "LB7+8", "parent": "lll_basal", "dir": [-0.2, -1, -1] },\r
    { "id": "lb9", "name": "Left lower lobe bronchus, lateral basal segment", "level": "segmental", "side": "L", "lobe": "LLL", "code": "LB9", "parent": "lll_basal", "dir": [1, 0.2, -1] },\r
    { "id": "lb10", "name": "Left lower lobe bronchus, posterior basal segment", "level": "segmental", "side": "L", "lobe": "LLL", "code": "LB10", "parent": "lll_basal", "dir": [0.2, 1, -1] }\r
  ],\r
  "labels_file": {\r
    "description": "Human labels live in <data>/work/<case>/labels.json, separate from tree.json so the tree can be rebuilt. Each entry is matched to a node by node_id, falling back to the node whose distal centerline point is nearest anchor_lps (within 3 mm). An entry with \\"artefact\\": true marks a spurious branch, and one with \\"cleared\\": true (status verified, name_id and name null) records that a human rejected any name for that node; both stay unlabelled and are listed in label_report.json.",\r
    "example": {\r
      "case_id": "lidc-0297",\r
      "updated": "2026-11-10T12:00:00Z",\r
      "labels": [\r
        { "node_id": "b5", "anchor_lps": [-40.1, 10.2, 1290.5], "name_id": "rul", "name": "Right upper lobe bronchus", "segment": null, "status": "verified", "variant": null, "artefact": false }\r
      ]\r
    }\r
  }\r
}\r
`,u=`{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "$id": "https://bronchmap.local/schemas/tree.schema.json",
  "title": "BronchMap airway tree",
  "description": "Airway tree structure with an optional anatomical label layer. Valid with zero labels.",
  "type": "object",
  "required": ["schema_version", "case_id", "coordinate_system", "root", "nodes"],
  "additionalProperties": false,
  "properties": {
    "schema_version": { "const": "0.1" },
    "case_id": { "type": "string", "minLength": 1 },
    "coordinate_system": {
      "type": "object",
      "required": ["frame", "units"],
      "additionalProperties": false,
      "properties": {
        "frame": { "const": "LPS" },
        "units": { "const": "mm" },
        "spacing_mm": {
          "type": "array", "items": { "type": "number", "exclusiveMinimum": 0 },
          "minItems": 3, "maxItems": 3,
          "description": "Voxel spacing (x, y, z) of the source volume."
        },
        "assumptions": {
          "type": "array", "items": { "type": "string" },
          "description": "Anything assumed rather than measured, e.g. 'z-spacing 2.5 mm from file description'."
        }
      }
    },
    "root": { "type": "string", "description": "Node id of the trachea." },
    "nodes": {
      "type": "array",
      "minItems": 1,
      "items": { "$ref": "#/$defs/node" }
    },
    "attribution": {
      "type": "array", "items": { "type": "string" },
      "description": "Credits for third-party source data, carried into anything published."
    }
  },
  "$defs": {
    "point": {
      "type": "array", "items": { "type": "number" }, "minItems": 3, "maxItems": 3
    },
    "node": {
      "type": "object",
      "description": "One branch: the airway segment from its parent bifurcation to its own end or bifurcation.",
      "required": ["id", "parent", "children", "generation", "centerline"],
      "additionalProperties": false,
      "properties": {
        "id": { "type": "string", "minLength": 1 },
        "parent": { "type": ["string", "null"] },
        "children": {
          "type": "array", "items": { "type": "string" }, "uniqueItems": true,
          "description": "Any number of children; trifurcations and accessory branches are allowed."
        },
        "generation": {
          "type": "integer", "minimum": 0,
          "description": "Trachea = 0, main bronchi = 1, lobar = 2, segmental = 3."
        },
        "centerline": {
          "type": "array", "items": { "$ref": "#/$defs/point" }, "minItems": 2,
          "description": "Points in patient mm (LPS), from the proximal end to the distal end."
        },
        "radius_mm": {
          "type": "array", "items": { "type": "number", "minimum": 0 },
          "description": "Lumen radius at each centerline point, if known."
        },
        "length_mm": { "type": "number", "minimum": 0 },
        "lobe": {
          "enum": ["RUL", "RML", "RLL", "LUL", "LLL", null],
          "description": "Lobe from lobe segmentation; null for trachea and main bronchi."
        },
        "confidence": {
          "type": "number", "minimum": 0, "maximum": 1,
          "description": "How far this branch can be trusted (Mapper)."
        },
        "label": { "$ref": "#/$defs/label" },
        "teaching_note": { "type": "string" }
      }
    },
    "label": {
      "type": "object",
      "required": ["name", "status"],
      "additionalProperties": false,
      "properties": {
        "name": {
          "type": "string", "minLength": 1,
          "description": "Full anatomical name, e.g. 'Left upper lobe bronchus, anterior segment'."
        },
        "segment": {
          "type": ["string", "null"],
          "description": "Optional code for cross-reference and scoring, e.g. 'LB3'."
        },
        "status": { "enum": ["verified", "suggested"] },
        "variant": {
          "type": ["string", "null"],
          "description": "Free-text variant note, e.g. 'tracheal bronchus', 'RB7 absent'."
        }
      }
    }
  }
}
`,d=`"""Airway tree pipeline for BronchoTrainer and BronchMap."""

__version__ = "0.0.1"
`,f=`"""The recording -> planner case chain as one object, for running inside a web page (Pyodide) with no server.

The page decodes the video and runs the airway model on the graphics card; everything else here is the same code as
the offline stages (frames, volume, tree, label, export). Nothing in this module reads or writes outside \`work\`.

Order of calls for a recording or a set of pictures: detect -> begin -> add (every frame) -> choose -> put_slice (each
chosen frame) -> positions -> make_volume. For DICOM: ct_begin -> ct_put (each slice) -> ct_done. Then for all:
model_input -> set_mask -> tree -> finish.
"""

from __future__ import annotations

import datetime
import gzip
import json
import shutil
from pathlib import Path

import cv2
import nibabel as nib
import numpy as np
from scipy import ndimage as ndi

from bronchmap import __version__
from bronchmap.export import web
from bronchmap.stages import _ocr, frames, volume
from bronchmap.stages.label import label_tree
from bronchmap.stages.tree import build_tree

MAX_SLICE_PX = 640  # larger panels are reduced to this: a CT slice has 512 pixels to start with
MODEL_SPACING = (1.0, 0.703125, 0.703125)  # z, y, x mm: the airway model's training grid
MODEL_PATCH = (96, 160, 160)
MODEL_CLIP, MODEL_MEAN, MODEL_STD = (-1024.0, 499.0), -302.0950927734375, 412.8112487792969
JUMP_FACTOR = 2.2  # a step this much bigger than its neighbours suggests slices were skipped
MIN_SLICES = 40
MANY_SLICES = 700
REVISIT_WINDOW = 25  # how far (slices) from the last position a repeat is looked for


def drop_revisits(small: list[np.ndarray], mask: np.ndarray, thr: float) -> tuple[list[int], int]:
    """Order of slices once scrolling back and forth is undone: (indices into \`small\`, how many were repeats).

    Walks the pictures with a pointer into the list so far. A picture close to one already in the list is a repeat;
    beyond either end it extends the list; between two entries further apart than usual it fills the gap."""
    diff = lambda a, b: frames.masked_diff(small[a], small[b], mask)  # noqa: E731
    typical = float(np.median([diff(i, i - 1) for i in range(1, len(small))])) if len(small) > 1 else 0.0
    same = max(thr, 0.5 * typical)
    order = [0]
    at, repeats = 0, 0
    for i in range(1, len(small)):
        near = range(max(0, at - REVISIT_WINDOW), min(len(order), at + REVISIT_WINDOW + 1))
        d = {k: diff(i, order[k]) for k in near}
        k = min(d, key=d.get)
        # further from the slice next to the end than the end itself is = beyond the end
        last, first = len(order) - 1, 0
        if len(order) == 1:
            side = 1
        elif k == last and d[k] >= same and d.get(k - 1, 1e9) > diff(order[k], order[k - 1]):
            side = 1
        elif k == first and d[k] >= same and d.get(k + 1, 1e9) > diff(order[k], order[k + 1]):
            side = -1
        else:
            side = 0
        if side:
            if side > 0:
                order.append(i)
                at = len(order) - 1
            else:
                order.insert(0, i)
                at = 0
            continue
        at = k
        gaps = [(a, a + 1) for a in (k - 1, k) if a >= 0 and a + 1 < len(order)]
        lo, hi = min(gaps, key=lambda g: d.get(g[0], 1e9) + d.get(g[1], 1e9))
        if d[k] >= same and diff(order[lo], order[hi]) > 1.4 * typical and max(d.get(lo, 1e9), d.get(hi, 1e9)) < diff(order[lo], order[hi]):
            order.insert(hi, i)
            at = hi
        else:
            repeats += 1
    return order, repeats


def moving_box(sample: np.ndarray, min_share: float = 0.05) -> list[int] | None:
    """[x, y, w, h] of the largest area that changes while scrolling: the axial picture, without menus, side bars or
    other views. None when it is less than \`min_share\` of the frame."""
    n, h, w = sample.shape
    moved = (sample[:: max(1, n // 20)].astype(np.float32).std(axis=0) > 10).astype(np.uint8)
    k = max(3, min(h, w) // 100)  # drops moving text, joins the picture up
    moved = cv2.morphologyEx(moved, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))
    moved = cv2.morphologyEx(moved, cv2.MORPH_CLOSE, np.ones((k, k), np.uint8))
    c, _, stats, _ = cv2.connectedComponentsWithStats(moved, connectivity=8)
    if c < 2:
        return None
    x, y, bw, bh, _ = (int(v) for v in stats[1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))])
    if bw * bh < min_share * w * h:
        return None
    pad = int(0.02 * max(bw, bh))
    x0, y0 = max(0, x - pad), max(0, y - pad)
    return [x0, y0, min(w, x + bw + pad) - x0, min(h, y + bh + pad) - y0]


def lung_box(vol: np.ndarray, spacing: np.ndarray, margin_mm: float = 8.0) -> list[list[int]]:
    """[start, stop) per axis around the lungs of a RAS-like [x, y, z] HU volume: air that does not reach the picture's
    sides. Kept to the top of the scan (trachea). The whole volume when no lungs are found."""
    f = (4, 4, max(1, int(round(2.0 / spacing[2]))))
    air = ndi.binary_opening(vol[:: f[0], :: f[1], :: f[2]] < -500)
    lab, _ = ndi.label(air)
    sizes = np.bincount(lab.ravel()).astype(float)
    side = np.unique(np.concatenate([lab[0].ravel(), lab[-1].ravel(), lab[:, 0].ravel(), lab[:, -1].ravel()]))
    sizes[side] = 0
    sizes[0] = 0
    whole = [[0, int(n)] for n in vol.shape]
    ml = sizes * f[0] * f[1] * f[2] * float(np.prod(spacing)) / 1000
    if ml.max() < 500:
        return whole
    keep = np.isin(lab, np.flatnonzero(ml > 0.2 * ml.max()))
    box = []
    for ax, s in enumerate(ndi.find_objects(keep.astype(np.uint8))[0]):
        m = margin_mm / spacing[ax]
        box.append([int(max(0, s.start * f[ax] - m)), int(min(vol.shape[ax], s.stop * f[ax] + m))])
    box[2][1] = int(vol.shape[2])
    return box


def _resize_z(vol: np.ndarray, n: int) -> np.ndarray:
    """Linear resampling of axis 0 to n planes (pixel centres aligned as in image resizing)."""
    pos = np.clip((np.arange(n) + 0.5) * vol.shape[0] / n - 0.5, 0, vol.shape[0] - 1)
    lo = np.floor(pos).astype(int)
    hi = np.minimum(lo + 1, vol.shape[0] - 1)
    out = np.empty((n, *vol.shape[1:]), np.float32)
    for k in range(n):
        w = np.float32(pos[k] - lo[k])
        out[k] = vol[lo[k]] * (1 - w) + vol[hi[k]] * w
    return out


class Session:
    def __init__(self, work: str):
        self.work = Path(work)
        self.slices = self.work / "read"  # as recorded; make_volume can be called again with other answers
        self.slices.mkdir(parents=True, exist_ok=True)
        self.warnings: list[str] = []
        self.source = "recording"
        self.raws: list[np.ndarray] = []
        self.smalls: list[np.ndarray] = []
        self.sharp: list[float] = []

    # ---- recording -> slices

    def detect(self, sample: np.ndarray) -> dict:
        """CT picture's rectangle and scale bar (full-frame pixels) in sampled grey frames [n, h, w]."""
        panel = frames.detect_panel(sample)
        x, y, w, h = panel["rect"]
        crops = sample[:, y : y + h, x : x + w]
        _, rects, _ = frames.detect_overlay(crops)
        bar = frames.detect_scale_bar(crops, rects)
        moving = moving_box(sample)
        out: dict = {"rect": moving or [x, y, w, h], "found": moving is not None, "bar": None}
        if bar:
            out["bar"] = {"x0": x + bar["x0"], "x1": x + bar["x1"] + 1, "y": y + (bar["y0"] + bar["y1"]) / 2, "mm": self._bar_mm(crops, bar)}
        return out

    @staticmethod
    def _bar_mm(crops: np.ndarray, bar: dict) -> float | None:
        med = np.median(crops, axis=0).astype(np.uint8)
        lab = med[max(0, bar["y0"] - 18) : bar["y1"] + 22, bar["x1"] + 3 : bar["x1"] + 163]
        try:
            return _ocr.read_number_mm(lab, _ocr.fit_reader([lab])[0])
        except (ValueError, IndexError):
            return None

    def begin(self, sample: np.ndarray) -> None:
        """Start reading: \`sample\` is a set of grey frames already cropped to the CT picture."""
        rects, _, self.content = frames.find_regions(sample, self.warnings)
        self.overlay = max(rects, key=lambda r: r[2] * r[3]) if rects else None
        self.h, self.w = sample.shape[1:]
        self.size = frames.small_size(self.w, self.h)
        self.mask_small = cv2.resize(self.content.astype(np.uint8), self.size, interpolation=cv2.INTER_NEAREST).astype(bool)

    def add(self, g: np.ndarray) -> None:
        small, blurred, s = frames.measure_frame(g, self.size, self.content)
        self.raws.append(small)
        self.smalls.append(blurred)
        self.sharp.append(s)

    def choose(self, is_stack: bool = False) -> dict:
        """Frame numbers of the slices, in scrolling order, with what was dropped. \`is_stack\`: one picture per slice, in
        order, so nothing is taken for a repeat."""
        if len(self.smalls) < MIN_SLICES:
            raise ValueError(f"only {len(self.smalls)} pictures; at least {MIN_SLICES} are needed")
        self.source = "slice pictures" if is_stack else "recording"
        p = frames.choose_slices(self.raws, self.smalls, self.sharp, self.mask_small, is_stack=is_stack)
        picked = [p["rep"][g] for g in p["kept"]]
        order, repeats = (list(range(len(picked))), 0) if is_stack else drop_revisits([self.smalls[i] for i in picked], self.mask_small, p["threshold"])
        chosen = [int(picked[i]) for i in order]
        step = np.array([frames.masked_diff(self.smalls[a], self.smalls[b], self.mask_small) for a, b in zip(chosen, chosen[1:])])
        jumps = []
        for i in range(len(step)):
            nb = np.concatenate([step[max(0, i - 5) : i], step[i + 1 : i + 6]])
            if len(nb) and step[i] > JUMP_FACTOR * np.median(nb):
                jumps.append(i)
        previews = np.stack([self.raws[i] for i in chosen]) if chosen else np.zeros((0, 1, 1), np.uint8)
        self.report = {"frames": len(self.smalls), "slices": len(chosen), "repeats": repeats, "jumps": jumps,
                       "blurred": len(p["blur_flagged"]), "blended": len(p["blend_dropped"])}
        self.raws, self.smalls = [], []
        self.previews = previews
        return {"frames": chosen, "report": self.report, "preview_size": [int(previews.shape[2]), int(previews.shape[1])]}

    def put_slice(self, j: int, g: np.ndarray) -> None:
        d = self.slices
        if self.overlay:
            x, y, w, h = self.overlay
            cv2.imwrite(str(d / f"overlay_{j:04d}.png"), g[y : y + h, x : x + w])
        k = min(1.0, MAX_SLICE_PX / max(g.shape))
        self.scale = k
        if k < 1:
            g = cv2.resize(g, (int(round(self.w * k)), int(round(self.h * k))), interpolation=cv2.INTER_AREA)
        cv2.imwrite(str(d / f"slice_{j:04d}.png"), g)

    def positions(self) -> dict | None:
        """Slice spacing read from the text on the pictures, when it can be read on nearly all of them."""
        n = self.report["slices"]
        if not self.overlay:
            return None
        try:
            ovs = [cv2.imread(str(self.slices / f"overlay_{i:04d}.png"), cv2.IMREAD_GRAYSCALE) for i in range(n)]
            reader, _ = _ocr.fit_reader([ovs[i] for i in np.linspace(0, n - 1, 10).astype(int)])
            locs = [_ocr.parse_overlay(_ocr.read_lines(o, reader))["loc_mm"] for o in ovs]
            if sum(v is not None for v in locs) < 0.95 * n:
                return None
            pos = volume.resolve_positions(locs)
        except ValueError:
            return None
        # a number that is not the slice position (time, zoom) does not step evenly
        if len(pos["repaired"]) + len(pos["doubled"]) > 0.05 * n or not 0.3 <= abs(pos["dz"]) <= 10:
            return None
        return {"spacing_mm": round(abs(pos["dz"]), 3), "head_first": pos["dz"] < 0, "missing": int(sum(k for _, k in pos["gaps"]))}

    # ---- slices -> CT volume

    def make_volume(self, mm_per_px: float, spacing_mm: float | None, feet_first: bool = False, mirrored: bool = False,
                    window: tuple[float, float] | None = None) -> dict:
        """\`mm_per_px\` is for the full-size picture. \`spacing_mm\` None = use the positions read from the pictures."""
        d = self.work / "frames"
        shutil.rmtree(d, ignore_errors=True)
        d.mkdir()
        files = sorted(self.slices.glob("slice_*.png"))
        for i, f in enumerate(files[::-1] if feet_first else files):
            to = d / f"slice_{i:04d}.png"
            if mirrored:
                cv2.imwrite(str(to), cv2.imread(str(f), cv2.IMREAD_GRAYSCALE)[:, ::-1])
            else:
                shutil.copyfile(f, to)
            overlay = f.with_name(f.name.replace("slice", "overlay"))
            if overlay.exists():
                shutil.copyfile(overlay, d / f"overlay_{i:04d}.png")
        rep = {"video": str(self.work / "recording"), "slices": [], "scale_bar": None,
               "overlay_rect_xywh": self.overlay if spacing_mm is None else None}
        (self.work / "frames_report.json").write_text(json.dumps(rep), encoding="utf-8")
        width = cv2.imread(str(files[0]), cv2.IMREAD_GRAYSCALE).shape[1]
        fov = mm_per_px * self.w
        r = volume.run_volume("", z_spacing=spacing_mm, fov_mm=fov, window=window, work=self.work, out_name="ct.nii")
        shutil.rmtree(d)
        self.volume_report = r
        tr = r["inplane"]["trachea_check"]
        return {"shape": r["shape"], "spacing_mm": r["spacing_mm"], "width_px": width, "trachea_mm": tr.get("diameter_mm"), "warnings": r["warnings"]}

    # ---- DICOM slices -> CT volume

    def ct_begin(self, rows: int, cols: int, positions, orientation, pixel_mm) -> None:
        """Slices sorted along the scan. \`positions\`: DICOM ImagePositionPatient of each; \`orientation\`: the 6 direction
        numbers; \`pixel_mm\`: distance between rows, between columns."""
        self.source = "DICOM files"
        self.ipp = np.array(positions, float).reshape(-1, 3)
        o = np.array(orientation, float)
        self.dirs = np.stack([o[:3], o[3:], np.cross(o[:3], o[3:])])  # along a row, down a column, slice to slice
        self.pixel = (float(pixel_mm[1]), float(pixel_mm[0]))
        self.vol = np.empty((len(self.ipp), rows, cols), np.int16)

    def ct_put(self, k: int, hu) -> None:
        hu = hu.to_bytes() if hasattr(hu, "to_bytes") else hu
        self.vol[k] = np.frombuffer(hu, np.int16).reshape(self.vol.shape[1:])

    def ct_done(self) -> dict:
        vol, (sx, sy), warnings = self.vol, self.pixel, []
        self.vol = None
        rel = (self.ipp - self.ipp[0]) @ self.dirs.T  # mm along row, column, slices
        # tilted scanner (or a moved table): bring every slice to the same corner
        shift = rel[:, :2] / (sx, sy)
        if np.abs(shift).max() > 0.3:
            for k, (dx, dy) in enumerate(shift):
                vol[k] = cv2.warpAffine(vol[k], np.array([[1, 0, dx], [0, 1, dy]]), vol.shape[:0:-1], borderValue=-1024)
        z = rel[:, 2]
        if len(z) > MANY_SLICES and np.median(np.diff(z)) < 0.65:  # the model works at 1 mm: average pairs to save memory
            m = len(z) // 2
            for k in range(m):
                vol[k] = (vol[2 * k].astype(np.int32) + vol[2 * k + 1]) // 2
            vol, z = vol[:m], (z[: 2 * m : 2] + z[1 : 2 * m : 2]) / 2
        steps = np.diff(z)
        dz = float(np.median(steps))
        gaps = steps[steps > 1.5 * dz]
        if len(gaps):
            warnings.append(f"slices are missing in {len(gaps)} place(s), the largest gap {gaps.max():.1f} mm; filled in by blending")
        if np.abs(z - z[0] - dz * np.arange(len(z))).max() > 0.1 * dz:  # uneven: put on an even grid
            n = int(round((z[-1] - z[0]) / dz)) + 1
            dz = float((z[-1] - z[0]) / (n - 1))
            at = np.interp(z[0] + dz * np.arange(n), z, np.arange(len(z)))
            lo = np.minimum(at.astype(int), len(z) - 2)
            even = np.empty((n, *vol.shape[1:]), np.int16)
            for k in range(n):
                even[k] = cv2.addWeighted(vol[lo[k]], 1 - (at[k] - lo[k]), vol[lo[k] + 1], at[k] - lo[k], 0)
            vol = even
        if dz > 2:
            warnings.append(f"slices {dz:.1f} mm apart are thick for small airways; expect missing branches in the periphery")
        aff = np.eye(4)
        aff[:3, :3] = (self.dirs * np.array([[sx], [sy], [dz]])).T
        aff[:3, 3] = self.ipp[0] + z[0] * self.dirs[2]
        aff[:2] *= -1  # LPS -> RAS
        nib.save(nib.Nifti1Image(vol.transpose(2, 1, 0), aff), str(self.work / "ct.nii"))
        n = int(vol.shape[0])
        self.report = {"slices": len(self.ipp)}
        self.volume_report = {"shape": [int(v) for v in vol.shape[::-1]], "spacing_mm": [sx, sy, round(dz, 4)], "z": {"method": "dicom"},
                              "inplane": {"method": "dicom"}, "assumptions": [], "warnings": warnings}
        return {"slices": n, "spacing_mm": round(dz, 3), "warnings": warnings}

    def model_input(self) -> dict:
        """Lungs on the airway model's grid: {"shape": [z, y, x], "data": float16 bytes}."""
        img = nib.as_closest_canonical(nib.load(str(self.work / "ct.nii")))
        sp = np.array(img.header.get_zooms()[:3], float)
        vol = np.asanyarray(img.dataobj)
        self.box = lung_box(vol, sp)
        crop = np.asarray(vol[tuple(slice(*b) for b in self.box)], np.float32).transpose(2, 1, 0)
        crop = (np.clip(crop, *MODEL_CLIP) - MODEL_MEAN) / MODEL_STD
        n = [max(p, int(round(crop.shape[i] * sp[2 - i] / MODEL_SPACING[i]))) for i, p in enumerate(MODEL_PATCH)]
        flat = np.stack([cv2.resize(np.ascontiguousarray(s), (n[2], n[1]), interpolation=cv2.INTER_LINEAR) for s in crop])
        grid = _resize_z(flat, n[0]).astype(np.float16)
        self.grid, self.affine = n, img.affine
        return {"shape": n, "data": grid.tobytes()}

    def set_mask(self, data) -> int:
        """Airway mask from the model (uint8, z-y-x on the grid of model_input)."""
        data = data.to_bytes() if hasattr(data, "to_bytes") else data  # a JavaScript array when called from the page
        m = np.frombuffer(data, np.uint8).reshape(self.grid).transpose(2, 1, 0)
        full = np.array([b - a for a, b in self.box], float)
        scale = full / np.array(self.grid[::-1])
        to_ct = np.eye(4)
        to_ct[:3, :3] = np.diag(scale)
        to_ct[:3, 3] = np.array([a for a, _ in self.box]) + (scale - 1) / 2
        nib.save(nib.Nifti1Image(m, self.affine @ to_ct), str(self.work / "airways.nii"))
        return int(m.sum())

    # ---- airway mask -> planner case

    def tree(self, case_id: str) -> dict:
        self.tree_json, rep = build_tree(self.work / "airways.nii", case_id)
        lab = label_tree(self.tree_json)
        t = rep["tree"]
        return {"branches": t["branches_out"], "max_generation": t["max_generation"], "named_segments": lab["checklist"]["segmental_present"],
                "segments": lab["checklist"]["segmental_total"], "missing": lab["checklist"]["missing"]}

    def finish(self, case_id: str, title: str) -> dict[str, bytes]:
        """The case's files, in the same format as the published ones (docs/assets.md)."""
        warnings: list[str] = []
        mesh, _ = web.build_mesh(self.work / "airways.nii", warnings, web.tree_bounds_lps(self.tree_json))
        # keep the whole of the lungs, not just the airways: the lesion is marked on this CT
        img = nib.as_closest_canonical(nib.load(str(self.work / "ct.nii")))
        c = np.array([[b[i] - 0.5 for b in self.box] for i in (0, 1)])
        lps = (c @ img.affine[:3, :3].T + img.affine[:3, 3]) * web.RAS_TO_LPS
        box = (np.minimum(lps.min(axis=0), mesh.bounds[0]), np.maximum(lps.max(axis=0), mesh.bounds[1]))
        u8, meta = web.build_ct(self.work / "ct.nii", 1.0, box, margin=2.0)
        case = {
            "case_id": case_id, "title": title, "attribution": [f"Your own CT ({self.source}), processed and stored on this computer only."],
            "files": {"tree": "tree.json", "mesh": "airways.glb", "ct": "ct.json"},
            "bounds_lps": {"min": np.round(mesh.bounds[0], 3).tolist(), "max": np.round(mesh.bounds[1], 3).tolist()},
            "generated": datetime.date.today().isoformat(), "bronchmap_version": __version__,
        }
        report = {"reading": self.report, "volume": {k: self.volume_report[k] for k in ("shape", "spacing_mm", "z", "inplane", "assumptions", "warnings")},
                  "warnings": self.warnings + warnings}
        js = lambda o: json.dumps(o).encode("utf-8")  # noqa: E731
        return {"case.json": js(case), "tree.json": js(self.tree_json), "airways.glb": mesh.export(file_type="glb"), "ct.json": js(meta),
                "ct.u8.gz": gzip.compress(np.ascontiguousarray(u8.transpose(2, 1, 0)).tobytes(), 6), "report.json": js(report)}

    def preview_bytes(self) -> bytes:
        return self.previews.tobytes()
`,p=`"""Web assets for the viewers: tree.json, airways.glb mesh, web-friendly CT slices."""
`,m=`"""export stage: case work folder -> web assets (tree.json, airways.glb, ct.u8.gz + ct.json, case.json,
optional lesions.json + lesion-N.glb).

All geometry is written in LPS millimetres (the frame of tree.json). NIfTI world space is RAS+, so x and y are
negated after applying the affine. Layout of the outputs is documented in docs/assets.md.
"""

from __future__ import annotations

import datetime
import gzip
import json
import shutil
import time
from pathlib import Path

import nibabel as nib
import numpy as np
import trimesh
from scipy import ndimage as ndi
from skimage import measure

from bronchmap import __version__, paths

RAS_TO_LPS = np.array([-1.0, -1.0, 1.0])
CT_WINDOW_HU = (-1350, 150)
MAX_TRIANGLES = 300_000
DECIMATE_TARGET = 220_000  # GLB stays around 5 MB
SMOOTH_SIGMA_VOX = 1.0
# Gaussian smoothing shrinks thin tubes at the 0.5 iso-level; 0.4 compensates (with Taubin) to within a few % of the mask volume
ISO_LEVEL = 0.4
TAUBIN_ITERATIONS = 8
# Taubin moves a surface vertex by well under a voxel (99.9th percentile ~0.7 mm on AeroPath and LIDC cases), but at a
# few odd joins it throws vertices 30-200 mm, into the lumen (a blade across the trachea) or out into the lung.
TAUBIN_MAX_MOVE_MM = 1.5
CT_CROP_MARGIN_MM = 15.0
MESH_CLIP_MARGIN_MM = 10.0  # airway mask kept within the tree bounds + this; drops leaks that stretch the 3D view
SPIKE_MARGIN_MM = 5.0  # mesh vertices further than this outside the mask bounds are decimation spikes
MAX_EDGE_WARN_MM = 15.0  # a decimated airway mesh edge longer than this is a sliver artefact
SPIKE_SURFACE_MM = 3.0  # ...as are vertices further than this outside the airway mask, or this deep in its lumen
# Scan noise dominates the gzip size: a light blur and 32 grey levels take lidc-0297 at 1 mm from 17 MB to ~5 MB.
CT_SMOOTH_SIGMA_VOX = 0.6
CT_QUANT_STEP = 8


def default_out_dir(case_id: str) -> Path:
    return paths.REPO_ROOT / "web" / "apps" / "trainer" / "public" / "cases" / case_id


def _load3d(path: Path):
    img = nib.load(str(path))
    data = np.asanyarray(img.dataobj)
    if data.ndim == 4 and data.shape[3] == 1:
        data = data[..., 0]
    if data.ndim != 3:
        raise ValueError(f"{path.name} must be 3D, got shape {data.shape}")
    return data, np.asarray(img.affine, dtype=float)


# ---------------------------------------------------------------- mesh


def tree_bounds_lps(tree: dict) -> tuple[np.ndarray, np.ndarray]:
    """LPS mm bounding box of all centerline points of a tree."""
    pts = np.concatenate([np.asarray(n["centerline"], dtype=float) for n in tree["nodes"]])
    return pts.min(axis=0), pts.max(axis=0)


def clip_mask_to_box(mask: np.ndarray, aff: np.ndarray, box: tuple[np.ndarray, np.ndarray],
                     margin: float = MESH_CLIP_MARGIN_MM) -> int:
    """Clear mask voxels whose centre lies outside \`box\` (LPS mm) grown by \`margin\`; returns how many were cleared.

    Segmentation leaks (thin threads running far below the lungs) are not part of the tree, but would stretch the
    mesh bounds the 3D view is framed on."""
    idx = np.argwhere(mask)
    lps = (idx @ aff[:3, :3].T + aff[:3, 3]) * RAS_TO_LPS
    out = np.any((lps < box[0] - margin) | (lps > box[1] + margin), axis=1)
    if out.any():
        mask[tuple(idx[out].T)] = False
    return int(out.sum())


def fix_spike_vertices(verts: np.ndarray, faces: np.ndarray, box: tuple[np.ndarray, np.ndarray],
                       max_passes: int = 10, also_bad: np.ndarray | None = None) -> int:
    """Move vertices lying outside \`box\` (LPS mm) to the mean of their in-box neighbours, in place; returns the count.

    Quadric decimation occasionally throws a few vertices far off the surface (a long thin spike that also stretches
    the mesh bounds the 3D view is framed on). Topology is kept, so the mesh stays watertight."""
    outside = np.any((verts < box[0]) | (verts > box[1]), axis=1)
    if also_bad is not None:
        outside |= also_bad
    start_bad = outside.copy()
    n = int(outside.sum())
    if not n:
        return 0
    edges = np.concatenate([faces[:, [0, 1]], faces[:, [1, 2]], faces[:, [2, 0]]])
    edges = np.concatenate([edges, edges[:, ::-1]])
    for _ in range(max_passes):
        bad = np.flatnonzero(outside)
        if not len(bad):
            break
        e = edges[np.isin(edges[:, 0], bad) & ~outside[edges[:, 1]]]
        if not len(e):
            break
        sums = np.zeros_like(verts)
        counts = np.zeros(len(verts))
        np.add.at(sums, e[:, 0], verts[e[:, 1]])
        np.add.at(counts, e[:, 0], 1)
        fixed = counts > 0
        verts[fixed] = sums[fixed] / counts[fixed, None]
        outside[fixed] = False
    # Neighbouring spike vertices can land on the same point (degenerate faces, then holes once those are
    # removed): a few Laplacian passes over just the moved vertices, using all their neighbours, spread them out.
    moved = np.flatnonzero(start_bad)
    e = edges[np.isin(edges[:, 0], moved)]
    for _ in range(5):
        sums = np.zeros_like(verts)
        counts = np.zeros(len(verts))
        np.add.at(sums, e[:, 0], verts[e[:, 1]])
        np.add.at(counts, e[:, 0], 1)
        verts[moved] = sums[moved] / counts[moved, None]
    return n


def vertices_far_from_mask(verts_lps: np.ndarray, mask: np.ndarray, aff: np.ndarray, max_mm: float) -> np.ndarray:
    """True for mesh vertices more than \`max_mm\` from every airway-mask voxel: decimation spikes that stay
    inside the mask's bounding box (a long sliver through the lung). Distance from the mask's distance map."""
    spacing = np.linalg.norm(aff[:3, :3], axis=0)
    dist = ndi.distance_transform_edt(~mask, sampling=spacing)
    ijk = np.linalg.solve(aff[:3, :3], (verts_lps * RAS_TO_LPS - aff[:3, 3]).T)
    d = ndi.map_coordinates(dist, ijk, order=1, mode="nearest")
    return d > max_mm


def vertices_deep_in_mask(verts_lps: np.ndarray, mask: np.ndarray, aff: np.ndarray, max_mm: float) -> np.ndarray:
    """True for mesh vertices more than \`max_mm\` inside the airway mask: decimation spikes that cross the lumen
    (a blade across the trachea in the scope view). A true surface vertex sits within about a voxel of the mask
    boundary, so it is never this deep. Depth from the mask's own distance map (distance to the nearest
    non-airway voxel)."""
    spacing = np.linalg.norm(aff[:3, :3], axis=0)
    depth = ndi.distance_transform_edt(np.pad(mask, 1), sampling=spacing)[1:-1, 1:-1, 1:-1]
    ijk = np.linalg.solve(aff[:3, :3], (verts_lps * RAS_TO_LPS - aff[:3, 3]).T)
    d = ndi.map_coordinates(depth, ijk, order=1, mode="nearest")
    return d > max_mm


def revert_large_moves(before: np.ndarray, mesh: trimesh.Trimesh, max_mm: float) -> int:
    """Put back, in place, the mesh vertices that moved more than \`max_mm\` from \`before\`; returns the count."""
    after = np.asarray(mesh.vertices, dtype=np.float64).copy()
    big = np.linalg.norm(after - before, axis=1) > max_mm
    if big.any():
        after[big] = before[big]
        mesh.vertices = after
    return int(big.sum())


def vertices_off_surface(verts_lps: np.ndarray, mask: np.ndarray, aff: np.ndarray, max_mm: float) -> np.ndarray:
    """True for vertices more than \`max_mm\` outside the airway mask or more than \`max_mm\` inside it."""
    return vertices_far_from_mask(verts_lps, mask, aff, max_mm) | vertices_deep_in_mask(verts_lps, mask, aff, max_mm)


def build_mesh(mask_path: Path, warnings: list[str],
               keep_box: tuple[np.ndarray, np.ndarray] | None = None) -> tuple[trimesh.Trimesh, dict]:
    """Surface of the airway mask in LPS mm: smoothed marching cubes, largest component, outward winding.

    \`keep_box\` (LPS mm, usually the tree's bounds) clips away mask voxels beyond it plus MESH_CLIP_MARGIN_MM."""
    data, aff = _load3d(mask_path)
    mask = data > 0
    if not mask.any():
        raise ValueError("mask is empty")
    clipped = 0
    if keep_box is not None:
        clipped = clip_mask_to_box(mask, aff, keep_box)
        if clipped:
            warnings.append(f"cleared {clipped} airway-mask voxels beyond the tree bounds + {MESH_CLIP_MARGIN_MM:g} mm")
        if not mask.any():
            raise ValueError("mask is empty after clipping to the tree bounds")
    sl = tuple(slice(max(s.start - 3, 0), s.stop + 3) for s in ndi.find_objects(mask.astype(np.uint8))[0])
    crop_offset = np.array([s.start for s in sl], dtype=float)
    vol = ndi.gaussian_filter(np.pad(mask[sl].astype(np.float32), 1), SMOOTH_SIGMA_VOX)
    crop_offset -= 1  # the 1-voxel pad
    idx = np.argwhere(mask)
    mask_lps = (idx @ aff[:3, :3].T + aff[:3, 3]) * RAS_TO_LPS
    mask_box = (mask_lps.min(axis=0) - SPIKE_MARGIN_MM, mask_lps.max(axis=0) + SPIKE_MARGIN_MM)

    lin = aff[:3, :3]
    # voxel-index space (spacing 1); the affine below applies the true, possibly oblique, spacing.
    # Full resolution (step 1): the smoothed surface is then decimated, which keeps far more detail
    # than a coarse marching-cubes grid (step 2 leaves visible voxel terracing).
    verts, faces, _, _ = measure.marching_cubes(vol, level=ISO_LEVEL, step_size=1)

    ras = (verts + crop_offset) @ lin.T + aff[:3, 3]
    mesh = trimesh.Trimesh(vertices=ras * RAS_TO_LPS, faces=faces, process=False)
    parts = mesh.split(only_watertight=False)
    n_parts = len(parts)
    if n_parts > 1:
        mesh = max(parts, key=lambda m: len(m.faces))
        warnings.append(f"mesh had {n_parts} components; kept the largest ({len(mesh.faces)} triangles)")
    mesh.merge_vertices()
    n_dense = len(mesh.faces)
    # Taubin smoothing removes the remaining terracing without the shrinkage of plain Laplacian smoothing.
    before = np.asarray(mesh.vertices, dtype=np.float64).copy()
    trimesh.smoothing.filter_taubin(mesh, lamb=0.5, nu=-0.53, iterations=TAUBIN_ITERATIONS)
    n_reverted = revert_large_moves(before, mesh, TAUBIN_MAX_MOVE_MM)
    if n_reverted:
        warnings.append(f"put back {n_reverted} vertices that smoothing threw > {TAUBIN_MAX_MOVE_MM:g} mm")
    verts, faces = np.asarray(mesh.vertices, dtype=np.float64), np.asarray(mesh.faces)
    if len(faces) > DECIMATE_TARGET:
        import fast_simplification

        v32, faces = fast_simplification.simplify(
            verts.astype(np.float32), faces.astype(np.uint32), target_count=DECIMATE_TARGET, agg=5)
        verts, faces = v32.astype(np.float64), faces.astype(np.int64)
    far = vertices_off_surface(verts, mask, aff, SPIKE_SURFACE_MM)
    n_spikes = fix_spike_vertices(verts, faces, mask_box, also_bad=far)
    if n_spikes:
        warnings.append(f"moved {n_spikes} stray vertices (outside the mask bounds, or > {SPIKE_SURFACE_MM:g} mm "
                        "outside or inside the airway wall) back onto the surface")
    # Rebuild from raw arrays: no stale cached normals or face normals from the steps above.
    mesh = trimesh.Trimesh(vertices=verts, faces=faces, process=False)
    mesh.update_faces(mesh.nondegenerate_faces())
    mesh.remove_unreferenced_vertices()
    # negating two axes keeps handedness, but a left-handed voxel affine would not: check by signed volume
    if mesh.is_watertight and mesh.volume < 0:
        mesh.invert()
    elif not mesh.is_watertight:
        warnings.append("mesh is not watertight")
        # signed volume via the divergence theorem still gives the dominant orientation
        v = mesh.vertices[mesh.faces]
        if np.einsum("ij,ij->i", v[:, 0], np.cross(v[:, 1], v[:, 2])).sum() < 0:
            mesh.invert()
    mesh.fix_normals()
    # Fresh, outward-pointing (agree with the winding) vertex normals; the GLB carries them as NORMAL.
    mesh = trimesh.Trimesh(vertices=mesh.vertices, faces=mesh.faces, process=False)
    _ = mesh.vertex_normals
    e = mesh.edges_unique
    lengths = np.linalg.norm(mesh.vertices[e[:, 0]] - mesh.vertices[e[:, 1]], axis=1) if len(e) else np.zeros(0)
    max_edge = float(lengths.max()) if len(lengths) else 0.0
    # a long edge lying on the airway surface is just a big flat triangle; one whose middle is off the airway
    # is a sliver that shows as a line through the lung in the 3D view
    longs = np.flatnonzero(lengths > MAX_EDGE_WARN_MM)
    n_slivers = 0
    if len(longs):
        mids = (mesh.vertices[e[longs, 0]] + mesh.vertices[e[longs, 1]]) / 2
        n_slivers = int(vertices_off_surface(mids, mask, aff, SPIKE_SURFACE_MM).sum())
        if n_slivers:
            warnings.append(f"mesh has {n_slivers} sliver edge(s) crossing off the airway (longest edge {max_edge:.0f} mm): "
                            "they show as lines in the 3D view")
    info = {
        "max_edge_mm": round(max_edge, 2),
        "sliver_edges": n_slivers,
        "stray_vertices_moved": int(n_spikes),
        "taubin_vertices_reverted": int(n_reverted),
        "triangles": int(len(mesh.faces)),
        "triangles_before_decimation": int(n_dense),
        "vertices": int(len(mesh.vertices)),
        "watertight": bool(mesh.is_watertight),
        "components_before": int(n_parts),
        "mask_voxels_clipped": clipped,
        "smooth_sigma_voxels": SMOOTH_SIGMA_VOX,
        "iso_level": ISO_LEVEL,
        "taubin_iterations": TAUBIN_ITERATIONS,
    }
    return mesh, info


# ---------------------------------------------------------------- CT


def nonzero_bounds_lps(path: Path) -> tuple[np.ndarray, np.ndarray]:
    """LPS mm bounding box (voxel-edge corners) of the non-zero voxels of a NIfTI mask."""
    data, aff = _load3d(path)
    idx = np.argwhere(data > 0)
    if len(idx) == 0:
        raise ValueError(f"{path.name} is empty")
    a, b = idx.min(axis=0) - 0.5, idx.max(axis=0) + 0.5
    corners = np.array([[i, j, k] for i in (a[0], b[0]) for j in (a[1], b[1]) for k in (a[2], b[2])])
    lps = (corners @ aff[:3, :3].T + aff[:3, 3]) * RAS_TO_LPS
    return lps.min(axis=0), lps.max(axis=0)


def build_ct(ct_path: Path, spacing: float, crop: tuple[np.ndarray, np.ndarray] | None = None,
             margin: float = CT_CROP_MARGIN_MM) -> tuple[np.ndarray, dict]:
    """Resample to an axis-aligned LPS grid at \`spacing\` mm isotropic; returns (uint8 [nx, ny, nz], ct.json dict).

    \`crop\` = (lo, hi) LPS mm box to keep (plus \`margin\`, clipped to the scan field); default is the whole scan."""
    data, aff = _load3d(ct_path)
    lin, t = aff[:3, :3], aff[:3, 3]
    corners = np.array([[i, j, k] for i in (-0.5, data.shape[0] - 0.5) for j in (-0.5, data.shape[1] - 0.5)
                        for k in (-0.5, data.shape[2] - 0.5)])
    lps_corners = (corners @ lin.T + t) * RAS_TO_LPS
    lo, hi = lps_corners.min(axis=0), lps_corners.max(axis=0)
    if crop is not None:
        lo, hi = np.maximum(lo, crop[0] - margin), np.minimum(hi, crop[1] + margin)
    shape = np.maximum(np.ceil((hi - lo) / spacing).astype(int), 1)
    origin = lo + spacing / 2  # voxel (0,0,0) centre

    # output voxel o -> LPS = origin + s*o -> RAS -> input voxel index
    inv = np.linalg.inv(aff)
    m = inv[:3, :3] @ np.diag(RAS_TO_LPS) * spacing
    off = inv[:3, :3] @ (RAS_TO_LPS * origin) + inv[:3, 3]
    hu = ndi.affine_transform(data.astype(np.float32), m, offset=off, output_shape=tuple(int(n) for n in shape),
                              order=1, mode="nearest")
    lo_hu, hi_hu = CT_WINDOW_HU
    u8f = np.clip((hu - lo_hu) / (hi_hu - lo_hu) * 255.0, 0, 255)
    if CT_SMOOTH_SIGMA_VOX > 0:
        u8f = ndi.gaussian_filter(u8f, CT_SMOOTH_SIGMA_VOX)
    u8 = np.clip(np.rint(u8f), 0, 255).astype(np.uint8)
    if CT_QUANT_STEP > 1:  # bin centres, so the mean grey level is preserved
        u8 = np.minimum((u8 // CT_QUANT_STEP) * CT_QUANT_STEP + CT_QUANT_STEP // 2, 255).astype(np.uint8)
    meta = {
        "format": "u8-raw-gzip",
        "data": "ct.u8.gz",
        "shape": [int(n) for n in shape],
        "spacing_mm": [float(spacing)] * 3,
        "origin_lps": [round(float(x), 4) for x in origin],
        "order": "x-fastest",
        "window_hu": list(CT_WINDOW_HU),
        "frame": "LPS",
    }
    return u8, meta


# ---------------------------------------------------------------- main entry


def run_export(case_id: str, out_dir: Path | None = None, ct_spacing: float = 1.0, work: Path | None = None) -> dict:
    """Write the web assets for a case; returns the export report."""
    t0 = time.perf_counter()
    work = Path(work) if work else paths.work_dir(case_id)
    out = Path(out_dir) if out_dir else default_out_dir(case_id)
    mask_path, tree_path, ct_path = work / "airways.nii.gz", work / "tree.json", work / "ct.nii.gz"
    for p in (mask_path, tree_path):
        if not p.exists():
            raise FileNotFoundError(f"missing input: {p}")
    out.mkdir(parents=True, exist_ok=True)
    warnings: list[str] = []
    timings: dict[str, float] = {}
    sizes: dict[str, int] = {}

    shutil.copyfile(tree_path, out / "tree.json")
    sizes["tree.json"] = (out / "tree.json").stat().st_size

    t = time.perf_counter()
    tree = json.loads(tree_path.read_text(encoding="utf-8"))
    mesh, mesh_info = build_mesh(mask_path, warnings, tree_bounds_lps(tree))
    mesh.export(str(out / "airways.glb"))
    sizes["airways.glb"] = (out / "airways.glb").stat().st_size
    timings["mesh"] = round(time.perf_counter() - t, 3)

    files = {"tree": "tree.json", "mesh": "airways.glb"}
    ct_info = None
    if ct_path.exists():
        t = time.perf_counter()
        box_lo, box_hi = np.array(mesh.bounds[0]), np.array(mesh.bounds[1])
        lobes_path = work / "lobes.nii.gz"
        if lobes_path.exists():
            lo2, hi2 = nonzero_bounds_lps(lobes_path)
            box_lo, box_hi = np.minimum(box_lo, lo2), np.maximum(box_hi, hi2)
        else:
            warnings.append("no lobes.nii.gz; CT cropped to the airway mesh bounds only")
        u8, meta = build_ct(ct_path, ct_spacing, (box_lo, box_hi))
        raw = np.ascontiguousarray(u8.transpose(2, 1, 0)).tobytes()  # z slowest, x fastest
        with gzip.GzipFile(out / "ct.u8.gz", "wb", compresslevel=9, mtime=0) as f:
            f.write(raw)
        (out / "ct.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
        sizes["ct.u8.gz"] = (out / "ct.u8.gz").stat().st_size
        sizes["ct.json"] = (out / "ct.json").stat().st_size
        sizes["ct.u8 (uncompressed)"] = len(raw)
        files["ct"] = "ct.json"
        ct_info = {"shape": meta["shape"], "spacing_mm": meta["spacing_mm"], "origin_lps": meta["origin_lps"]}
        timings["ct"] = round(time.perf_counter() - t, 3)
    else:
        warnings.append("no ct.nii.gz in the work folder; ct assets skipped")

    if (work / "lesions.json").exists():  # optional, from the lesions stage
        lesion_doc = json.loads((work / "lesions.json").read_text(encoding="utf-8"))
        shutil.copyfile(work / "lesions.json", out / "lesions.json")
        sizes["lesions.json"] = (out / "lesions.json").stat().st_size
        for les in lesion_doc["lesions"]:
            shutil.copyfile(work / les["mesh"], out / les["mesh"])
            sizes[les["mesh"]] = (out / les["mesh"]).stat().st_size
        files["lesions"] = "lesions.json"

    case = paths.load_cases().get(case_id, {})
    # Contract: a list of display strings (docs/assets.md).
    attribution = []
    if "author" in case or "licence" in case:
        attribution.append(" — ".join(case[k] for k in ("author", "licence") if k in case))
    attribution += [case[k] for k in ("citation", "source") if k in case]
    case_json = {
        "case_id": case_id,
        "title": case.get("title", case_id),
        "attribution": attribution,
        "files": files,
        "bounds_lps": {
            "min": [round(float(x), 3) for x in mesh.bounds[0]],
            "max": [round(float(x), 3) for x in mesh.bounds[1]],
        },
        "generated": datetime.date.today().isoformat(),
        "bronchmap_version": __version__,
    }
    (out / "case.json").write_text(json.dumps(case_json, indent=2), encoding="utf-8")
    if not attribution:
        warnings.append(f"case {case_id!r} not in cases.toml; attribution is empty")

    timings["total"] = round(time.perf_counter() - t0, 3)
    report = {
        "stage": "export",
        "case_id": case_id,
        "inputs": {"mask": str(mask_path), "tree": str(tree_path), "ct": str(ct_path) if ct_info else None},
        "output_dir": str(out),
        "sizes_bytes": sizes,
        "mesh": mesh_info,
        "ct": ct_info,
        "timings_s": timings,
        "warnings": warnings,
    }
    text = json.dumps(report, indent=2)
    (out / "export_report.json").write_text(text, encoding="utf-8")
    work.mkdir(parents=True, exist_ok=True)
    (work / "export_report.json").write_text(text, encoding="utf-8")
    return report
`,h=`"""Where things live: the repo, the external data folder, and the case registry."""

import os
import tomllib
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
SCHEMAS_DIR = REPO_ROOT / "schemas"
CASES_FILE = REPO_ROOT / "cases.toml"


def data_root() -> Path:
    """$BRONCHMAP_DATA, or a bronchmap-data folder next to the repo."""
    env = os.environ.get("BRONCHMAP_DATA")
    return Path(env) if env else REPO_ROOT.parent / "bronchmap-data"


def load_cases(path: Path = CASES_FILE) -> dict[str, dict]:
    with open(path, "rb") as f:
        return tomllib.load(f).get("cases", {})


def work_dir(case_id: str) -> Path:
    """Per-case folder for intermediate outputs."""
    return data_root() / "work" / case_id
`,g=`"""Validate tree.json files against schemas/tree.schema.json, plus checks JSON Schema can't express."""\r
\r
import json\r
from pathlib import Path\r
\r
from jsonschema import Draft202012Validator\r
\r
from bronchmap.paths import SCHEMAS_DIR\r
\r
\r
def load_tree_schema() -> dict:\r
    return json.loads((SCHEMAS_DIR / "tree.schema.json").read_text(encoding="utf-8"))\r
\r
\r
def validate_tree(tree: dict) -> list[str]:\r
    """Return a list of problems; empty means valid."""\r
    errors = [e.message for e in Draft202012Validator(load_tree_schema()).iter_errors(tree)]\r
    if errors:\r
        return errors\r
\r
    nodes = {n["id"]: n for n in tree["nodes"]}\r
    if len(nodes) != len(tree["nodes"]):\r
        errors.append("duplicate node ids")\r
    if tree["root"] not in nodes:\r
        return errors + [f"root {tree['root']!r} is not a node"]\r
    if nodes[tree["root"]]["parent"] is not None:\r
        errors.append("root must have parent null")\r
\r
    for n in nodes.values():\r
        for c in n["children"]:\r
            if c not in nodes:\r
                errors.append(f"{n['id']}: unknown child {c!r}")\r
            elif nodes[c]["parent"] != n["id"]:\r
                errors.append(f"{c}: parent does not match {n['id']}")\r
        if n["parent"] is not None and n["parent"] not in nodes:\r
            errors.append(f"{n['id']}: unknown parent {n['parent']!r}")\r
        if "radius_mm" in n and len(n["radius_mm"]) != len(n["centerline"]):\r
            errors.append(f"{n['id']}: radius_mm and centerline lengths differ")\r
\r
    # Every node reachable from the root, no cycles.\r
    seen, stack = set(), [tree["root"]]\r
    while stack:\r
        nid = stack.pop()\r
        if nid in seen:\r
            errors.append(f"cycle at {nid}")\r
            continue\r
        seen.add(nid)\r
        stack.extend(c for c in nodes[nid]["children"] if c in nodes)\r
    unreachable = set(nodes) - seen\r
    if unreachable:\r
        errors.append(f"unreachable nodes: {sorted(unreachable)}")\r
    return errors\r
\r
\r
#: A child counts as leaving its parent's end when its first centreline point is within this of it (mm).\r
JUNCTION_TOL_MM = 3.0\r
\r
\r
def junction_gaps(tree: dict, tol_mm: float = JUNCTION_TOL_MM) -> list[dict]:\r
    """Children whose centreline does not start at their parent's end. The viewers turn into a child only at\r
    the end of its parent (each division ends a branch), so such a child cannot be entered from the scope.\r
    Empty for a well-formed tree; a non-empty list is reported as a warning by the label stage."""\r
    nodes = {n["id"]: n for n in tree["nodes"]}\r
    out = []\r
    for n in tree["nodes"]:\r
        par = nodes.get(n["parent"]) if n["parent"] is not None else None\r
        if not par or not n["centerline"] or not par["centerline"]:\r
            continue\r
        a, b = n["centerline"][0], par["centerline"][-1]\r
        gap = sum((x - y) ** 2 for x, y in zip(a, b)) ** 0.5\r
        if gap > tol_mm:\r
            out.append({"node": n["id"], "parent": par["id"], "gap_mm": round(gap, 1)})\r
    return out\r
\r
\r
def validate_tree_file(path: Path) -> list[str]:\r
    return validate_tree(json.loads(Path(path).read_text(encoding="utf-8")))\r
`,_=`"""Pipeline stages, one module each, added session by session (see docs/plan.md).

Trainer: segment, tree, label, export.
Mapper:  frames, volume, evaluate, route, confidence.
"""
`,v=`"""Tiny template-matching text reader for viewer overlays (no Tesseract, no ML).\r
\r
The reader is fitted to the overlay: component heights give the glyph size, and glyph templates are rendered\r
with OpenCV's Hershey simplex font at the scale/thickness that matches best. Characters handled:\r
digits, '.', '-', ':', '/' and the letters of "Im Loc mm" (so labels do not get read as digits).\r
"""\r
\r
from __future__ import annotations\r
\r
import re\r
from dataclasses import dataclass, field\r
\r
import cv2\r
import numpy as np\r
\r
CHARS = "0123456789.-:/ImLocm"\r
\r
\r
@dataclass\r
class Glyph:\r
    x: int\r
    y: int\r
    w: int\r
    h: int\r
    bitmap: np.ndarray  # grey crop scaled to 0..1 (ink = 1)\r
\r
\r
def binarize(img: np.ndarray) -> np.ndarray:\r
    g = img if img.ndim == 2 else cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)\r
    lo, hi = float(g.min()), float(g.max())\r
    if hi - lo < 40:\r
        return np.zeros_like(g, np.uint8)\r
    b = (g > lo + 0.5 * (hi - lo)).astype(np.uint8)\r
    if b.mean() > 0.5:  # dark text on a light box\r
        b = 1 - b\r
    return b\r
\r
\r
def ink(img: np.ndarray) -> np.ndarray:\r
    """Grey image rescaled to 0..1 with the text (minority polarity) as 1."""\r
    g = (img if img.ndim == 2 else cv2.cvtColor(img, cv2.COLOR_BGR2GRAY)).astype(np.float32)\r
    lo, hi = float(g.min()), float(g.max())\r
    if hi - lo < 40:\r
        return np.zeros_like(g)\r
    n = (g - lo) / (hi - lo)\r
    return 1 - n if (n > 0.4).mean() > 0.5 else n\r
\r
\r
def components(b: np.ndarray, gray: np.ndarray | None = None) -> list[Glyph]:\r
    """Connected components, with vertically stacked small pieces (the dots of ':') merged."""\r
    n, lab, st, _ = cv2.connectedComponentsWithStats(b, connectivity=8)\r
    comps = [(int(st[i][0]), int(st[i][1]), int(st[i][2]), int(st[i][3])) for i in range(1, n) if st[i][4] >= 2]\r
    if not comps:\r
        return []\r
    cap = max(c[3] for c in comps)\r
    merged: list[tuple[int, int, int, int]] = []\r
    used = set()\r
    for i, (x, y, w, h) in enumerate(comps):\r
        if i in used:\r
            continue\r
        if h < 0.35 * cap:\r
            for j, (x2, y2, w2, h2) in enumerate(comps):\r
                if j != i and j not in used and h2 < 0.35 * cap and abs((x + w / 2) - (x2 + w2 / 2)) < 0.25 * cap and 0 < abs(y2 - y) < 0.8 * cap:\r
                    nx, ny = min(x, x2), min(y, y2)\r
                    x, y, w, h = nx, ny, max(x + w, x2 + w2) - nx, max(y + h, y2 + h2) - ny\r
                    used.add(j)\r
                    break\r
        merged.append((x, y, w, h))\r
    out = []\r
    for x, y, w, h in merged:\r
        # recover the union bitmap (including both dots of a merged ':')\r
        src = b if gray is None else gray\r
        out.append(Glyph(x, y, w, h, src[y : y + h, x : x + w].astype(np.float32)))\r
    return sorted(out, key=lambda g: g.x)\r
\r
\r
@dataclass\r
class Reader:\r
    scale: float\r
    thickness: int\r
    templates: dict[str, tuple[np.ndarray, int, int]] = field(default_factory=dict)  # char -> (ink bitmap, w, h)\r
    cap_height: int = 0\r
\r
    @classmethod\r
    def build(cls, scale: float, thickness: int) -> "Reader":\r
        r = cls(scale, thickness)\r
        for ch in CHARS:\r
            pad = 12\r
            sz = cv2.getTextSize(ch, cv2.FONT_HERSHEY_SIMPLEX, scale, thickness)[0]\r
            canvas = np.zeros((sz[1] + 2 * pad + 8, sz[0] + 2 * pad, 3), np.uint8)\r
            cv2.putText(canvas, ch, (pad, pad + sz[1]), cv2.FONT_HERSHEY_SIMPLEX, scale, (255, 255, 255), thickness, cv2.LINE_AA)\r
            gl = components(binarize(canvas[:, :, 0]), ink(canvas[:, :, 0]))\r
            if not gl:\r
                continue\r
            x0, y0 = min(g.x for g in gl), min(g.y for g in gl)\r
            x1, y1 = max(g.x + g.w for g in gl), max(g.y + g.h for g in gl)\r
            bm = ink(canvas[:, :, 0])[y0:y1, x0:x1]\r
            r.templates[ch] = (bm.astype(np.float32), x1 - x0, y1 - y0)\r
            if ch == "0":\r
                r.cap_height = y1 - y0\r
        return r\r
\r
    def classify(self, g: Glyph) -> tuple[str, float]:\r
        """Nearest template by pixel MSE at the fitted scale, searching +-1 px shifts (compression jitter)."""\r
        best, best_cost = "?", 1e9\r
        for ch, (tpl, tw, th) in self.templates.items():\r
            hh, ww = max(th, g.h) + 4, max(tw, g.w) + 4\r
            t = np.zeros((hh, ww), np.float32)\r
            ty, tx = (hh - th) // 2, (ww - tw) // 2\r
            t[ty : ty + th, tx : tx + tw] = tpl\r
            gy, gx = (hh - g.h) // 2, (ww - g.w) // 2\r
            for dy in (-1, 0, 1):\r
                for dx in (-1, 0, 1):\r
                    q = np.zeros((hh, ww), np.float32)\r
                    y0, x0 = gy + dy, gx + dx\r
                    q[y0 : y0 + g.h, x0 : x0 + g.w] = g.bitmap\r
                    cost = float(np.mean((q - t) ** 2)) * 10 + 0.3 * abs(np.log(max(g.w, 1) / tw)) + 0.3 * abs(np.log(max(g.h, 1) / th))\r
                    if cost < best_cost:\r
                        best, best_cost = ch, cost\r
        return best, best_cost\r
\r
\r
def fit_reader(images: list[np.ndarray]) -> tuple[Reader, float]:\r
    """Pick the Hershey scale/thickness whose templates best explain the glyphs in \`images\`."""\r
    glyph_sets = [components(binarize(im), ink(im)) for im in images]\r
    heights = [g.h for gs in glyph_sets for g in gs]\r
    if not heights:\r
        raise ValueError("no glyphs found in overlay images")\r
    top = max(heights)\r
    cap = float(np.median([h for h in heights if h >= 0.8 * top]))\r
    best, best_cost = None, 1e9\r
    for scale in np.arange(0.3, 2.01, 0.05):\r
        for thick in (1, 2):\r
            r = Reader.build(float(scale), thick)\r
            if abs(r.cap_height - cap) > 1.5:\r
                continue\r
            cost = float(np.mean([r.classify(g)[1] for gs in glyph_sets[:6] for g in gs] or [1e9]))\r
            if cost < best_cost:\r
                best, best_cost = r, cost\r
    if best is None:\r
        raise ValueError(f"no template scale matches glyph height {cap}")\r
    return best, best_cost\r
\r
\r
def read_lines(img: np.ndarray, reader: Reader) -> list[str]:\r
    gs = components(binarize(img), ink(img))\r
    if not gs:\r
        return []\r
    cap = max(g.h for g in gs)\r
    tall = sorted([g for g in gs if g.h >= 0.55 * cap], key=lambda g: g.y + g.h / 2)\r
    lines: list[list[float]] = []  # [ymin, ymax]\r
    for g in tall:\r
        c = g.y + g.h / 2\r
        for ln in lines:\r
            if ln[0] - 0.3 * cap <= c <= ln[1] + 0.3 * cap:\r
                ln[0], ln[1] = min(ln[0], g.y), max(ln[1], g.y + g.h)\r
                break\r
        else:\r
            lines.append([g.y, g.y + g.h])\r
    lines.sort()\r
    out = []\r
    for ymin, ymax in lines:\r
        row = [g for g in gs if ymin - 0.3 * cap <= g.y + g.h / 2 <= ymax + 0.3 * cap]\r
        row.sort(key=lambda g: g.x)\r
        s, prev = "", None\r
        for g in row:\r
            if prev is not None and g.x - (prev.x + prev.w) > 0.45 * cap:\r
                s += " "\r
            ch, cost = reader.classify(g)\r
            s += ch if cost < 1.2 else "?"\r
            prev = g\r
        out.append(s)\r
    return out\r
\r
\r
def parse_overlay(lines: list[str]) -> dict:\r
    """Image index/total and slice location from the overlay's lines; missing parts are None."""\r
    idx = total = loc = None\r
    for ln in lines:\r
        if "?" in ln:  # an unreadable glyph: do not guess a number from the rest\r
            continue\r
        m = re.search(r"(\\d+)\\s*/\\s*(\\d+)", ln)\r
        if m and idx is None:\r
            idx, total = int(m.group(1)), int(m.group(2))\r
            continue\r
        m = re.search(r"(-?\\d+(?:\\.\\d+)?)", ln)\r
        if m and "/" not in ln and loc is None:\r
            loc = float(m.group(1))\r
    return {"index": idx, "total": total, "loc_mm": loc, "lines": lines}\r
\r
\r
def read_number_mm(img: np.ndarray, reader: Reader) -> float | None:\r
    """Scale-bar label such as '50 mm' -> 50.0."""\r
    for ln in read_lines(img, reader):\r
        m = re.search(r"(\\d+(?:\\.\\d+)?)\\s*m", ln)\r
        if m:\r
            return float(m.group(1))\r
    return None\r
`,y=`"""frames stage (Mapper M1): screen-recording video (or a folder of slice images) -> ordered, unique CT slices.

A folder input (cases.toml \`images = "<dir>"\`) is read as frames in the order of the last number in each file
name (e.g. Commons "axial plane (12).jpg" saved as axial_012.jpg); then the same panel / overlay / duplicate steps.

Steps: sample frames -> find the image panel (largest region that differs from the UI background) ->
find overlay text boxes (small static-position regions whose pixels change) and a scale bar (always-bright thin
horizontal line) -> collapse duplicate frames (threshold calibrated from the frame-to-frame difference
histogram) -> drop crossfade/blended transition frames -> write cropped slices and overlay crops.

Outputs in <work>/frames/: slice_NNNN.png, overlay_NNNN.png (if an overlay exists), scalebar_label.png (if a scale
bar exists) and <work>/frames_report.json.
"""

from __future__ import annotations

import json
import time
from pathlib import Path

import cv2
import numpy as np

from bronchmap import paths

SAMPLE_FRAMES = 60
STD_THRESHOLD = 8.0  # temporal std (gray levels) that counts as "content changes here"
SMALL_MAX = 320  # long side of the downscaled frames used for difference measures
DUP_FLOOR = 0.1  # fallback duplicate threshold when there are too few frames to calibrate
BLUR_SIGMA = 2.5  # Gaussian blur (at the small size) before differencing: suppresses codec noise
SAME_SLICE_STEP, SAME_SLICE_PROGRESS = 0.6, 0.3  # x typical slice change: see merge_same_slice
BLUR_FRACTION = 0.6  # sharpness below this fraction of the neighbourhood median -> flagged


def parse_rect(text: str) -> tuple[int, int, int, int]:
    x, y, w, h = (int(v) for v in text.split(","))
    return x, y, w, h


def parse_window(text: str) -> tuple[float, float]:
    c, w = (float(v) for v in text.split(","))
    return c, w


def _gray(frame: np.ndarray) -> np.ndarray:
    return frame if frame.ndim == 2 else cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)


IMAGE_EXTS = {".jpg", ".jpeg", ".png", ".bmp", ".tif", ".tiff"}


def image_files(folder: Path) -> list[Path]:
    """Image files in a folder, ordered by the last number in the file name (then by name)."""
    import re

    def key(p: Path):
        nums = re.findall(r"\\d+", p.stem)
        return (int(nums[-1]) if nums else -1, p.name)

    files = sorted((p for p in Path(folder).iterdir() if p.suffix.lower() in IMAGE_EXTS), key=key)
    if not files:
        raise FileNotFoundError(f"no images in {folder}")
    return files


def blank(frame: np.ndarray, rects: list | None, fill: int) -> np.ndarray:
    """Paint static overlay boxes (x, y, w, h in full-frame pixels) with a flat background value."""
    for x, y, w, h in rects or []:
        frame[y:y + h, x:x + w] = fill
    return frame


def iter_frames(video: Path, blank_rects: list | None = None, blank_fill: int = 0):
    if blank_rects:
        for f in iter_frames(video):
            yield blank(f, blank_rects, blank_fill)
        return
    if Path(video).is_dir():
        for p in image_files(video):
            f = cv2.imread(str(p), cv2.IMREAD_COLOR)
            if f is None:
                raise ValueError(f"cannot read image {p}")
            yield f
        return
    cap = cv2.VideoCapture(str(video))
    if not cap.isOpened():
        raise FileNotFoundError(f"cannot open video {video}")
    try:
        while True:
            ok, f = cap.read()
            if not ok:
                return
            yield f
    finally:
        cap.release()


def probe(video: Path) -> dict:
    if Path(video).is_dir():
        files = image_files(video)
        f = cv2.imread(str(files[0]), cv2.IMREAD_COLOR)
        return {"frames_reported": len(files), "fps": 0.0, "width": int(f.shape[1]), "height": int(f.shape[0]),
                "source": "image folder", "first": files[0].name, "last": files[-1].name}
    cap = cv2.VideoCapture(str(video))
    if not cap.isOpened():
        raise FileNotFoundError(f"cannot open video {video}")
    info = {
        "frames_reported": int(cap.get(cv2.CAP_PROP_FRAME_COUNT)),
        "fps": float(cap.get(cv2.CAP_PROP_FPS)),
        "width": int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)),
        "height": int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT)),
    }
    cap.release()
    return info


def sample_gray(video: Path, count_hint: int, n: int = SAMPLE_FRAMES, blank_rects: list | None = None,
                blank_fill: int = 0) -> np.ndarray:
    step = max(1, count_hint // n)
    out = [_gray(f) for i, f in enumerate(iter_frames(video, blank_rects, blank_fill)) if i % step == 0]
    if not out:
        raise ValueError(f"no frames decoded from {video}")
    return np.stack(out)


# ---------------------------------------------------------------- panel / overlay / scale bar


def detect_panel(sample: np.ndarray, thr: float = 6.0) -> dict:
    """Panel = bbox of the largest connected region of the temporal-median frame that differs from the UI background."""
    med = np.median(sample, axis=0).astype(np.uint8)
    h, w = med.shape
    k = 6
    corners = np.concatenate([med[:k, :k].ravel(), med[:k, -k:].ravel(), med[-k:, :k].ravel(), med[-k:, -k:].ravel()])
    bg = float(np.median(corners))
    mask = (np.abs(med.astype(np.float32) - bg) > thr).astype(np.uint8)
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(mask, connectivity=8)
    if n < 2:
        return {"rect": [0, 0, w, h], "background_gray": bg, "circular": False, "fill": 1.0, "found": False}
    i = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    x, y, bw, bh, area = (int(v) for v in stats[i])
    fill = area / float(bw * bh)
    info = {"rect": [x, y, bw, bh], "background_gray": bg, "circular": bool(fill < 0.9), "fill": round(fill, 3), "found": True}
    if info["circular"]:
        pts = cv2.findNonZero((lab == i).astype(np.uint8))
        (cx, cy), r = cv2.minEnclosingCircle(pts)
        info["circle"] = {"center": [round(cx, 1), round(cy, 1)], "radius": round(r, 1)}
    return info


def detect_overlay(crops: np.ndarray, thr: float = STD_THRESHOLD) -> tuple[np.ndarray, list[list[int]], np.ndarray]:
    """Returns (std map, overlay rects [x,y,w,h] in crop coords, content mask)."""
    sd = crops.astype(np.float32).std(axis=0)
    m = (sd > thr).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((2, 2), np.uint8))
    h, w = m.shape
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m, connectivity=8)
    is_glyph = np.zeros(n, bool)
    for i in range(1, n):
        x, y, bw, bh, area = (int(v) for v in stats[i])
        is_glyph[i] = 8 <= area <= 600 and 4 <= bh <= 40 and bw <= 40
    glyph_mask = is_glyph[lab].astype(np.uint8)
    large_mask = ((lab > 0) & ~is_glyph[lab]).astype(np.uint8)
    merged = cv2.dilate(glyph_mask, cv2.getStructuringElement(cv2.MORPH_RECT, (35, 15)))
    k, clab, _, _ = cv2.connectedComponentsWithStats(merged, connectivity=8)
    rects: list[list[int]] = []
    for c in range(1, k):
        ids = np.unique(lab[(clab == c) & (glyph_mask > 0)])
        ids = ids[ids > 0]
        if len(ids) < 4:
            continue
        hs = stats[ids, cv2.CC_STAT_HEIGHT].astype(float)
        if (np.abs(hs - np.median(hs)) <= 0.4 * np.median(hs)).mean() < 0.6:
            continue
        x0, y0 = int(stats[ids, cv2.CC_STAT_LEFT].min()), int(stats[ids, cv2.CC_STAT_TOP].min())
        x1 = int((stats[ids, cv2.CC_STAT_LEFT] + stats[ids, cv2.CC_STAT_WIDTH]).max())
        y1 = int((stats[ids, cv2.CC_STAT_TOP] + stats[ids, cv2.CC_STAT_HEIGHT]).max())
        if x1 - x0 > 0.5 * w or y1 - y0 > 0.2 * h:
            continue
        ring = large_mask[max(0, y0 - 3) : y1 + 3, max(0, x0 - 3) : x1 + 3]
        if ring.any():
            continue  # touches the changing image content: not an isolated text box
        # grow over neighbouring static glyphs (labels like "Loc:", units) that never change and so are not in sd
        mh = float(np.median(hs))
        wx0, wy0, wx1, wy1 = max(0, x0 - 90), max(0, y0 - 6), min(w, x1 + 90), min(h, y1 + 6)
        ink = (crops.max(axis=0)[wy0:wy1, wx0:wx1] > 200).astype(np.uint8)
        ik, _, ist, _ = cv2.connectedComponentsWithStats(ink, connectivity=8)
        for q in range(1, ik):
            qx, qy, qw, qh, qa = (int(v) for v in ist[q])
            if qa >= 4 and 0.5 * mh <= qh <= 1.6 * mh and qw <= 2.5 * mh:
                x0, y0 = min(x0, wx0 + qx), min(y0, wy0 + qy)
                x1, y1 = max(x1, wx0 + qx + qw), max(y1, wy0 + qy + qh)
        pad = 5
        px0, py0, px1, py1 = max(0, x0 - pad), max(0, y0 - pad), min(w, x1 + pad), min(h, y1 + pad)
        rects.append([px0, py0, px1 - px0, py1 - py0])
    content = cv2.dilate(m, np.ones((5, 5), np.uint8)).astype(bool)
    for x, y, bw, bh in rects:
        content[max(0, y - 4) : y + bh + 4, max(0, x - 4) : x + bw + 4] = False
    return sd, rects, content


def detect_scale_bar(crops: np.ndarray, overlay_rects: list[list[int]]) -> dict | None:
    """Thin always-bright horizontal run (>= 5% of the panel width) that is not part of an overlay box."""
    h, w = crops.shape[1:]
    bright = crops.min(axis=0) > 200
    for x, y, bw, bh in overlay_rects:
        bright[y : y + bh, x : x + bw] = False
    min_run = max(12, int(0.05 * w))
    runs: list[tuple[int, int, int]] = []
    for y in range(h):
        row = bright[y]
        if row.sum() < min_run:
            continue
        d = np.diff(np.concatenate([[0], row.astype(np.int8), [0]]))
        for s, e in zip(np.nonzero(d == 1)[0], np.nonzero(d == -1)[0]):
            if e - s >= min_run:
                runs.append((y, int(s), int(e)))
    med = np.median(crops, axis=0).astype(np.uint8)
    rejected_rows: set[int] = set()
    for y, x0, x1 in sorted(runs, key=lambda r: r[1] - r[2]):  # longest first
        if y in rejected_rows:
            continue
        top = y
        while top > 0 and bright[top - 1, x0 + 2 : x1 - 2].all():
            top -= 1
        bot = y
        while bot < h - 1 and bright[bot + 1, x0 + 2 : x1 - 2].all():
            bot += 1
        if bot - top + 1 > 8:  # a filled block (bright tissue present in every frame), not a line
            rejected_rows.update(range(top, bot + 1))
            continue
        ym = (top + bot) // 2
        while x0 > 0 and med[ym, x0 - 1] > 128:  # the always-bright run is a pixel or two short of the drawn bar
            x0 -= 1
        while x1 < w and med[ym, x1] > 128:
            x1 += 1
        # a real scale bar has a static text label right next to it (>= 3 glyph-sized blobs)
        lx0, lx1 = min(w, x1 + 3), min(w, x1 + 163)
        label = (med[max(0, top - 18) : bot + 22, lx0:lx1] > 128).astype(np.uint8)
        k, _, st, _ = cv2.connectedComponentsWithStats(label)
        glyphs = sum(1 for q in range(1, k) if 5 <= st[q][3] <= 40 and st[q][2] <= 40 and st[q][4] >= 6)
        if glyphs < 3:
            continue
        return {"x0": int(x0), "x1": int(x1 - 1), "y0": int(top), "y1": int(bot), "length_px": int(x1 - x0)}
    return None


# ---------------------------------------------------------------- duplicate / blend logic


def calibrate_duplicate_threshold(diffs: np.ndarray) -> tuple[float, str]:
    """Threshold on consecutive-frame mean abs difference (of blurred frames).

    D = typical slice-to-slice change (median of the upper third). Duplicate frames differ only by codec noise
    (<< D), with occasional keyframe re-quantisation spikes (~0.1 D). The threshold is the largest log-gap
    between 0.01 D and 0.5 D, clamped to [0.15 D, 0.3 D]; 0.2 D when there is no gap.
    """
    if len(diffs) < 4:
        return DUP_FLOOR, "floor (too few frames)"
    srt = np.sort(diffs)
    D = float(np.median(srt[len(srt) * 2 // 3 :]))
    v = np.log10(srt[(srt >= 0.01 * D) & (srt <= 0.5 * D)] + 1e-6)
    gap_mid, method = 0.2 * D, "0.2 x typical slice change (no gap)"
    if len(v) >= 2:
        gaps = np.diff(v)
        j = int(np.argmax(gaps))
        if gaps[j] >= 0.25:
            gap_mid, method = float(10 ** ((v[j] + v[j + 1]) / 2)), f"histogram gap ({gaps[j]:.2f} decades)"
    thr = float(np.clip(gap_mid, 0.15 * D, 0.3 * D))
    return thr, f"{method}, clamped to [0.15, 0.3] x D (D = {D:.3f})"


def masked_diff(a: np.ndarray, b: np.ndarray, mask: np.ndarray) -> float:
    return float(np.abs(a.astype(np.int16) - b.astype(np.int16))[mask].mean())


def find_regions(crops: np.ndarray, warnings: list[str], overlay_rect: tuple[int, int, int, int] | None = None):
    """(overlay rects, scale bar or None, mask of the changing CT content) for sampled frames cropped to the panel."""
    sd, rects, content = detect_overlay(crops)
    if overlay_rect:
        rects = [list(overlay_rect)]
        content = (sd > STD_THRESHOLD)
        content = cv2.dilate(content.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
        x, y, bw, bh = overlay_rect
        content[max(0, y - 4) : y + bh + 4, max(0, x - 4) : x + bw + 4] = False
    bar = detect_scale_bar(crops, rects)
    if bar:
        content[max(0, bar["y0"] - 4) : bar["y1"] + 5, max(0, bar["x0"] - 4) : bar["x1"] + 5] = False
    if content.mean() < 0.01:
        warnings.append("almost no changing content detected; using the whole panel for difference measures")
        content = np.ones_like(content)
        for x, y, bw, bh in rects:
            content[y : y + bh, x : x + bw] = False
    return rects, bar, content


def small_size(pw: int, ph: int) -> tuple[int, int]:
    scale = min(1.0, SMALL_MAX / max(pw, ph))
    return max(8, int(round(pw * scale))), max(8, int(round(ph * scale)))


def measure_frame(g: np.ndarray, size: tuple[int, int], content: np.ndarray) -> tuple[np.ndarray, np.ndarray, float]:
    """(small frame, small blurred frame, sharpness) of one grey panel crop."""
    small = cv2.resize(g, size, interpolation=cv2.INTER_AREA)
    lap = cv2.Laplacian(g, cv2.CV_32F)
    return small, cv2.GaussianBlur(small, (0, 0), BLUR_SIGMA), float(lap[content].var())


def mix_residual(p: np.ndarray, g: np.ndarray, nx: np.ndarray, mask: np.ndarray) -> float:
    """Mean abs difference between g and the best mix a*p + (1 - a)*nx; infinite when g is not between them."""
    a, b, c = (v[mask].astype(np.float32) for v in (p, g, nx))
    u = a - c
    w = float(np.dot(b - c, u) / max(float(np.dot(u, u)), 1e-6))
    return float(np.abs(b - c - w * u).mean()) if 0.1 < w < 0.9 else float("inf")


def merge_same_slice(groups: list[list[int]], rep: list[int], smalls: list[np.ndarray], mask: np.ndarray):
    """Join neighbouring groups that show one slice at two picture qualities (a keyframe, or a pause while scrolling).

    A real step moves away from the slice before and towards the slice after; a change of quality does neither."""
    if len(groups) < 4:
        return groups, rep
    step = np.array([masked_diff(smalls[a], smalls[b], mask) for a, b in zip(rep, rep[1:])])
    out_g, out_r = [groups[0]], [rep[0]]
    for i in range(1, len(groups)):
        a, b = out_r[-1], rep[i]
        progress = []
        typical = float(np.median(step[max(0, i - 11) : i + 10]))  # the change per slice varies through the chest
        if step[i - 1] < SAME_SLICE_STEP * typical:
            if len(out_r) > 1:
                progress.append(masked_diff(smalls[out_r[-2]], smalls[b], mask) - masked_diff(smalls[out_r[-2]], smalls[a], mask))
            if i + 1 < len(groups):
                progress.append(masked_diff(smalls[a], smalls[rep[i + 1]], mask) - masked_diff(smalls[b], smalls[rep[i + 1]], mask))
        if progress and np.mean(progress) < SAME_SLICE_PROGRESS * typical:
            out_g[-1] = out_g[-1] + groups[i]
            out_r[-1] = b  # the later picture has had longer to sharpen
        else:
            out_g.append(groups[i])
            out_r.append(b)
    return out_g, out_r


def choose_slices(raws: list[np.ndarray], smalls: list[np.ndarray], sharp: list[float], mask_small: np.ndarray,
                  is_stack: bool = False) -> dict:
    """Which frames show a new CT slice. \`raws\` / \`smalls\` / \`sharp\` come from measure_frame, one per frame."""
    n_frames = len(smalls)
    adj = np.array([masked_diff(smalls[i], smalls[i - 1], mask_small) for i in range(1, n_frames)])
    thr, thr_method = calibrate_duplicate_threshold(adj)
    # --- group duplicates (compare with the first frame of the running group). An image folder is one file per
    # slice: no duplicates or crossfades to remove (neighbouring thick slices can look alike).
    groups: list[list[int]] = [[0]]
    for i in range(1, n_frames):
        if is_stack:
            groups.append([i])
            continue
        # a new slice appears within a frame or two; slower drift away from the group's first frame is the codec
        # sharpening a still picture
        drift = adj[i - 1] < thr and masked_diff(smalls[i], smalls[max(0, i - 2)], mask_small) < thr
        if drift or masked_diff(smalls[i], smalls[groups[-1][0]], mask_small) < thr:
            groups[-1].append(i)
        else:
            groups.append([i])
    rep = [max(g, key=lambda i: sharp[i]) for g in groups]

    # --- drop crossfade frames: a single frame that is a mix of its two neighbours, to within the codec noise. Never two
    # in a row: thin slices also lie "between" their neighbours, and a run of them must not be swallowed.
    kept: list[int] = [0]
    blend_dropped: list[int] = []
    for gi in range(1, len(groups) - 1):
        p, g, nx = (smalls[rep[k]] for k in (gi - 1, gi, gi + 1))
        if not is_stack and len(groups[gi]) == 1 and kept[-1] == gi - 1 and mix_residual(p, g, nx, mask_small) < thr:
            blend_dropped.append(gi)
        else:
            kept.append(gi)
    if len(groups) > 1:
        kept.append(len(groups) - 1)

    if not is_stack:
        merged, merged_rep = merge_same_slice([groups[k] for k in kept], [rep[k] for k in kept], smalls, mask_small)
        index = {i: k for k, i in enumerate(rep)}
        kept = [index[i] for i in merged_rep]
        for k, g in zip(kept, merged):
            groups[k] = g

    # --- flag motion-blurred slices (sharpness well below the neighbourhood)
    ks = np.array([sharp[rep[g]] for g in kept])
    blur_flagged: list[int] = []
    for j in range(len(kept)):
        nb = np.concatenate([ks[max(0, j - 3) : j], ks[j + 1 : j + 4]])
        if len(nb) and ks[j] < BLUR_FRACTION * np.median(nb):
            blur_flagged.append(j)
    return {"groups": groups, "rep": rep, "kept": kept, "blend_dropped": blend_dropped, "blur_flagged": blur_flagged,
            "threshold": thr, "threshold_method": thr_method, "adjacent": adj}


def run_frames(
    case_id: str,
    video: Path | None = None,
    panel_rect: tuple[int, int, int, int] | None = None,
    overlay_rect: tuple[int, int, int, int] | None = None,
    work: Path | None = None,
) -> dict:
    t0 = time.perf_counter()
    warnings: list[str] = []
    case = paths.load_cases().get(case_id) or {}
    # cases.toml may fix the image panel and blank static overlay boxes inside it (e.g. a viewer screenshot stack)
    if panel_rect is None and case.get("panel_rect"):
        panel_rect = tuple(case["panel_rect"])
    blank_rects = case.get("blank_rects") or None
    blank_fill = int(case.get("blank_fill", 0))
    if video is None:
        if not case or ("video" not in case and "images" not in case):
            raise SystemExit(f"case {case_id!r} has no 'video' or 'images' entry in cases.toml (or pass --video)")
        video = paths.data_root() / case.get("video", case.get("images"))
    video = Path(video)
    work = Path(work) if work else paths.work_dir(case_id)
    out_dir = work / "frames"
    out_dir.mkdir(parents=True, exist_ok=True)
    for old in list(out_dir.glob("slice_*.png")) + list(out_dir.glob("overlay_*.png")) + list(out_dir.glob("scalebar_label.png")):
        old.unlink()

    meta = probe(video)
    timings: dict[str, float] = {}

    # --- pass A: sample frames -> panel, overlay, scale bar
    t = time.perf_counter()
    sample = sample_gray(video, meta["frames_reported"], blank_rects=blank_rects, blank_fill=blank_fill)
    if panel_rect:
        panel = {"rect": list(panel_rect), "found": True, "circular": False, "fill": 1.0, "background_gray": None, "source": "override"}
    else:
        panel = detect_panel(sample)
        panel["source"] = "auto"
        if not panel["found"]:
            warnings.append("no image panel found; using the whole frame")
    px, py, pw, ph = panel["rect"]
    crops = sample[:, py : py + ph, px : px + pw]
    rects, bar, content = find_regions(crops, warnings, overlay_rect)
    if len(rects) > 1:
        warnings.append(f"{len(rects)} overlay regions found; the largest is cropped for OCR")
    ov = max(rects, key=lambda r: r[2] * r[3]) if rects else None
    if bar:
        med_crop = np.median(crops, axis=0).astype(np.uint8)
        lx0 = min(pw, bar["x1"] + 3)
        lx1 = min(pw, lx0 + 160)
        ly0, ly1 = max(0, bar["y0"] - 18), min(ph, bar["y1"] + 22)
        cv2.imwrite(str(out_dir / "scalebar_label.png"), med_crop[ly0:ly1, lx0:lx1])
        bar["label_rect"] = [int(lx0), int(ly0), int(lx1 - lx0), int(ly1 - ly0)]
    timings["detect"] = round(time.perf_counter() - t, 3)

    # --- pass B: small gray frames + sharpness for every frame
    t = time.perf_counter()
    sw, sh = small_size(pw, ph)
    mask_small = cv2.resize(content.astype(np.uint8), (sw, sh), interpolation=cv2.INTER_NEAREST).astype(bool)
    smalls: list[np.ndarray] = []  # blurred: duplicate detection
    raws: list[np.ndarray] = []  # unblurred: blend detection (needs the fine texture)
    sharp: list[float] = []
    for f in iter_frames(video, blank_rects, blank_fill):
        g = _gray(f)[py : py + ph, px : px + pw]
        small, blurred, s = measure_frame(g, (sw, sh), content)
        raws.append(small)
        smalls.append(blurred)
        sharp.append(s)
    n_frames = len(smalls)
    if n_frames == 0:
        raise ValueError(f"no frames decoded from {video}")
    picked = choose_slices(raws, smalls, sharp, mask_small, is_stack=Path(video).is_dir())
    groups, rep, kept = picked["groups"], picked["rep"], picked["kept"]
    blend_dropped, blur_flagged = picked["blend_dropped"], picked["blur_flagged"]
    thr, thr_method, adj = picked["threshold"], picked["threshold_method"], picked["adjacent"]
    timings["measure"] = round(time.perf_counter() - t, 3)

    if blur_flagged:
        warnings.append(f"{len(blur_flagged)} slice(s) look blurred (kept, flagged): {blur_flagged[:10]}")

    # --- pass C: write the kept slices
    t = time.perf_counter()
    want = {rep[g]: j for j, g in enumerate(kept)}
    for i, f in enumerate(iter_frames(video, blank_rects, blank_fill)):
        if i not in want:
            continue
        j = want[i]
        g = _gray(f)[py : py + ph, px : px + pw]
        cv2.imwrite(str(out_dir / f"slice_{j:04d}.png"), g)
        if ov:
            x, y, bw, bh = ov
            cv2.imwrite(str(out_dir / f"overlay_{j:04d}.png"), g[y : y + bh, x : x + bw])
    timings["write"] = round(time.perf_counter() - t, 3)
    timings["total"] = round(time.perf_counter() - t0, 3)

    slices = [
        {"index": j, "frame": int(rep[g]), "group_first": int(groups[g][0]), "group_last": int(groups[g][-1])}
        for j, g in enumerate(kept)
    ]
    report = {
        "stage": "frames",
        "case_id": case_id,
        "video": str(video),
        "video_info": meta,
        "frames_in": n_frames,
        "slices_out": len(kept),
        "duplicates_collapsed": int(n_frames - len(groups)),
        "blend_frames_dropped": len(blend_dropped),
        "blend_frames_dropped_frames": [int(rep[g]) for g in blend_dropped],
        "blur_flagged_slices": blur_flagged,
        "panel": {**panel, "rect_xywh": panel["rect"]},
        "blank_rects_xywh": blank_rects,
        "crop_size": [pw, ph],
        "overlay_rect_xywh": ov,
        "overlay_rects_all": rects,
        "scale_bar": bar,
        "thresholds": {
            "duplicate_mean_abs_diff": round(thr, 4),
            "duplicate_method": thr_method,
            "std_threshold": STD_THRESHOLD,
            "adjacent_diff_percentiles": {str(q): round(float(np.percentile(adj, q)), 4) for q in (0, 10, 50, 90, 100)} if len(adj) else {},
        },
        "slices": slices,
        "output_dir": str(out_dir),
        "timings_s": timings,
        "warnings": warnings,
    }
    (work / "frames_report.json").write_text(json.dumps(report, indent=1), encoding="utf-8")
    return report
`,b=`"""label stage: tree.json (+ optional labels.json) -> tree.json with suggested anatomical names + label_report.json.

Structure is never touched; only \`label\` fields are added. Human labels with status "verified" always win.
Everything automatic is status "suggested". Rules are geometric (LPS: +x patient left, +y posterior, +z superior)
and conservative: if something does not fit, the node stays unlabelled and a warning is recorded.
All names and segment codes come from schemas/anatomy.json.
"""

from __future__ import annotations

import json
import time
from pathlib import Path

import numpy as np
from scipy.optimize import linear_sum_assignment

from bronchmap import paths
from bronchmap.schema import JUNCTION_TOL_MM, junction_gaps, validate_tree

MIN_COSINE = 0.3
MAX_EXPANSIONS = 3
ANCHOR_TOL_MM = 3.0
ARTEFACT = "__artefact__"
# An unnamed internal branch shorter than this that only carries named segments is not a teachable trunk: merged
# into its parent (clinician rule: a common trunk under 2 cm is not labelled, just the segments after it).
STEM_COLLAPSE_MM = 20.0
#: Children starting up to this far (mm) from their parent's end are joined to it; beyond, a warning.
JOIN_MAX_MM = 10.0
STEM_MAX_DEPTH = 3
INITIAL_DIR_MM = 10.0  # rank rules compare the direction over the first 10 mm of each child's own centerline
# Sibling sets named by relative position rather than fixed prototypes: parent -> [(name_id, rule, key)].
# Rules are applied in order; each takes the child with the smallest key among those still free.
# Direction is LPS: +x patient left, +z superior.
RANK_RULES = {
    "lingula": [("lb5", "rank:most_inferior", lambda d: d[2]),   # lowest z
                ("lb4", "rank:most_lateral", lambda d: -d[0])],  # largest +x (left side)
    "rml": [("rb4", "rank:most_lateral", lambda d: d[0]),        # most -x (right side)
            ("rb5", "rank:most_medial", lambda d: -d[0])],       # largest x of the rest
}
# LUL upper division with three or more free children: the apicoposterior segment arises as separate apical
# (LB1) and posterior (LB2) bronchi. LB3 = most anterior; of the rest LB1 = most superior, then LB2 = most posterior.
# Applied in order; each takes the child with the smallest key among those still free.
LUL_SPLIT_RULES = [("lb3", "rank:most_anterior", lambda d: d[1]),     # lowest y
                   ("lb1", "rank:most_superior", lambda d: -d[2]),    # largest z
                   ("lb2", "rank:most_posterior", lambda d: -d[1])]   # largest y of the rest
LUL_SPLIT_VARIANT = "LB1+2 arises as separate apical and posterior bronchi"
# Basal segments are named by position around the basal trunk, not by matching fixed directions (clinician
# review 2026-11-18: direction matching put the medial basal name on the posterior basal and rotated the rest).
# Right: RB7 = the most vertical branch that does not head posterior (the medial basal runs almost straight down,
# slightly anterior); the rest are named anterior -> lateral -> posterior around the trunk in the axial plane.
# Left: no medial basal; LB7+8 -> LB9 -> LB10 in the same order.
BASAL_ORDER = {"rll_basal": ["rb8", "rb9", "rb10"], "lll_basal": ["lb7_8", "lb9", "lb10"]}
BASAL_MEDIAL = {"rll_basal": "rb7"}
MEDIAL_MAX_POSTERIOR = 0.2  # a medial basal candidate's direction may head at most this far posterior (+y)


def load_anatomy() -> dict:
    return json.loads((paths.SCHEMAS_DIR / "anatomy.json").read_text(encoding="utf-8"))


def _unit(v: np.ndarray) -> np.ndarray:
    n = float(np.linalg.norm(v))
    return v / n if n > 0 else v


class Labeller:
    def __init__(self, tree: dict, anatomy: dict, human: list[dict] | None = None):
        self.tree = tree
        self.names = {n["id"]: n for n in anatomy["names"]}
        self.nodes = {n["id"]: n for n in tree["nodes"]}
        self.warnings: list[str] = []
        self.assigned: dict[str, dict] = {}  # name_id -> {node, status, cosine, variant, segment, name}
        self.node_name: dict[str, str] = {}  # node id -> name_id
        self.rules: dict[str, str] = {}  # name_id -> rule that named it ("prototype" or "rank:...")
        self.artefacts: list[str] = []
        self.cleared: list[str] = []
        self.trunks: list[dict] = []
        self.stems_collapsed: list[dict] = []
        self.junctions_joined: list[dict] = []
        self._pts: dict[str, np.ndarray] = {}
        self._len: dict[str, float] = {}
        self._lobe: dict[str, dict[str, float]] = {}
        self._index_subtrees()
        self.have_lobes = any(n.get("lobe") for n in tree["nodes"])
        if not self.have_lobes:
            self.warnings.append("tree has no lobe information; lobe checks skipped, geometry only")
        self._seed(human or [])

    # ------------------------------------------------------------ geometry
    def _index_subtrees(self) -> None:
        order, stack = [], [self.tree["root"]]
        while stack:
            nid = stack.pop()
            order.append(nid)
            stack.extend(self.nodes[nid]["children"])
        for nid in reversed(order):  # children before parents
            n = self.nodes[nid]
            own = np.asarray(n["centerline"], dtype=float)
            own_len = n.get("length_mm")
            if own_len is None:
                own_len = float(np.linalg.norm(np.diff(own, axis=0), axis=1).sum())
            pts = [own] + [self._pts[c] for c in n["children"]]
            self._pts[nid] = np.vstack(pts)
            self._len[nid] = float(own_len) + sum(self._len[c] for c in n["children"])
            lobes: dict[str, float] = {}
            if n.get("lobe"):
                lobes[n["lobe"]] = float(own_len)
            for c in n["children"]:
                for k, v in self._lobe[c].items():
                    lobes[k] = lobes.get(k, 0.0) + v
            self._lobe[nid] = lobes

    def direction(self, nid: str) -> np.ndarray:
        p0 = np.asarray(self.nodes[nid]["centerline"][0], dtype=float)
        return _unit(self._pts[nid].mean(axis=0) - p0)

    def initial_direction(self, nid: str, length_mm: float = INITIAL_DIR_MM) -> np.ndarray:
        """Unit direction from the start of the node's own centerline to the point \`length_mm\` along it
        (or its end, if shorter)."""
        c = np.asarray(self.nodes[nid]["centerline"], dtype=float)
        seg = np.linalg.norm(np.diff(c, axis=0), axis=1)
        cum = np.concatenate([[0.0], np.cumsum(seg)])
        if cum[-1] <= 0:
            return self.direction(nid)
        t = min(length_mm, cum[-1])
        end = np.array([np.interp(t, cum, c[:, k]) for k in range(3)])
        return _unit(end - c[0])

    def centroid_x(self, nid: str) -> float:
        return float(self._pts[nid][:, 0].mean())

    def majority_lobe(self, nid: str) -> str | None:
        lobes = self._lobe[nid]
        return max(lobes, key=lobes.get) if lobes else None

    # ------------------------------------------------------------ assignment bookkeeping
    def _display(self, name_id: str) -> str:
        return self.names[name_id]["name"]

    def _seed(self, human: list[dict]) -> None:
        # verified labels already embedded in tree.json are kept; labels.json entries win on the same node
        entries = []
        for n in self.tree["nodes"]:
            lab = n.get("label")
            if lab and lab.get("status") == "verified":
                nid = next((k for k, v in self.names.items() if v["name"] == lab["name"]), None)
                entries.append({"node_id": n["id"], "name_id": nid, "name": lab["name"],
                                "segment": lab.get("segment"), "variant": lab.get("variant"),
                                "status": "verified", "_embedded": True})
        entries += human
        for e in entries:
            nid = self._resolve(e)
            if nid is None:
                self.warnings.append(f"labels.json entry {e.get('node_id') or e.get('anchor_lps')} matches no node")
                continue
            if e.get("cleared"):
                if nid not in self.cleared:
                    self.cleared.append(nid)
                self.node_name.setdefault(nid, ARTEFACT)  # a human rejected any name here
                continue
            if e.get("artefact"):
                if nid not in self.artefacts:
                    self.artefacts.append(nid)
                self.node_name.setdefault(nid, ARTEFACT)  # blocks any suggestion on this node
                continue
            if e.get("status") != "verified":
                self.warnings.append(f"human label for {nid} has status {e.get('status')!r}; ignored (only verified is applied)")
                continue
            name_id = e.get("name_id")
            if name_id not in self.names:
                self.warnings.append(f"human label on {nid}: unknown name_id {name_id!r}; kept with the given name")
                if not e.get("name"):
                    continue
                self.node_name[nid] = f"?{nid}"
                self.assigned[f"?{nid}"] = {"node": nid, "status": "verified", "cosine": None,
                                            "name": e["name"], "segment": e.get("segment"), "variant": e.get("variant")}
                continue
            if name_id in self.assigned and self.assigned[name_id]["node"] != nid:
                if e.get("_embedded"):
                    continue
                self.warnings.append(f"verified name {name_id!r} is given to more than one node; kept {self.assigned[name_id]['node']}")
                continue
            if nid in self.node_name and self.node_name[nid] != name_id:
                if e.get("_embedded"):
                    continue
                self.warnings.append(f"node {nid} has two verified names; kept {self.node_name[nid]}")
                continue
            self.assigned[name_id] = {
                "node": nid, "status": "verified", "cosine": None,
                "name": self.names[name_id]["name"],
                "segment": e.get("segment", self.names[name_id]["code"]),
                "variant": e.get("variant"),
            }
            self.node_name[nid] = name_id

    def _resolve(self, e: dict) -> str | None:
        if e.get("node_id") in self.nodes:
            return e["node_id"]
        a = e.get("anchor_lps")
        if a is None:
            return None
        a = np.asarray(a, dtype=float)
        best, best_d = None, ANCHOR_TOL_MM
        for nid, n in self.nodes.items():
            d = float(np.linalg.norm(np.asarray(n["centerline"][-1], dtype=float) - a))
            if d <= best_d:
                best, best_d = nid, d
        return best

    def node_of(self, name_id: str) -> str | None:
        a = self.assigned.get(name_id)
        return a["node"] if a else None

    def assign(self, name_id: str, nid: str, cosine: float | None = None, rule: str = "prototype") -> bool:
        if name_id in self.assigned:
            return self.assigned[name_id]["node"] == nid
        if nid in self.node_name:
            self.warnings.append(f"{name_id}: node {nid} already named {self.node_name[nid]}; suggestion dropped")
            return False
        self.assigned[name_id] = {
            "node": nid, "status": "suggested", "cosine": None if cosine is None else round(float(cosine), 3),
            "name": self.names[name_id]["name"], "segment": self.names[name_id]["code"], "variant": None,
        }
        self.node_name[nid] = name_id
        self.rules[name_id] = rule
        return True

    def warn(self, msg: str) -> None:
        self.warnings.append(msg)

    # ------------------------------------------------------------ rule helpers
    def _split_pair(self, parent_nid: str, a: str, b: str):
        """Return (node_a, node_b), either may be None; honours names that are already assigned."""
        kids = list(self.nodes[parent_nid]["children"])
        na, nb = self.node_of(a), self.node_of(b)
        free = [k for k in kids if k not in self.node_name]
        if na in kids and nb in kids:
            return na, nb
        if na in kids:
            return na, (free[0] if len(free) == 1 else None)
        if nb in kids:
            return (free[0] if len(free) == 1 else None), nb
        return None, None

    def _lobe_check(self, nid: str, expect: str, label: str) -> bool:
        if not self.have_lobes:
            return True
        m = self.majority_lobe(nid)
        if m is not None and m != expect:
            self.warn(f"{label}: subtree lobe majority is {m}, expected {expect}")
            return False
        return True

    # ------------------------------------------------------------ rules
    def run(self) -> None:
        root = self.tree["root"]
        if "trachea" not in self.assigned:
            self.assign("trachea", root)
        trachea = self.node_of("trachea")
        if trachea is None:
            self.warn("trachea is verified on a node other than the root; nothing else labelled")
            return
        self._mains(trachea)
        rmb, lmb = self.node_of("rmb"), self.node_of("lmb")
        if rmb:
            self._right(rmb)
        if lmb:
            self._left(lmb)

    def _mains(self, trachea: str) -> None:
        kids = list(self.nodes[trachea]["children"])
        if len(kids) < 2:
            self.warn(f"trachea has {len(kids)} child(ren); main bronchi not labelled")
            return
        if self.node_of("rmb") in kids or self.node_of("lmb") in kids:
            r, l = self._split_pair(trachea, "rmb", "lmb")
            if r:
                self.assign("rmb", r)
            if l:
                self.assign("lmb", l)
            return
        if len(kids) > 2:
            self.warn(f"trachea has {len(kids)} children (possible tracheal bronchus); "
                      "labelling the two largest subtrees by side")
            kids = sorted(kids, key=lambda k: -self._len[k])[:2]
        kids.sort(key=self.centroid_x)  # most negative x = patient right
        self.assign("rmb", kids[0])
        self.assign("lmb", kids[1])
        if self.centroid_x(kids[1]) - self.centroid_x(kids[0]) < 10:
            self.warn("main bronchi subtree centroids are less than 10 mm apart in x; sides uncertain")

    def _right(self, rmb: str) -> None:
        kids = list(self.nodes[rmb]["children"])
        if len(kids) < 2:
            self.warn(f"rmb has {len(kids)} child(ren); rul/bi not labelled")
            return
        rul, bi = self._split_pair(rmb, "rul", "bi")
        if rul is None and bi is None:
            free = [k for k in kids if k not in self.node_name]
            rul = max(free, key=lambda k: self.direction(k)[2]) if free else None
            if rul:
                others = [k for k in free if k != rul]
                self._lobe_check(rul, "RUL", "rul")
                if len(others) == 1:
                    bi = others[0]
                    if self.have_lobes and self.majority_lobe(bi) == "RUL":
                        self.warn("bi: subtree lobe majority is RUL; rul/bi may be swapped")
                else:
                    self.warn(f"rmb has {len(others) + 1} unlabelled children; bi not assigned")
        if rul:
            self.assign("rul", rul)
        if bi:
            self.assign("bi", bi)
        rul, bi = self.node_of("rul"), self.node_of("bi")
        if rul:
            self.match_segments("rul")
        if bi:
            self._bi(bi)

    def _pick_by_lobe(self, cands: list[str], lobe: str, prefer_max_y: bool | None, label: str) -> str | None:
        """Single candidate whose subtree majority is \`lobe\`; else fall back to geometry (anterior if
        prefer_max_y is False)."""
        hits = [c for c in cands if self.have_lobes and self.majority_lobe(c) == lobe]
        if len(hits) == 1:
            return hits[0]
        if prefer_max_y is None:
            return None
        if self.have_lobes:
            self.warn(f"{label}: lobe majority did not single out {lobe} ({len(hits)} candidates); used direction")
        pool = hits or cands
        ys = {c: self.direction(c)[1] for c in pool}
        return max(pool, key=ys.get) if prefer_max_y else min(pool, key=ys.get)

    def _bi(self, bi: str) -> None:
        kids = list(self.nodes[bi]["children"])
        if len(kids) < 2:
            self.warn(f"bi has {len(kids)} child(ren); rml/rll not labelled")
            return
        rml, rll = self._split_pair(bi, "rml", "rll")
        if rml is None and rll is None:
            free = [k for k in kids if k not in self.node_name]
            if len(free) < 2:
                return
            rml = self._pick_by_lobe(free, "RML", False, "rml")
            others = [k for k in free if k != rml]
            if len(others) == 1:
                rll = others[0]
            else:
                rll = self._pick_by_lobe(others, "RLL", None, "rll")
                if rll is None:
                    self._bi_trifurcation(others)
        if rml:
            self.assign("rml", rml)
            self._lobe_check(rml, "RML", "rml")
        if rll:
            self.assign("rll", rll)
            self._lobe_check(rll, "RLL", "rll")
        if self.node_of("rml"):
            self.match_segments("rml")
        if self.node_of("rll"):
            self._lower("rll", "rb6", "rll_basal", "RLL")

    def _bi_trifurcation(self, others: list[str]) -> None:
        """The bronchus intermedius gives off the RML and then two or more branches that both lie in the RLL
        (an early take-off of the superior segment bronchus): there is no single RLL bronchus node, so the
        lobar name is left off. The largest RLL subtree is the basal trunk; of the rest the most posterior is RB6."""
        # without lobe masks: whatever is left once the middle lobe bronchus is taken goes to the lower lobe
        pool = [c for c in others if not self.have_lobes or self.majority_lobe(c) == "RLL"]
        if len(pool) < 2:
            self.warn(f"bi has {len(others)} candidates for rll; not assigned")
            return
        basal = max(pool, key=lambda c: self._len[c])
        sup = max((c for c in pool if c != basal), key=lambda c: self.direction(c)[1])
        self.warn(f"bi has {len(pool)} branches in the RLL; rll left unnamed, "
                  f"{sup} named as superior segment and {basal} as basal trunk")
        self.assign("rb6", sup)
        self.assign("rll_basal", basal)
        self.match_segments("rll_basal")

    def _lower(self, lobar: str, sup: str, basal: str, lobe: str) -> None:
        """rll/lll: label the superior segment bronchus and the basal trunk, then match basal segments."""
        nid = self.node_of(lobar)
        kids = list(self.nodes[nid]["children"])
        if not kids:
            self.warn(f"{lobar} has no children; {sup} and basal segments not labelled")
            return
        s, b = self._split_pair(nid, sup, basal)
        if s is None and b is None:
            free = [k for k in kids if k not in self.node_name]
            if not free:
                return
            pool = [k for k in free if self.have_lobes and self.majority_lobe(k) == lobe] or free
            if self.have_lobes and pool is free:
                self.warn(f"{sup}: no child of {lobar} has lobe majority {lobe}; used direction only")
            s = max(pool, key=lambda k: self.direction(k)[1])
            rest = [k for k in free if k != s]
            if len(kids) == 2 and len(rest) == 1:
                b = rest[0]
            elif len(rest) >= 2:
                self.warn(f"{lobar} has {len(kids)} children; {sup} labelled, {lobar} used as the basal parent")
            elif len(kids) == 1:
                self.warn(f"{lobar} has one child; {basal} not labelled")
        if s:
            self.assign(sup, s)
        if b:
            self.assign(basal, b)
        if self.node_of(basal):
            self.match_segments(basal)
        else:
            # basal parent is the lobar bronchus itself, excluding the superior segment bronchus
            self.match_segments(basal, parent_override=nid, exclude=[self.node_of(sup)] if self.node_of(sup) else [])

    def _left(self, lmb: str) -> None:
        kids = list(self.nodes[lmb]["children"])
        if len(kids) < 2:
            self.warn(f"lmb has {len(kids)} child(ren); lul/lll not labelled")
            return
        lul, lll = self._split_pair(lmb, "lul", "lll")
        if lul is None and lll is None:
            free = [k for k in kids if k not in self.node_name]
            if len(free) < 2:
                return
            hits = [c for c in free if self.have_lobes and self.majority_lobe(c) == "LUL"]
            if len(hits) == 1:
                lul = hits[0]
            else:
                if self.have_lobes:
                    self.warn(f"lul: lobe majority did not single out LUL ({len(hits)} candidates); used the more superior branch")
                lul = max(hits or free, key=lambda k: self.direction(k)[2])
            others = [k for k in free if k != lul]
            if len(others) == 1:
                lll = others[0]
            else:
                lll = self._pick_by_lobe(others, "LLL", None, "lll")
                if lll is None:
                    self.warn(f"lmb has {len(others)} candidates for lll; not assigned")
        if lul:
            self.assign("lul", lul)
            self._lobe_check(lul, "LUL", "lul")
        if lll:
            self.assign("lll", lll)
            self._lobe_check(lll, "LLL", "lll")
        if self.node_of("lul"):
            self._lul()
        if self.node_of("lll"):
            self._lower("lll", "lb6", "lll_basal", "LLL")

    def _lul(self) -> None:
        nid = self.node_of("lul")
        kids = list(self.nodes[nid]["children"])
        if len(kids) < 2:
            self.warn(f"lul has {len(kids)} child(ren); upper division/lingula not labelled")
            return
        up, ling = self._split_pair(nid, "lul_upper", "lingula")
        if up is None and ling is None:
            free = [k for k in kids if k not in self.node_name]
            if len(free) < 2:
                return
            # lingula = most inferior (lowest z, then most anterior) direction
            ling = min(free, key=lambda k: (self.direction(k)[2], self.direction(k)[1]))
            rest = [k for k in free if k != ling]
            if len(rest) == 1:
                up = rest[0]
            else:
                self.warn(f"lul has {len(free)} children; lingula labelled, lul used as the upper-division parent")
        if ling:
            self.assign("lingula", ling)
        if up:
            self.assign("lul_upper", up)
        if self.node_of("lingula"):
            self.match_segments("lingula")
        if self.node_of("lul_upper"):
            self.match_segments("lul_upper")
        elif ling:
            self.match_segments("lul_upper", parent_override=nid, exclude=[ling])

    # ------------------------------------------------------------ segmental matching
    def match_segments(self, parent_id: str, parent_override: str | None = None, exclude: list[str] | None = None) -> None:
        pn = parent_override or self.node_of(parent_id)
        if pn is None:
            return
        # variant names (variant_of) are never matched by prototype; they are suggested by rank rules only
        segs = [n for n in self.names.values() if n["parent"] == parent_id and n["level"] == "segmental"
                and not n.get("variant_of")]
        variants = {n["variant_of"]: [] for n in self.names.values() if n.get("variant_of")}
        for n in self.names.values():
            if n.get("variant_of"):
                variants[n["variant_of"]].append(n["id"])
        # a base name already satisfied by (any of) its variant names is not matched again
        todo = [s for s in segs if s["id"] not in self.assigned
                and not any(v in self.assigned for v in variants.get(s["id"], []))]
        exclude = set(exclude or [])
        cands = [c for c in self.nodes[pn]["children"] if c not in exclude and c not in self.node_name]
        if parent_id == "lul_upper" and self._lul_split_applies(cands):
            self._lul_split(cands)
            return
        if not todo:
            return
        if parent_id in RANK_RULES and len(cands) >= max(2, len(todo)):
            self._rank_segments(parent_id, todo, cands)
            return
        expansions = 0
        while len(cands) < len(todo) and expansions < MAX_EXPANSIONS:
            expandable = [c for c in cands if self.nodes[c]["children"]]
            if not expandable:
                break
            big = max(expandable, key=lambda c: self._len[c])
            cands.remove(big)
            cands += [k for k in self.nodes[big]["children"] if k not in self.node_name]
            self.trunks.append({"parent": parent_id, "node": big})
            expansions += 1
        if parent_id == "lul_upper" and expansions and self._lul_split_applies(cands):
            self._lul_split(cands)
            return
        if len(cands) < len(todo):
            self.warn(f"{parent_id}: {len(cands)} candidate branch(es) for {len(todo)} expected segment(s)")
        if not cands:
            return
        if parent_id in BASAL_ORDER:
            self._basal_segments(parent_id, todo, cands)
            return
        protos = np.array([_unit(np.asarray(s["dir"], dtype=float)) for s in todo])
        dirs = np.array([self.direction(c) for c in cands])
        cos = dirs @ protos.T  # [cand, seg]
        rows, cols = linear_sum_assignment(-cos)
        for r, c in zip(rows, cols):
            if cos[r, c] >= MIN_COSINE:
                self.assign(todo[c]["id"], cands[r], cos[r, c], rule="prototype")
            else:
                self.warn(f"{todo[c]['id']}: best candidate {cands[r]} has cosine {cos[r, c]:.2f} < {MIN_COSINE}; not assigned")

    def _lul_split_applies(self, cands: list[str]) -> bool:
        """True when the upper division should be named as the split variant (lb1 + lb2 + lb3)."""
        if "lb1_2" in self.assigned:
            return False
        if "lb1" in self.assigned or "lb2" in self.assigned:
            return True
        return len(cands) >= (2 if "lb3" in self.assigned else 3)

    def _lul_split(self, cands: list[str]) -> None:
        free = list(cands)
        for name_id, rule, key in LUL_SPLIT_RULES:
            if name_id in self.assigned or not free:
                continue
            best = min(free, key=lambda k: key(self.initial_direction(k)))
            if self.assign(name_id, best, rule=rule):
                free.remove(best)
                if name_id in ("lb1", "lb2"):
                    self.assigned[name_id]["variant"] = LUL_SPLIT_VARIANT
        if free:
            self.warn(f"lul_upper: {len(free)} extra child branch(es) left unnamed ({', '.join(free)})")

    def _basal_segments(self, parent_id: str, todo: list[dict], cands: list[str]) -> None:
        """Name the basal segments by position around the trunk (see BASAL_ORDER). Direction = subtree centroid
        from the branch start, so siblings sharing a folded stem still separate."""
        todo_ids = {s["id"] for s in todo}
        free = list(cands)
        dirs = {c: self.direction(c) for c in free}
        n_named = len([i for i in BASAL_ORDER[parent_id] + [BASAL_MEDIAL.get(parent_id)] if i in todo_ids])
        if len(free) > n_named:
            # extra branches: the smallest subtrees (accessory / subsegmental) stay unnamed
            size = {c: len(self._sub(c)) for c in free}
            keep = sorted(free, key=lambda c: (-size[c], c))[:n_named]
            extra = [c for c in free if c not in keep]
            free = [c for c in free if c in keep]
            self.warn(f"{parent_id}: {len(extra)} extra child branch(es) left unnamed ({', '.join(extra)})")
        medial = BASAL_MEDIAL.get(parent_id)
        ordered = [i for i in BASAL_ORDER[parent_id] if i in todo_ids]
        if medial in todo_ids and free:
            if len(free) > len(ordered):
                ok = [c for c in free if dirs[c][1] <= MEDIAL_MAX_POSTERIOR] or free
                best = min(ok, key=lambda c: dirs[c][2])  # most inferior = most vertical
                if self.assign(medial, best, rule="rank:most_vertical_not_posterior"):
                    free.remove(best)
            else:
                self.warn(f"{medial}: only {len(free)} basal branch(es) for {len(ordered) + 1} segments; "
                          f"medial basal not identified (absent or arising from another segment?)")
        lat_sign = -1.0 if parent_id.startswith("r") else 1.0

        def axial(c: str) -> float:  # 0 = lateral, +90 = anterior, -90 = posterior, +-180 = medial
            d = dirs[c]
            return float(np.degrees(np.arctan2(-d[1], lat_sign * d[0])))

        free.sort(key=axial, reverse=True)  # anterior first, posterior last
        if len(free) < len(ordered):
            self.warn(f"{parent_id}: {len(free)} candidate branch(es) for {len(ordered)} segment(s); "
                      f"named in order from anterior")
        for name_id, c in zip(ordered, free):
            self.assign(name_id, c, rule="rank:around_trunk")

    def _sub(self, nid: str) -> list[str]:
        out, st = [nid], [nid]
        while st:
            x = st.pop()
            for k in self.nodes[x]["children"]:
                out.append(k)
                st.append(k)
        return out

    def _rank_segments(self, parent_id: str, todo: list[dict], cands: list[str]) -> None:
        """Name by rank among siblings (initial direction over the first 10 mm). Extra children stay unnamed."""
        free = list(cands)
        todo_ids = {s["id"] for s in todo}
        for name_id, rule, key in RANK_RULES[parent_id]:
            if name_id not in todo_ids or not free:
                continue
            best = min(free, key=lambda k: key(self.initial_direction(k)))
            if self.assign(name_id, best, rule=rule):
                free.remove(best)
        if len(free) > 0 and len(cands) > len(todo):
            self.warn(f"{parent_id}: {len(free)} extra child branch(es) left unnamed ({', '.join(free)})")

    # ------------------------------------------------------------ stem collapse
    def _stem_length(self, n: dict) -> float:
        c = np.asarray(n["centerline"], dtype=float)
        return float(np.linalg.norm(np.diff(c, axis=0), axis=1).sum())

    def _named_descendants(self, nid: str) -> list[str] | None:
        """Named nodes reached below \`nid\` through unnamed nodes (depth <= STEM_MAX_DEPTH). None if an
        artefact/cleared node is met (the stem must be kept)."""
        found: list[str] = []
        frontier = [(c, 1) for c in self.nodes[nid]["children"]]
        while frontier:
            c, d = frontier.pop(0)
            nm = self.node_name.get(c)
            if nm == ARTEFACT:
                return None
            if nm is not None:
                found.append(c)
            elif d < STEM_MAX_DEPTH:
                frontier += [(k, d + 1) for k in self.nodes[c]["children"]]
        return found

    def collapse_stems(self) -> list[dict]:
        """Merge short unnamed stems that only carry named segments into their parent. Returns the report rows."""
        collapsed: list[dict] = []
        while True:
            cands = []
            for nid, n in self.nodes.items():
                if nid == self.tree["root"] or not n["children"] or nid in self.node_name or n["parent"] is None:
                    continue
                ln = n.get("length_mm")
                ln = self._stem_length(n) if ln is None else float(ln)
                if ln >= STEM_COLLAPSE_MM:
                    continue
                named = self._named_descendants(nid)
                if named is None or len(named) < 2:
                    continue
                cands.append((ln, nid, named))
            if not cands:
                break
            ln, nid, named = min(cands, key=lambda t: (t[0], t[1]))
            self._merge_into_parent(nid)
            collapsed.append({"id": nid, "length_mm": round(ln, 1), "parent": self.nodes[nid]["parent"],
                              "named_descendants": named})
            del self.nodes[nid]
        if collapsed:
            self.tree["nodes"][:] = [n for n in self.tree["nodes"] if n["id"] in self.nodes]
            self.trunks = [t for t in self.trunks if t["node"] in self.nodes]
        return collapsed

    def _merge_into_parent(self, nid: str) -> None:
        """The stem's children move up to its parent. Where the stem is the parent's only child, the parent
        grows by the stem; where it has siblings, each of the stem's children grows backwards by the stem
        instead, so every child still starts at its parent's end (the viewers turn into a child only at the
        end of its parent; a sibling left part-way along a grown parent could not be entered)."""
        stem = self.nodes[nid]
        par = self.nodes[stem["parent"]]
        if len(par["children"]) == 1:
            self._grow_forward(par, stem)
        else:
            for c in stem["children"]:
                self._grow_backward(self.nodes[c], stem)
        i = par["children"].index(nid)
        par["children"][i:i + 1] = stem["children"]
        stack = list(stem["children"])
        for c in stem["children"]:
            self.nodes[c]["parent"] = par["id"]
        while stack:
            c = stack.pop()
            self.nodes[c]["generation"] -= 1
            stack.extend(self.nodes[c]["children"])

    def _join(self, first: dict, second: dict) -> tuple[list, list | None, float | None]:
        """Centreline, radii and length of \`first\` followed by \`second\` (junction point not duplicated)."""
        fc, sc = first["centerline"], second["centerline"]
        gap = float(np.linalg.norm(np.asarray(sc[0], dtype=float) - np.asarray(fc[-1], dtype=float)))
        drop = 1 if gap < 0.5 else 0
        cl = fc + sc[drop:]
        radii = None
        if "radius_mm" in first and "radius_mm" in second and len(first["radius_mm"]) == len(fc) and len(second["radius_mm"]) == len(sc):
            radii = list(first["radius_mm"]) + list(second["radius_mm"][drop:])
        length = None
        if "length_mm" in first or "length_mm" in second:
            fl = first.get("length_mm", self._stem_length(first))
            sl = second.get("length_mm", self._stem_length(second))
            length = round(float(fl) + float(sl) + (gap if not drop else 0.0), 3)
        return cl, radii, length

    def _grow_forward(self, par: dict, stem: dict) -> None:
        cl, radii, length = self._join(par, stem)
        self._set_geometry(par, cl, radii, length)

    def _grow_backward(self, child: dict, stem: dict) -> None:
        cl, radii, length = self._join(stem, child)
        self._set_geometry(child, cl, radii, length)

    @staticmethod
    def _set_geometry(n: dict, cl: list, radii: list | None, length: float | None) -> None:
        n["centerline"] = cl
        if radii is not None:
            n["radius_mm"] = radii
        else:
            n.pop("radius_mm", None)
        if length is not None:
            n["length_mm"] = length

    def join_junctions(self) -> list[dict]:
        """A child that starts a little way short of its parent's end (up to JOIN_MAX_MM: e.g. a lobar
        trifurcation from the tree stage's short-stem collapse) gets the parent's end point put in front of
        its centreline, so every child leaves its parent's end (what the viewers need to enter it). Larger
        gaps are left alone and reported by junction_gaps as a warning."""
        joined: list[dict] = []
        for n in self.tree["nodes"]:
            if n["parent"] is None or not n["centerline"]:
                continue
            par = self.nodes[n["parent"]]
            end, start = np.asarray(par["centerline"][-1], dtype=float), np.asarray(n["centerline"][0], dtype=float)
            gap = float(np.linalg.norm(start - end))
            if gap <= JUNCTION_TOL_MM or gap > JOIN_MAX_MM:
                continue
            n["centerline"] = [list(map(float, end))] + list(n["centerline"])
            if "radius_mm" in n and len(n["radius_mm"]) == len(n["centerline"]) - 1:
                n["radius_mm"] = [n["radius_mm"][0]] + list(n["radius_mm"])
            if "length_mm" in n:
                n["length_mm"] = round(float(n["length_mm"]) + gap, 3)
            joined.append({"node": n["id"], "parent": par["id"], "gap_mm": round(gap, 1)})
        return joined

    # ------------------------------------------------------------ output
    def apply(self) -> None:
        for n in self.tree["nodes"]:
            n.pop("label", None)
        for name_id, a in self.assigned.items():
            self.nodes[a["node"]]["label"] = {
                "name": a["name"], "segment": a["segment"], "status": a["status"], "variant": a["variant"],
            }

    def report(self) -> dict:
        # variant names (variant_of) are not counted themselves: the base name is present when it is assigned
        # or when all of its variant names are (lb1 + lb2 satisfy lb1_2)
        seg_ids = [n["id"] for n in self.names.values() if n["level"] == "segmental" and not n.get("variant_of")]
        by_base: dict[str, list[str]] = {}
        for n in self.names.values():
            if n.get("variant_of"):
                by_base.setdefault(n["variant_of"], []).append(n["id"])

        def group(i: str) -> list[str]:
            if i in self.assigned:
                return [i]
            vs = by_base.get(i, [])
            return vs if vs and all(v in self.assigned for v in vs) else []

        present = [i for i in seg_ids if group(i)]
        status_of = {i: ("verified" if all(self.assigned[g]["status"] == "verified" for g in group(i)) else "suggested")
                     for i in present}
        assignments = {
            k: {"node": v["node"], "generation": self.nodes[v["node"]]["generation"], "status": v["status"],
                "cosine": v["cosine"], "rule": self.rules.get(k, "verified" if v["status"] == "verified" else None)}
            for k, v in self.assigned.items()
        }
        return {
            "assignments": assignments,
            "artefacts": self.artefacts,
            "cleared": self.cleared,
            "unlabelled_trunks": self.trunks,
            "stems_collapsed": self.stems_collapsed,
            "junctions_joined": self.junctions_joined,
            "nodes_total": len(self.nodes),
            "nodes_labelled": len(self.assigned),
            "nodes_unlabelled": len(self.nodes) - len(self.assigned),
            "checklist": {
                "segmental_total": len(seg_ids),
                "segmental_present": len(present),
                "suggested": sum(1 for i in present if status_of[i] == "suggested"),
                "verified": sum(1 for i in present if status_of[i] == "verified"),
                "missing": [i for i in seg_ids if i not in present],
            },
            "warnings": self.warnings,
        }


def label_tree(tree: dict, human: list[dict] | None = None) -> dict:
    """Add label fields to \`tree\` in place; returns the report body."""
    lab = Labeller(tree, load_anatomy(), human)
    lab.run()
    lab.stems_collapsed = lab.collapse_stems()
    lab.junctions_joined = lab.join_junctions()
    lab.apply()
    return lab.report()


def run_label(case_id: str, work: Path | None = None, labels_path: Path | None = None) -> dict:
    t0 = time.perf_counter()
    work = Path(work) if work else paths.work_dir(case_id)
    tree_path = work / "tree.json"
    if not tree_path.exists():
        raise FileNotFoundError(f"missing input: {tree_path}")
    labels_path = Path(labels_path) if labels_path else work / "labels.json"
    human, labels_used = [], None
    if labels_path.exists():
        human = json.loads(labels_path.read_text(encoding="utf-8")).get("labels", [])
        labels_used = str(labels_path)
    tree = json.loads(tree_path.read_text(encoding="utf-8"))
    body = label_tree(tree, human)
    errors = validate_tree(tree)
    if errors:
        raise ValueError(f"labelled tree is invalid: {errors[:5]}")
    tree_path.write_text(json.dumps(tree, indent=2), encoding="utf-8")
    report = {
        "stage": "label",
        "case_id": case_id,
        "inputs": {"tree": str(tree_path), "labels": labels_used},
        "human_entries": len(human),
        **body,
        "timings_s": {"total": round(time.perf_counter() - t0, 3)},
    }
    gaps = junction_gaps(tree)
    report["junction_gaps"] = gaps
    if gaps:
        msg = f"{len(gaps)} branch(es) do not start at their parent's end (the scope cannot enter them): " + ", ".join(
            f"{g['node']} ({g['gap_mm']} mm)" for g in gaps[:10])
        report.setdefault("warnings", []).append(msg)
        print(f"warning: {msg}")
    print(f"{case_id}: collapsed {len(report['stems_collapsed'])} short unnamed stem(s), joined {len(report['junctions_joined'])} junction(s)")
    (work / "label_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report
`,x=`"""tree stage: binary airway mask (NIfTI) -> tree.json (structure only, no naming) + tree_report.json.

Pipeline: largest 26-connected component -> fill holes -> EDT radius -> 3D skeleton -> voxel graph
(junction clusters, traced branches) -> break cycles -> root at the most superior endpoint ->
prune spurs -> merge pass-through nodes -> collapse very short internal branches (trifurcations)
-> resample, sample radius, optional lobe, write.
"""

from __future__ import annotations

import itertools
import json
import time
from dataclasses import asdict, dataclass, field
from pathlib import Path

import nibabel as nib
import numpy as np
from scipy import ndimage as ndi
from skimage.morphology import skeletonize

from bronchmap import paths
from bronchmap.schema import validate_tree

# TotalSegmentator v2 \`total\` task IDs. MUST be checked against the real TotalSegmentator output.
DEFAULT_LOBE_MAP = {10: "LUL", 11: "LLL", 12: "RUL", 13: "RML", 14: "RLL"}
OFFSETS = [o for o in itertools.product((-1, 0, 1), repeat=3) if o != (0, 0, 0)]


@dataclass
class TreeParams:
    min_spur_mm: float = 4.0
    spur_radius_factor: float = 1.5  # spur threshold = max(min_spur_mm, factor * parent mean radius)
    merge_mm: float = 2.5  # internal branches shorter than this collapse into their parent
    # Near the lobar level a short shared stem (e.g. a 5 mm RB2+RB3 trunk) reads clinically as a trifurcation:
    # internal branches of generation <= lobar_merge_max_gen shorter than this also collapse.
    lobar_merge_mm: float = 6.0
    lobar_merge_max_gen: int = 3
    # Strongly anisotropic masks (e.g. a 0.29 x 0.29 x 3 mm screenshot stack) are resampled to this isotropic
    # spacing first: thinning works in voxel space, and 3 mm steps leave staircase bumps that read as side branches.
    max_anisotropy: float = 2.0
    iso_mm: float = 0.75
    top_stub_mm: float = 20.0  # leaf stubs at the cranial end of the trachea shorter than max(this, 3 r) are dropped
    smooth_window: int = 5  # moving-average window (voxels) on traced paths
    resample_mm: float = 1.0  # centerline output step


class Branch:
    """One skeleton edge, oriented proximal -> distal; path is in (cropped) voxel index space."""

    def __init__(self, path: np.ndarray, parent: Branch | None):
        self.path = path
        self.parent = parent
        self.children: list[Branch] = []


def parse_lobe_map(text: str) -> dict[int, str]:
    """'10=LUL,11=LLL' -> {10: 'LUL', 11: 'LLL'}."""
    out = {}
    for part in text.split(","):
        k, v = part.split("=")
        v = v.strip().upper()
        if v not in {"RUL", "RML", "RLL", "LUL", "LLL"}:
            raise ValueError(f"unknown lobe {v!r}")
        out[int(k)] = v
    return out


# ---------------------------------------------------------------- graph from skeleton


def _build_graph(skel: np.ndarray):
    """Return (node_positions, edges[(u, v, path)], stats). Positions/paths are float voxel indices."""
    coords = np.argwhere(skel)
    n = len(coords)
    index = {tuple(c): i for i, c in enumerate(coords)}
    nbrs = []
    for x, y, z in coords:
        nbrs.append([j for dx, dy, dz in OFFSETS if (j := index.get((x + dx, y + dy, z + dz))) is not None])
    deg = np.array([len(a) for a in nbrs])
    is_j = deg > 2

    jl = np.full(n, -1)
    members: list[list[int]] = []
    for i in np.flatnonzero(is_j):
        if jl[i] >= 0:
            continue
        k = len(members)
        jl[i] = k
        group, stack = [], [i]
        while stack:
            u = stack.pop()
            group.append(u)
            for v in nbrs[u]:
                if is_j[v] and jl[v] < 0:
                    jl[v] = k
                    stack.append(v)
        members.append(group)
    node_pos = [coords[g].mean(axis=0) for g in members]

    def jn(v):
        return sorted({int(jl[w]) for w in nbrs[v] if is_j[w]})

    visited = np.zeros(n, bool)
    edges = []
    self_loops = 0
    for s in np.flatnonzero((deg >= 1) & ~is_j):
        if visited[s]:
            continue
        comp, stack = [], [s]
        visited[s] = True
        while stack:
            u = stack.pop()
            comp.append(u)
            for v in nbrs[u]:
                if not is_j[v] and not visited[v]:
                    visited[v] = True
                    stack.append(v)
        cset = set(comp)
        ends = [u for u in comp if sum(1 for v in nbrs[u] if v in cset) <= 1]
        if not ends:
            continue  # closed ring of degree-2 voxels, no junction attached
        order, prev, cur = [ends[0]], -1, ends[0]
        while True:
            nxt = [v for v in nbrs[cur] if v in cset and v != prev]
            if not nxt:
                break
            prev, cur = cur, nxt[0]
            order.append(cur)
        pts = coords[order].astype(float)
        if len(order) == 1:
            js = jn(order[0])
            if deg[order[0]] == 1 and len(js) == 1:
                ls, le = js[0], None
            elif deg[order[0]] == 2 and len(js) == 2:
                ls, le = js
            else:
                self_loops += deg[order[0]] == 2
                continue
        else:
            js, je = jn(order[0]), jn(order[-1])
            ls = js[0] if js else None
            le = je[0] if je else None
        path_parts = []
        if ls is None:
            node_pos.append(pts[0].copy())
            ls = len(node_pos) - 1
        else:
            path_parts.append(node_pos[ls][None])
        path_parts.append(pts)
        if le is None:
            node_pos.append(pts[-1].copy())
            le = len(node_pos) - 1
        else:
            path_parts.append(node_pos[le][None])
        if ls == le:
            self_loops += 1
            continue
        edges.append((ls, le, np.vstack(path_parts)))
    stats = {
        "skeleton_voxels": int(n),
        "junction_voxels": int(is_j.sum()),
        "junction_clusters": len(members),
        "endpoints": int((deg == 1).sum()),
        "self_loops_dropped": int(self_loops),
    }
    return node_pos, edges, stats


def _break_cycles(n_nodes: int, edges, weight_of):
    """Keep a maximum-weight spanning forest; every edge that closes a cycle (the lightest in it) is dropped.

    The weight is the edge's lumen volume (length x mean radius^2, see build_tree), not its length: a thin tube
    along the airway wall that rejoins it (seen in AeroPath expert masks) is longer than the wide stretch of
    trachea between its ends, and keeping by length swapped the trachea for the detour (scope left the airway).
    """
    parent = list(range(n_nodes))

    def find(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a

    keep, dropped = [], 0
    for e in sorted(edges, key=lambda e: -weight_of(e[2])):
        ra, rb = find(e[0]), find(e[1])
        if ra == rb:
            dropped += 1
        else:
            parent[ra] = rb
            keep.append(e)
    return keep, dropped


# ---------------------------------------------------------------- tree editing


def _all_branches(root: Branch):
    out, stack = [], [root]
    while stack:
        b = stack.pop()
        out.append(b)
        stack.extend(b.children)
    return out


def _merge_pass_through(root: Branch) -> int:
    merged = 0
    changed = True
    while changed:
        changed = False
        for b in _all_branches(root):
            if len(b.children) == 1:
                c = b.children[0]
                b.path = np.vstack([b.path, c.path[1:]])
                b.children = c.children
                for g in b.children:
                    g.parent = b
                merged += 1
                changed = True
                break
    return merged


def _resample_isotropic(mask: np.ndarray, aff: np.ndarray, spacing: np.ndarray, iso_mm: float):
    """Resample a binary mask to iso_mm voxels (linear interpolation, threshold 0.5); returns (mask, affine, info).
    Voxel centres: old index = (new + 0.5) / f - 0.5 with f = old spacing / new spacing (scipy grid_mode)."""
    f = spacing / iso_mm
    m = np.pad(mask, 1).astype(np.float32)
    out = ndi.zoom(m, f, order=1, grid_mode=True, mode="grid-constant") >= 0.5
    lin = aff[:3, :3]
    # the pad shifted old indices by 1
    origin = aff[:3, 3] + lin @ (0.5 / f - 0.5 - 1.0)
    new = np.eye(4)
    new[:3, :3] = lin / f
    new[:3, 3] = origin
    info = {"from_mm": [round(float(v), 4) for v in spacing], "to_mm": iso_mm, "shape": [int(v) for v in out.shape]}
    return out, new, info


def _prune_spurs(root: Branch, length_of, radius_of, p: TreeParams) -> int:
    removed = 0
    while True:
        doomed = []
        for b in _all_branches(root):
            if b is root or b.children:
                continue
            thr = max(p.min_spur_mm, p.spur_radius_factor * radius_of(b.parent.path))
            if length_of(b.path) < thr:
                doomed.append(b)
        if not doomed:
            return removed
        for b in doomed:
            b.parent.children.remove(b)
        removed += len(doomed)
        _merge_pass_through(root)


def _trim_tracheal_top(root: Branch, length_of, max_mm: float) -> int:
    """The segmented trachea flares at its cranial end (larynx/cricoid), and the skeleton there gives
    short leaf stubs next to the real trunk. While the root has one child with a subtree and only short
    leaves beside it, drop the leaves and merge, so the trachea runs down to the carina."""
    trimmed = 0
    while True:
        kids = root.children
        trunks = [c for c in kids if c.children]
        stubs = [c for c in kids if not c.children and length_of(c.path) < max_mm]
        if len(trunks) != 1 or not stubs or len(trunks) + len(stubs) != len(kids):
            return trimmed
        for s in stubs:
            kids.remove(s)
        trimmed += len(stubs)
        _merge_pass_through(root)


def _depth(b: Branch) -> int:
    d = 0
    while b.parent is not None:
        b, d = b.parent, d + 1
    return d


def _collapse_short(root: Branch, length_of, merge_mm: float, lobar_mm: float = 0.0, lobar_max_gen: int = -1) -> int:
    def too_short(b: Branch) -> bool:
        if length_of(b.path) < merge_mm:
            return True
        # the lobar rule uses the straight end-to-end distance: the raw voxel path zigzags and reads longer
        chord = length_of(np.stack([b.path[0], b.path[-1]]))  # paths are in voxels here; length_of gives mm
        return chord < lobar_mm and _depth(b) <= lobar_max_gen

    collapsed = 0
    while True:
        cands = [b for b in _all_branches(root) if b is not root and b.children and too_short(b)]
        if not cands:
            return collapsed
        b = min(cands, key=lambda b: length_of(b.path))
        mid = (b.path[0] + b.path[-1]) / 2
        par = b.parent
        par.path = np.vstack([par.path, mid[None]])
        idx = par.children.index(b)
        par.children[idx : idx + 1] = b.children
        for c in b.children:
            c.parent = par
            c.path = np.vstack([mid[None], c.path])
        collapsed += 1


def _extend_tip(path: np.ndarray, filled: np.ndarray, edt: np.ndarray, lin: np.ndarray):
    """Thinning stops about one radius short of a flat or cut end: walk the tip on along its direction
    until the lumen ends. Returns (path, 1 if extended else 0)."""
    if len(path) < 2:
        return path, 0
    k = min(len(path) - 1, 6)
    d = (path[-1] - path[-k - 1]) @ lin.T
    norm = np.linalg.norm(d)
    if norm == 0:
        return path, 0
    d /= norm
    inv = np.linalg.inv(lin)
    r0 = float(ndi.map_coordinates(edt, path[-1][:, None], order=1)[0])
    limit = 2.0 * r0 + 2.0
    pos_mm = path[-1] @ lin.T
    last, step, walked = path[-1], 0.25, 0.0
    while walked < limit:
        walked += step
        cand = (pos_mm + d * walked) @ inv.T
        if ndi.map_coordinates(filled.astype(np.float32), cand[:, None], order=1)[0] < 0.5:
            break
        last = cand
    if walked == step:
        return path, 0
    return np.vstack([path, last[None]]), 1


def _smooth(path: np.ndarray, w: int) -> np.ndarray:
    if len(path) < 3 or w < 3:
        return path
    k = w // 2
    padded = np.pad(path, ((k, k), (0, 0)), mode="edge")
    ker = np.ones(w) / w
    sm = np.stack([np.convolve(padded[:, d], ker, mode="valid") for d in range(3)], axis=1)
    sm[0], sm[-1] = path[0], path[-1]
    return sm


# ---------------------------------------------------------------- main entry


def build_tree(
    mask_path: Path,
    case_id: str,
    lobes_path: Path | None = None,
    params: TreeParams | None = None,
    lobe_map: dict[int, str] | None = None,
) -> tuple[dict, dict]:
    """Return (tree, report). Raises ValueError if the result does not validate."""
    p = params or TreeParams()
    lobe_map = lobe_map or DEFAULT_LOBE_MAP
    timings: dict[str, float] = {}
    warnings: list[str] = []
    t0 = time.perf_counter()

    def tick(name, t_start):
        timings[name] = round(time.perf_counter() - t_start, 3)
        return time.perf_counter()

    t = time.perf_counter()
    img = nib.load(str(mask_path))
    data = np.asanyarray(img.dataobj)
    if data.ndim == 4 and data.shape[3] == 1:
        data = data[..., 0]
    if data.ndim != 3:
        raise ValueError(f"mask must be 3D, got shape {data.shape}")
    aff = np.asarray(img.affine, dtype=float)
    lin = aff[:3, :3]
    spacing = np.linalg.norm(lin, axis=0)
    cosines = lin / spacing
    if not np.allclose(cosines.T @ cosines, np.eye(3), atol=1e-3):
        warnings.append("affine has shear/non-orthogonal axes; spacing from column norms is approximate")
    elif not np.allclose(np.abs(cosines).max(axis=0), 1.0, atol=1e-3):
        warnings.append("affine is oblique; EDT/skeleton work in voxel space with column-norm spacing")
    mask = data > 0
    voxels_in = int(mask.sum())
    if voxels_in == 0:
        raise ValueError("mask is empty")
    resampled = None
    if spacing.max() / spacing.min() > p.max_anisotropy:
        mask, aff, resampled = _resample_isotropic(mask, aff, spacing, p.iso_mm)
        lin = aff[:3, :3]
        spacing = np.linalg.norm(lin, axis=0)
        warnings.append(f"anisotropic voxels {resampled['from_mm']} mm: mask resampled to {p.iso_mm} mm isotropic "
                        f"(linear interpolation, threshold 0.5) before the skeleton")
    t = tick("load", t)

    lab, ncomp = ndi.label(mask, structure=np.ones((3, 3, 3)))
    sizes = np.bincount(lab.ravel())[1:]
    keep = int(np.argmax(sizes)) + 1
    sl = ndi.find_objects(lab)[keep - 1]
    comp = np.pad(lab[sl] == keep, 1)
    offset = np.array([s.start - 1 for s in sl], dtype=float)
    del lab
    filled = ndi.binary_fill_holes(comp)
    holes_filled = int(filled.sum() - comp.sum())
    if ncomp > 1:
        warnings.append(f"{ncomp - 1} smaller component(s) dropped ({int(sizes.sum() - sizes.max())} voxels)")
    t = tick("component_fill", t)

    edt = ndi.distance_transform_edt(filled, sampling=spacing)
    t = tick("edt", t)

    skel = skeletonize(filled).astype(bool)
    t = tick("skeleton", t)

    def length_of(path):
        return float(np.linalg.norm(np.diff(path @ lin.T, axis=0), axis=1).sum())

    def radius_of(path):
        return float(ndi.map_coordinates(edt, path.T, order=1).mean())

    def to_lps(ijk):
        ras = (np.asarray(ijk) + offset) @ lin.T + aff[:3, 3]
        return ras * np.array([-1.0, -1.0, 1.0])

    node_pos, edges, gstats = _build_graph(skel)
    n_edges_raw = len(edges)
    edges, cycles_broken = _break_cycles(len(node_pos), edges, lambda path: length_of(path) * radius_of(path) ** 2)
    cycles_broken += gstats["self_loops_dropped"]
    t = tick("graph", t)

    adj: dict[int, list[int]] = {}
    for ei, (u, v, _) in enumerate(edges):
        adj.setdefault(u, []).append(ei)
        adj.setdefault(v, []).append(ei)
    leaves = [nd for nd, es in adj.items() if len(es) == 1]
    if not leaves:
        raise ValueError("skeleton has no endpoints; cannot find a root")
    root_node = max(leaves, key=lambda nd: to_lps(node_pos[nd])[2])

    root, stack, seen_edges = None, [(root_node, None, None)], set()
    while stack:
        node, via, parent = stack.pop()
        for ei in adj[node]:
            if ei == via or ei in seen_edges:
                continue
            seen_edges.add(ei)
            u, v, path = edges[ei]
            other, oriented = (v, path) if u == node else (u, path[::-1])
            b = Branch(oriented, parent)
            if parent is None:
                root = b
            else:
                parent.children.append(b)
            stack.append((other, ei, b))
    if len(seen_edges) < len(edges):
        warnings.append(f"{len(edges) - len(seen_edges)} skeleton edge(s) disconnected from the root were dropped")
    if root is None:
        raise ValueError("no branches found")
    n_branches_graph = len(_all_branches(root))

    spurs = _prune_spurs(root, length_of, radius_of, p)
    top_trimmed = _trim_tracheal_top(root, length_of, max(p.top_stub_mm, 3.0 * radius_of(root.path)))
    merged_pt = _merge_pass_through(root)
    collapsed = _collapse_short(root, length_of, p.merge_mm, p.lobar_merge_mm, p.lobar_merge_max_gen)
    ext = 0
    for b in _all_branches(root):
        if not b.children:
            b.path, e = _extend_tip(b.path, filled, edt, lin)
            ext += e
    root.path, e = _extend_tip(root.path[::-1], filled, edt, lin)
    root.path = root.path[::-1]
    ext += e
    t = tick("tree", t)

    # BFS order, ids, generations
    order, gens, queue = [], {}, [(root, 0)]
    while queue:
        b, g = queue.pop(0)
        order.append(b)
        gens[id(b)] = g
        queue.extend((c, g + 1) for c in b.children)
    ids = {id(b): f"b{i}" for i, b in enumerate(order)}

    lobe_img = lobe_data = lobe_inv = None
    assumptions = [
        "affine taken from the NIfTI file; spacing_mm = column norms of the affine (array axes i, j, k = x, y, z)",
        "NIfTI world space assumed RAS+; converted to LPS by negating x and y",
        "skeleton computed in voxel index space (anisotropy ignored by the thinning); EDT uses true spacing",
    ]
    if lobes_path is not None:
        lobe_img = nib.load(str(lobes_path))
        lobe_data = np.asanyarray(lobe_img.dataobj)
        lobe_inv = np.linalg.inv(np.asarray(lobe_img.affine, dtype=float))
        assumptions.append(
            "lobe label IDs (default TotalSegmentator v2 total: 10=LUL 11=LLL 12=RUL 13=RML 14=RLL) "
            f"mapped as {lobe_map}; check against the real TotalSegmentator output"
        )

    def lobe_for(lps_pts):
        ras = lps_pts * np.array([-1.0, -1.0, 1.0])
        ijk = np.rint(ras @ lobe_inv[:3, :3].T + lobe_inv[:3, 3]).astype(int)
        ok = np.all((ijk >= 0) & (ijk < lobe_data.shape[:3]), axis=1)
        vals = lobe_data[tuple(ijk[ok].T)]
        names = [lobe_map[int(v)] for v in vals if int(v) in lobe_map]
        if not names:
            return None
        vals_, counts = np.unique(names, return_counts=True)
        return str(vals_[np.argmax(counts)])

    nodes, lobeless = [], 0
    for b in order:
        g = gens[id(b)]
        path = _smooth(b.path, p.smooth_window)
        mm = path @ lin.T
        arc = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(mm, axis=0), axis=1))])
        total = float(arc[-1])
        m = max(2, int(round(total / p.resample_mm)) + 1)
        s = np.linspace(0, total, m)
        if total > 0:
            ijk = np.stack([np.interp(s, arc, path[:, d]) for d in range(3)], axis=1)
        else:
            ijk = np.repeat(path[:1], m, axis=0)
        radii = ndi.map_coordinates(edt, ijk.T, order=1)
        lps = to_lps(ijk)
        node = {
            "id": ids[id(b)],
            "parent": ids[id(b.parent)] if b.parent else None,
            "children": [ids[id(c)] for c in b.children],
            "generation": g,
            "centerline": np.round(lps, 3).tolist(),
            "radius_mm": np.round(radii, 3).tolist(),
            "length_mm": round(total, 3),
        }
        if lobe_data is not None:
            if g >= 2:
                node["lobe"] = lobe_for(lps[len(lps) // 2 :])
                lobeless += node["lobe"] is None
            else:
                node["lobe"] = None
        nodes.append(node)
    if lobeless:
        warnings.append(f"{lobeless} branch(es) with generation >= 2 had no lobe label under their distal half")
    if len(nodes[0]["children"]) == 0:
        warnings.append("root branch has no children; tree is a single tube")
    t = tick("assemble", t)

    tree = {
        "schema_version": "0.1",
        "case_id": case_id,
        "coordinate_system": {
            "frame": "LPS",
            "units": "mm",
            "spacing_mm": [round(float(x), 6) for x in spacing],
            "assumptions": assumptions,
        },
        "root": "b0",
        "nodes": nodes,
    }
    errors = validate_tree(tree)
    if errors:
        raise ValueError(f"generated tree is invalid: {errors[:5]}")

    per_gen: dict[int, int] = {}
    for nd in nodes:
        per_gen[nd["generation"]] = per_gen.get(nd["generation"], 0) + 1
    timings["total"] = round(time.perf_counter() - t0, 3)
    report = {
        "stage": "tree",
        "case_id": case_id,
        "inputs": {"mask": str(mask_path), "lobes": str(lobes_path) if lobes_path else None},
        "spacing_mm": [float(x) for x in spacing],
        "volume_shape": [int(x) for x in data.shape],
        "resampled_isotropic": resampled,
        "voxels": {
            "mask_in": voxels_in,
            "component_kept": int(sizes.max()),
            "component_dropped": int(sizes.sum() - sizes.max()),
            "components_total": int(ncomp),
            "holes_filled": holes_filled,
        },
        "component_sizes_top10": sorted((int(x) for x in sizes), reverse=True)[:10],
        "skeleton": {**gstats, "edges_raw": n_edges_raw, "cycles_broken": int(cycles_broken)},
        "tree": {
            "branches_before_pruning": n_branches_graph,
            "spurs_pruned": int(spurs),
            "tracheal_top_stubs_trimmed": int(top_trimmed),
            "pass_through_merged": int(merged_pt),
            "short_internal_collapsed": int(collapsed),
            "tips_extended": int(ext),
            "branches_out": len(nodes),
            "max_generation": max(per_gen),
            "branches_per_generation": {str(k): v for k, v in sorted(per_gen.items())},
            "max_children": max(len(nd["children"]) for nd in nodes),
        },
        "parameters": asdict(p),
        "lobe_map": {str(k): v for k, v in lobe_map.items()} if lobes_path else None,
        "timings_s": timings,
        "assumptions": assumptions,
        "warnings": warnings,
    }
    return tree, report


def run_tree(
    mask_path: Path,
    out_path: Path,
    case_id: str,
    lobes_path: Path | None = None,
    params: TreeParams | None = None,
    lobe_map: dict[int, str] | None = None,
) -> dict:
    """Build and write tree.json plus tree_report.json next to it; returns the report."""
    tree, report = build_tree(mask_path, case_id, lobes_path, params, lobe_map)
    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    out_path.write_text(json.dumps(tree, indent=2), encoding="utf-8")
    report["outputs"] = {"tree": str(out_path)}
    (out_path.parent / "tree_report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")
    return report


def default_case_paths(case_id: str) -> tuple[Path, Path | None, Path]:
    d = paths.work_dir(case_id)
    lobes = d / "lobes.nii.gz"
    return d / "airways.nii.gz", (lobes if lobes.exists() else None), d / "tree.json"
`,S=`"""volume stage (Mapper M2): ordered slices -> ct.nii.gz with spacing (approximate HU).\r
\r
Slice positions come from OCR of the viewer overlay when there is one (a small template-matching reader, see\r
_ocr.py), otherwise from an assumed z-spacing. In-plane scale comes from a detected scale bar, else from a\r
field of view in mm. HU is approximated by inverting the display window; clipped pixels are reported.\r
Affine: LPS-correct (screen right = patient left, screen top = anterior, slices head -> foot so z decreases\r
with slice index), stored as a RAS NIfTI affine.\r
"""\r
\r
from __future__ import annotations\r
\r
import json\r
import time\r
from pathlib import Path\r
\r
import cv2\r
import nibabel as nib\r
import numpy as np\r
\r
from bronchmap import paths\r
from bronchmap.stages import _ocr\r
\r
DEFAULT_WINDOW = (-600.0, 1500.0)\r
TRACHEA_TYPICAL_MM = 18.5  # adult tracheal lumen ~15-22 mm\r
TRACHEA_RANGE_MM = (15.0, 22.0)\r
\r
\r
# ---------------------------------------------------------------- slice positions\r
\r
\r
def resolve_positions(locs: list[float | None], idxs: list[int | None] | None = None) -> dict:\r
    """Clean OCR'd slice locations: repair isolated misreads, find doubled and missing slices, fit the spacing.\r
\r
    Returns {"dz": signed mm per grid step, "grid": grid index per input slice (None = dropped doubled slice),\r
    "loc": cleaned locations, "repaired": [...], "doubled": [...], "gaps": [(after_input_index, n_missing)],\r
    "warnings": [...]}.\r
    """\r
    n = len(locs)\r
    warnings: list[str] = []\r
    loc = [None if v is None else float(v) for v in locs]\r
    valid = [i for i, v in enumerate(loc) if v is not None]\r
    if len(valid) < 2:\r
        raise ValueError("fewer than two readable slice locations")\r
    d = np.array([loc[j] - loc[i] for i, j in zip(valid[:-1], valid[1:]) if j - i == 1])\r
    if len(d) == 0:\r
        raise ValueError("no adjacent readable slice locations")\r
    dz0 = float(np.median(d))\r
    if abs(dz0) < 1e-6:\r
        raise ValueError("slice locations do not change")\r
    repaired: list[int] = []\r
    # repair isolated misreads / unreadable values: neighbours agree with each other (~2 steps apart), the value does not\r
    for _ in range(2):\r
        for i in range(1, n - 1):\r
            a, b = loc[i - 1], loc[i + 1]\r
            if a is None or b is None:\r
                continue\r
            if abs((b - a) - 2 * dz0) > 0.6 * abs(dz0):\r
                continue\r
            mid = (a + b) / 2\r
            if loc[i] is None or abs(loc[i] - mid) > 0.6 * abs(dz0):\r
                loc[i] = mid\r
                repaired.append(i)\r
    # ends and any remaining gaps of unreadable values: extrapolate from one neighbour\r
    for i in range(n):\r
        if loc[i] is None:\r
            for j, sgn in ((i - 1, 1), (i + 1, -1)):\r
                if 0 <= j < n and loc[j] is not None:\r
                    loc[i] = loc[j] + sgn * dz0\r
                    repaired.append(i)\r
                    break\r
    if any(v is None for v in loc):\r
        raise ValueError("could not recover slice locations")\r
    steps = [(loc[i] - loc[i - 1]) / dz0 for i in range(1, n)]\r
    grid: list[int | None] = [0]\r
    doubled: list[int] = []\r
    gaps: list[tuple[int, int]] = []\r
    cur = 0\r
    for i, r in enumerate(steps, start=1):\r
        k = int(round(r))\r
        if k <= 0:\r
            if r < -0.5:\r
                warnings.append(f"slice {i}: location moves backwards ({loc[i] - loc[i - 1]:+.2f} mm)")\r
            doubled.append(i)\r
            grid.append(None)\r
            continue\r
        if k > 1:\r
            gaps.append((i - 1, k - 1))\r
        cur += k\r
        grid.append(cur)\r
    used = [(g, loc[i]) for i, g in enumerate(grid) if g is not None]\r
    gx = np.array([u[0] for u in used], float)\r
    gy = np.array([u[1] for u in used], float)\r
    dz = float(np.polyfit(gx, gy, 1)[0]) if len(used) > 2 else dz0\r
    if idxs is not None and all(v is not None for v in idxs) and n > 1:\r
        sgn = 1 if idxs[-1] >= idxs[0] else -1\r
        pairs = [(i, i - 1) for i in range(1, n) if grid[i] is not None and grid[i - 1] is not None]\r
        mism = sum(1 for i, j in pairs if idxs[i] - idxs[j] != sgn * (grid[i] - grid[j]))\r
        if mism > max(2, 0.02 * n):\r
            warnings.append(f"image numbers and locations disagree on {mism} step(s)")\r
    return {"dz": dz, "grid": grid, "loc": loc, "repaired": sorted(set(repaired)), "doubled": doubled, "gaps": gaps, "warnings": warnings}\r
\r
\r
# ---------------------------------------------------------------- image scale sanity (trachea)\r
\r
\r
def estimate_trachea_diameter_mm(gray_slices: list[np.ndarray], mm_px: float, window: tuple[float, float], max_slices: int = 60) -> dict:\r
    """Tracheal lumen diameter from the most superior slices: the central, round, air-filled blob not touching the border."""\r
    lo = window[0] - window[1] / 2\r
    thr = int(np.clip((-900 - lo) / window[1] * 255, 1, 254))\r
    diams: list[float] = []\r
    h, w = gray_slices[0].shape\r
    amin, amax = np.pi * (4.0 / mm_px) ** 2, np.pi * (17.5 / mm_px) ** 2\r
    for g in gray_slices[:max_slices]:\r
        air = (g < thr).astype(np.uint8)\r
        n, lab, st, cen = cv2.connectedComponentsWithStats(air, connectivity=4)\r
        best = None\r
        for i in range(1, n):\r
            x, y, bw, bh, a = (int(v) for v in st[i])\r
            if x == 0 or y == 0 or x + bw >= w or y + bh >= h or not (amin <= a <= amax):\r
                continue\r
            cx, cy = cen[i]\r
            if not (0.4 * w <= cx <= 0.6 * w and 0.2 * h <= cy <= 0.65 * h):\r
                continue\r
            cnts, _ = cv2.findContours((lab[y : y + bh, x : x + bw] == i).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)\r
            per = cv2.arcLength(max(cnts, key=len), True)\r
            if per <= 0 or 4 * np.pi * a / per**2 < 0.7:\r
                continue\r
            if best is None or a > best:\r
                best = a\r
        if best is not None:\r
            diams.append(2 * np.sqrt(best / np.pi) * mm_px)\r
    if len(diams) < 3:\r
        return {"found": False, "slices_used": len(diams)}\r
    d = float(np.median(diams))\r
    return {"found": True, "slices_used": len(diams), "diameter_mm": round(d, 2), "implied_scale_factor": round(TRACHEA_TYPICAL_MM / d, 3)}\r
\r
\r
# ---------------------------------------------------------------- main\r
\r
\r
def _load_slices(frames_dir: Path) -> list[np.ndarray]:\r
    files = sorted(frames_dir.glob("slice_*.png"))\r
    if not files:\r
        raise FileNotFoundError(f"no slice_*.png in {frames_dir}; run the frames stage first")\r
    return [cv2.imread(str(f), cv2.IMREAD_GRAYSCALE) for f in files]\r
\r
\r
def build_affine(width: int, height: int, sx: float, sy: float, dz_signed: float, z0: float) -> np.ndarray:\r
    """RAS affine for data[col, row, slice]: i toward patient left, j toward posterior, k head -> foot (dz < 0)."""\r
    aff = np.eye(4)\r
    aff[0, 0], aff[1, 1], aff[2, 2] = -sx, -sy, dz_signed\r
    aff[0, 3] = (width - 1) / 2 * sx\r
    aff[1, 3] = (height - 1) / 2 * sy\r
    aff[2, 3] = z0\r
    return aff\r
\r
\r
def run_volume(\r
    case_id: str,\r
    z_spacing: float | None = None,\r
    fov_mm: float | None = None,\r
    window: tuple[float, float] | None = None,\r
    work: Path | None = None,\r
    out_name: str = "ct.nii.gz",\r
) -> dict:\r
    t0 = time.perf_counter()\r
    warnings: list[str] = []\r
    assumptions: list[str] = []\r
    work = Path(work) if work else paths.work_dir(case_id)\r
    frep_path = work / "frames_report.json"\r
    if not frep_path.exists():\r
        raise FileNotFoundError(f"missing {frep_path}; run the frames stage first")\r
    frep = json.loads(frep_path.read_text(encoding="utf-8"))\r
    case = paths.load_cases().get(case_id, {})\r
    window = window or DEFAULT_WINDOW\r
    if window == DEFAULT_WINDOW:\r
        assumptions.append(f"display window assumed {DEFAULT_WINDOW[0]:g}/{DEFAULT_WINDOW[1]:g} (lung) unless --window was given")\r
    frames_dir = work / "frames"\r
    slices = _load_slices(frames_dir)\r
    n_in = len(slices)\r
    h, w = slices[0].shape\r
    timings: dict[str, float] = {}\r
\r
    # ---- slice positions\r
    t = time.perf_counter()\r
    ocr_info: dict = {"used": False}\r
    pos = None\r
    parsed: list[dict] = []\r
    have_overlay = bool(frep.get("overlay_rect_xywh")) and (frames_dir / "overlay_0000.png").exists()\r
    keep = list(range(n_in))\r
    if have_overlay:\r
        ovs = [cv2.imread(str(frames_dir / f"overlay_{i:04d}.png"), cv2.IMREAD_GRAYSCALE) for i in range(n_in)]\r
        sample = [ovs[i] for i in np.linspace(0, n_in - 1, min(10, n_in)).astype(int)]\r
        reader, fit_cost = _ocr.fit_reader(sample)\r
        parsed = [_ocr.parse_overlay(_ocr.read_lines(o, reader)) for o in ovs]\r
        idxs = [p["index"] for p in parsed]\r
        locs = [p["loc_mm"] for p in parsed]\r
        ocr_info = {\r
            "used": True,\r
            "font_scale": round(reader.scale, 2),\r
            "thickness": reader.thickness,\r
            "fit_cost": round(fit_cost, 4),\r
            "loc_read": sum(v is not None for v in locs),\r
            "index_read": sum(v is not None for v in idxs),\r
            "slices": n_in,\r
        }\r
        try:\r
            pos = resolve_positions(locs, idxs)\r
        except ValueError as e:\r
            pos = None\r
            warnings.append(f"overlay present but slice locations unusable ({e}); falling back to an assumed spacing")\r
        if pos:\r
            warnings += pos["warnings"]\r
            dz = pos["dz"]\r
            keep = [i for i, g in enumerate(pos["grid"]) if g is not None]\r
            grid = [pos["grid"][i] for i in keep]\r
            loc0 = pos["loc"][keep[0]]\r
            n_out = grid[-1] + 1\r
            z_method = "ocr_location_fit"\r
            z_info = {\r
                "method": z_method,\r
                "spacing_mm": round(abs(dz), 4),\r
                "signed_dz_mm": round(dz, 4),\r
                "repaired_reads": len(pos["repaired"]),\r
                "doubled_slices_dropped": len(pos["doubled"]),\r
                "missing_slices_filled": int(sum(k for _, k in pos["gaps"])),\r
                "gaps": [{"after_slice": a, "missing": k} for a, k in pos["gaps"]],\r
                "slice_order_detected": "head_to_foot" if dz < 0 else "foot_to_head",\r
                "images_seen": [min(v for v in idxs if v), max(v for v in idxs if v)] if any(idxs) else None,\r
                "images_total": next((p["total"] for p in parsed if p["total"]), None),\r
            }\r
            if pos["gaps"]:\r
                warnings.append(f"{z_info['missing_slices_filled']} missing slice(s) at {len(pos['gaps'])} gap(s) filled by interpolation")\r
            if pos["doubled"]:\r
                warnings.append(f"{len(pos['doubled'])} doubled slice(s) dropped")\r
            if dz > 0:\r
                warnings.append("locations increase with slice order: recording appears to run foot -> head")\r
            ocr_info["location_range_mm"] = [round(pos["loc"][0], 2), round(pos["loc"][-1], 2)]\r
    if pos is None:\r
        zs = z_spacing if z_spacing is not None else case.get("assumed_z_spacing_mm")\r
        if zs is None:\r
            raise SystemExit("no overlay to read slice positions from: pass --z-spacing MM (or set assumed_z_spacing_mm in cases.toml)")\r
        dz = -float(zs)\r
        keep = list(range(n_in))\r
        grid = list(range(n_in))\r
        n_out = n_in\r
        loc0 = 0.0\r
        src = "--z-spacing" if z_spacing is not None else "cases.toml assumed_z_spacing_mm"\r
        assumptions.append(f"z-spacing {zs:g} mm assumed ({src}); slice order assumed head -> foot; absolute z starts at 0")\r
        z_info = {"method": "assumed", "spacing_mm": float(zs), "signed_dz_mm": dz, "source": src, "slice_order_detected": "assumed head_to_foot"}\r
    timings["positions"] = round(time.perf_counter() - t, 3)\r
\r
    # ---- in-plane spacing\r
    t = time.perf_counter()\r
    bar = frep.get("scale_bar")\r
    inplane: dict\r
    if bar and (frames_dir / "scalebar_label.png").exists():\r
        lab = cv2.imread(str(frames_dir / "scalebar_label.png"), cv2.IMREAD_GRAYSCALE)\r
        try:\r
            lreader, _ = _ocr.fit_reader([lab])\r
            bar_mm = _ocr.read_number_mm(lab, lreader)\r
        except ValueError:\r
            bar_mm = None\r
        if bar_mm:\r
            mm_px = bar_mm / bar["length_px"]\r
            inplane = {"method": "scale_bar", "mm_per_px": mm_px, "bar_mm": bar_mm, "bar_px": bar["length_px"], "fov_mm": mm_px * w}\r
        else:\r
            warnings.append("scale bar found but its label could not be read")\r
            bar = None\r
    else:\r
        bar = None\r
    if not bar:\r
        fov = fov_mm if fov_mm is not None else case.get("assumed_fov_mm")\r
        if fov is None:\r
            raise SystemExit("no scale bar: pass --fov-mm MM (panel width in mm) or set assumed_fov_mm in cases.toml")\r
        src = "--fov-mm" if fov_mm is not None else "cases.toml assumed_fov_mm"\r
        mm_px = float(fov) / w\r
        inplane = {"method": "assumed_fov", "mm_per_px": mm_px, "fov_mm": float(fov), "source": src}\r
        assumptions.append(f"in-plane field of view {fov:g} mm across the {w}-px image assumed ({src})")\r
    elif fov_mm is not None and abs(fov_mm / w - mm_px) > 0.05 * mm_px:\r
        warnings.append(f"--fov-mm {fov_mm:g} disagrees with the scale bar ({inplane['fov_mm']:.1f} mm across the image); scale bar used")\r
    inplane["mm_per_px"] = float(mm_px)\r
    gray_kept = [slices[i] for i in keep]\r
    tr = estimate_trachea_diameter_mm(gray_kept, mm_px, window)\r
    if tr["found"]:\r
        d = tr["diameter_mm"]\r
        tr["in_expected_range"] = bool(TRACHEA_RANGE_MM[0] <= d <= TRACHEA_RANGE_MM[1])\r
        tr["implied_fov_mm"] = round(mm_px * w * tr["implied_scale_factor"], 1)\r
        if abs(tr["implied_scale_factor"] - 1) > 0.25:\r
            warnings.append(\r
                f"in-plane scale looks off: tracheal lumen measures {d:.1f} mm (expected ~{TRACHEA_TYPICAL_MM:g}); "\r
                f"implied field of view {tr['implied_fov_mm']:.0f} mm vs used {mm_px * w:.0f} mm"\r
            )\r
    else:\r
        tr["note"] = "trachea not found in the top slices (no central round air blob)"\r
    inplane["trachea_check"] = tr\r
    timings["inplane"] = round(time.perf_counter() - t, 3)\r
\r
    # ---- assemble the volume (HU from the inverted window), filling gaps\r
    t = time.perf_counter()\r
    lo = window[0] - window[1] / 2\r
    vol = np.empty((w, h, n_out), np.int16)\r
    present = np.zeros(n_out, bool)\r
    for g, i in zip(grid, keep):\r
        vol[:, :, g] = np.rint(lo + slices[i].T.astype(np.float32) / 255.0 * window[1]).astype(np.int16)\r
        present[g] = True\r
    for k in np.nonzero(~present)[0]:\r
        a = int(k - 1 - np.argmax(present[:k][::-1])) if present[:k].any() else None\r
        b = int(k + np.argmax(present[k:])) if present[k:].any() else None\r
        if a is None or b is None:\r
            vol[:, :, k] = vol[:, :, a if a is not None else b]\r
        else:\r
            f = (k - a) / (b - a)\r
            vol[:, :, k] = np.rint(vol[:, :, a] * (1 - f) + vol[:, :, b] * f).astype(np.int16)\r
    yy, xx = np.ogrid[:h, :w]\r
    inside = (xx - (w - 1) / 2) ** 2 + (yy - (h - 1) / 2) ** 2 <= (min(w, h) / 2) ** 2\r
    stack = np.stack(gray_kept[:: max(1, len(gray_kept) // 40)])\r
    clipped = {\r
        "low_fraction": round(float((stack[:, inside] == 0).mean()), 4),\r
        "high_fraction": round(float((stack[:, inside] == 255).mean()), 4),\r
        "measured_inside": "inscribed circle of the panel, ~40 sampled slices",\r
    }\r
    aff = build_affine(w, h, mm_px, mm_px, dz, loc0)\r
    img = nib.Nifti1Image(vol, aff)\r
    img.set_qform(aff, code=1)\r
    img.set_sform(aff, code=1)\r
    out = work / out_name  # ".nii" (uncompressed) in the browser\r
    nib.save(img, str(out))\r
    timings["write"] = round(time.perf_counter() - t, 3)\r
    timings["total"] = round(time.perf_counter() - t0, 3)\r
\r
    report = {\r
        "stage": "volume",\r
        "case_id": case_id,\r
        "output": str(out),\r
        "shape": [int(x) for x in vol.shape],\r
        "spacing_mm": [round(mm_px, 5), round(mm_px, 5), round(abs(dz), 4)],\r
        "axcodes": list(nib.aff2axcodes(aff)),\r
        "affine": aff.tolist(),\r
        "slices_in": n_in,\r
        "slices_out": int(n_out),\r
        "window_center_width": list(window),\r
        "hu_range": [int(vol.min()), int(vol.max())],\r
        "clipped": clipped,\r
        "z": z_info,\r
        "inplane": inplane,\r
        "ocr": ocr_info,\r
        "assumptions": assumptions,\r
        "orientation_note": "screen right = patient left (radiological), screen top = anterior, slices head->foot; LPS-correct RAS affine",\r
        "timings_s": timings,\r
        "warnings": warnings,\r
    }\r
    sidecar = Path(frep["video"]).with_suffix(".json")\r
    if sidecar.exists():\r
        try:\r
            report["truth_check"] = truth_check(report, frep, json.loads(sidecar.read_text(encoding="utf-8")), parsed or None)\r
        except Exception as e:  # truth is a convenience; never fail the stage over it\r
            report["truth_check"] = {"error": str(e)}\r
    (work / "volume_report.json").write_text(json.dumps(report, indent=1), encoding="utf-8")\r
    return report\r
\r
\r
def truth_check(report: dict, frep: dict, truth: dict, parsed: list[dict] | None) -> dict:\r
    """Compare against the simulate sidecar (answer key): spacing errors, slice recovery, OCR accuracy."""\r
    out: dict = {"sidecar_slices": truth["slices"]}\r
    out["z_spacing_error_pct"] = round(100 * (abs(report["z"]["spacing_mm"]) - truth["z_spacing_mm"]) / truth["z_spacing_mm"], 3)\r
    out["inplane_spacing_error_pct"] = round(100 * (report["inplane"]["mm_per_px"] - truth["mm_per_screen_px"][0]) / truth["mm_per_screen_px"][0], 3)\r
    out["slices_recovered"] = report["slices_out"]\r
    out["slice_count_error_pct"] = round(100 * (report["slices_out"] - truth["slices"]) / truth["slices"], 3)\r
    fs = truth["frame_slices"]\r
    src = [s["frame"] for s in frep["slices"]]\r
    shown = [fs[f] if isinstance(fs[f], int) else None for f in src]\r
    out["kept_slices_that_are_blend_frames"] = sum(1 for v in shown if v is None)\r
    uniq = {v for v in shown if v is not None}\r
    out["truth_slices_missing_from_recovery"] = truth["slices"] - len(uniq)\r
    if parsed:\r
        ok_i = sum(1 for p, v in zip(parsed, shown) if v is not None and p["index"] == v + 1)\r
        ok_l = sum(1 for p, v in zip(parsed, shown) if v is not None and p["loc_mm"] is not None and abs(p["loc_mm"] - truth["slice_z_mm"][v]) < 0.06)\r
        n = sum(1 for v in shown if v is not None)\r
        out["ocr_index_accuracy"] = round(ok_i / max(1, n), 4)\r
        out["ocr_loc_accuracy"] = round(ok_l / max(1, n), 4)\r
    return out\r
`;
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
function C(e){if(!e)throw Error(`Assertion failed.`)}const w=Math.PI/180,T=180/Math.PI,E=e=>{let t=(e%360+360)%360;if(t===0||t===90||t===180||t===270)return t;throw Error(`Invalid rotation ${e}.`)},D=[1,0,0,0,1,0,0,0,1],ee=(e,t,n)=>{let[r,i,,a,o]=e,s=Math.abs(r)*t+Math.abs(a)*n,c=Math.abs(i)*t+Math.abs(o)*n;return oe(oe(ie(-t/2,-n/2),e),ie(s/2,c/2))},te=e=>{let[t,n]=e,r=Math.atan2(n,ne(e)?-t:t);return E(ze(r*T,90))},ne=e=>{let[t,n,,r,i]=e;return t*i-n*r<0},re=e=>{let t=e*w,n=Math.round(Math.cos(t)),r=Math.round(Math.sin(t));return[n,r,0,-r,n,0,0,0,1]},ie=(e,t)=>[1,0,0,0,1,0,e,t,1],ae=(e,t)=>[e,0,0,0,t,0,0,0,1],oe=(e,t)=>{let n=Array(9);for(let r=0;r<3;r++)for(let i=0;i<3;i++)n[3*r+i]=e[3*r]*t[i]+e[3*r+1]*t[3+i]+e[3*r+2]*t[6+i];return n},se=(e,t,n,r)=>({rotation:E(e+(t?-n:n)),flip:t!==r}),O=e=>e&&e[e.length-1],k=e=>{let t=0;for(;e.readBits(1)===0&&t<32;)t++;if(t>=32)throw Error(`Invalid exponential-Golomb code.`);return 2**t-1+e.readBits(t)},ce=(e,t)=>{let n=t+1,r=Math.floor(Math.log2(n));e.writeBits(r,0),e.writeBits(1,1),e.writeBits(r,n-2**r)},A=e=>{let t=k(e);return t%2==0?-(t/2):(t+1)/2},j=e=>e.constructor===Uint8Array?e:ArrayBuffer.isView(e)?new Uint8Array(e.buffer,e.byteOffset,e.byteLength):new Uint8Array(e),M=e=>e.constructor===DataView?e:ArrayBuffer.isView(e)?new DataView(e.buffer,e.byteOffset,e.byteLength):new DataView(e),le=globalThis.TextDecoder===void 0?class{constructor(e=`utf-8`){let t=e.trim().toLowerCase();if(t===`utf-8`||t===`utf8`||t===`unicode-1-1-utf-8`)this.encoding=`utf-8`;else if(t===`utf-16le`||t===`utf-16`)this.encoding=`utf-16le`;else if(t===`utf-16be`)this.encoding=`utf-16be`;else throw RangeError(`The encoding label provided ('${e}') is invalid.`)}decode(e){let t=e?j(e):/* @__PURE__ */ new Uint8Array,n=[];if(this.encoding===`utf-8`){let e=t.length>=3&&t[0]===239&&t[1]===187&&t[2]===191?3:0;for(;e<t.length;){let r=t[e];if(r<128){n.push(r),e++;continue}let i,a;if(r>=194&&r<224)i=1,a=r&31;else if(r>=224&&r<240)i=2,a=r&15;else if(r>=240&&r<245)i=3,a=r&7;else{n.push(65533),e++;continue}let o=r===224?160:r===240?144:128,s=r===237?159:r===244?143:191,c=1;for(;c<=i;c++){let n=e+c<t.length?t[e+c]:0;if(n<o||n>s)break;a=a<<6|n&63,o=128,s=191}e+=c,c<=i?n.push(65533):a>=65536?(a-=65536,n.push(55296|a>>10,56320|a&1023)):n.push(a)}}else{let e=this.encoding===`utf-16le`,r=e?255:254,i=e?254:255,a=t.length>=2&&t[0]===r&&t[1]===i?2:0;for(;a+1<t.length;){let r=e?t[a]|t[a+1]<<8:t[a]<<8|t[a+1];if(a+=2,r>=55296&&r<=56319){let i=a+1<t.length?e?t[a]|t[a+1]<<8:t[a]<<8|t[a+1]:-1;i>=56320&&i<=57343?(n.push(r,i),a+=2):(n.push(65533),a+1===t.length&&a++)}else r>=56320&&r<=57343?n.push(65533):n.push(r)}a<t.length&&n.push(65533)}let r=``;for(let e=0;e<n.length;e+=8192)r+=String.fromCharCode(...n.slice(e,e+8192));return r}}:globalThis.TextDecoder,N=/* #__PURE__ */ new le,ue=/* #__PURE__ */ new le(`utf-8`,{fatal:!0}),de=e=>Object.fromEntries(Object.entries(e).map(([e,t])=>[t,e])),fe={bt709:1,bt470bg:5,smpte170m:6,bt2020:9,smpte432:12},pe=/* #__PURE__ */ de(fe),me={bt709:1,smpte170m:6,linear:8,"iec61966-2-1":13,pq:16,hlg:18},he=/* #__PURE__ */ de(me),ge={rgb:0,bt709:1,bt470bg:5,smpte170m:6,"bt2020-ncl":9},_e=/* #__PURE__ */ de(ge),ve=e=>!!e&&!!e.primaries&&!!e.transfer&&!!e.matrix&&e.fullRange!=null,ye={primaries:void 0,transfer:void 0,matrix:void 0,fullRange:void 0},be=e=>e instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&e instanceof SharedArrayBuffer||ArrayBuffer.isView(e);var xe=class{constructor(){this.currentPromise=Promise.resolve(),this.pending=0}async acquire(){let e,t=new Promise(t=>{let n=!1;e=()=>{n||=(t(),this.pending--,!0)}}),n=this.currentPromise;return this.currentPromise=t,this.pending++,await n,e}};const Se=/^[0-9a-fA-F]+$/,Ce=e=>[...e].map(e=>e.toString(16).padStart(2,`0`)).join(``),we=e=>{C(e.length%2==0);let t=new Uint8Array(e.length/2);for(let n=0;n<e.length;n+=2)t[n/2]=parseInt(e.slice(n,n+2),16);return t},Te=e=>(e=e>>1&1431655765|(e&1431655765)<<1,e=e>>2&858993459|(e&858993459)<<2,e=e>>4&252645135|(e&252645135)<<4,e=e>>8&16711935|(e&16711935)<<8,e=e>>16&65535|(e&65535)<<16,e>>>0),Ee=(e,t,n)=>{let r=0,i=e.length-1,a=-1;for(;r<=i;){let o=r+i>>1,s=n(e[o]);s===t?(a=o,i=o-1):s<t?r=o+1:i=o-1}return a},P=(e,t,n)=>{let r=0,i=e.length-1,a=-1;for(;r<=i;){let o=r+(i-r+1)/2|0;n(e[o])<=t?(a=o,r=o+1):i=o-1}return a},De=(e,t,n)=>{let r=P(e,n(t),n);e.splice(r+1,0,t)},F=()=>{let e,t;return{promise:new Promise((n,r)=>{e=n,t=r}),resolve:e,reject:t}},Oe=(e,t)=>{let n=e.indexOf(t);n!==-1&&e.splice(n,1)},ke=(e,t)=>{for(let n=e.length-1;n>=0;n--)if(t(e[n]))return e[n]},Ae=(e,t)=>{for(let n=e.length-1;n>=0;n--)if(t(e[n]))return n;return-1},je=async function*(e){Symbol.iterator in e?yield*e[Symbol.iterator]():yield*e[Symbol.asyncIterator]()},Me=e=>{if(!(Symbol.iterator in e)&&!(Symbol.asyncIterator in e))throw TypeError(`Argument must be an iterable or async iterable.`)},Ne=e=>{throw Error(`Unexpected value: ${e}`)},Pe=(e,t,n)=>{let r=e.getUint8(t),i=e.getUint8(t+1),a=e.getUint8(t+2);return n?r|i<<8|a<<16:r<<16|i<<8|a},Fe=(e,t,n,r)=>{n>>>=0,n&=16777215,r?(e.setUint8(t,n&255),e.setUint8(t+1,n>>>8&255),e.setUint8(t+2,n>>>16&255)):(e.setUint8(t,n>>>16&255),e.setUint8(t+1,n>>>8&255),e.setUint8(t+2,n&255))},Ie=(e,t,n)=>Math.max(t,Math.min(n,e)),Le=(e,t)=>e-Math.floor(e/t)*t,Re=e=>{let t=Math.round(e);return Math.abs(e/t-1)<10*2**-52?t:e},ze=(e,t)=>Math.round(e/t)*t,Be=(e,t)=>Math.round(e*t)/t,Ve=(e,t)=>Math.floor(e/t)*t,He=e=>{let t=0;for(;e;)t++,e>>=1;return t},Ue=e=>{let t=0;for(;e!==0;)e&=e-1,t++;return t},We=/^[a-z]{3}$/,Ge=e=>We.test(e),Ke=1e6*(1+2**-52);var qe=class{constructor(){this.currentPromise=Promise.resolve()}call(e){let t=this.currentPromise.then(e);return this.currentPromise=t.catch(()=>{}),t}};let Je=null;const Ye=()=>Je===null?Je=!!(typeof navigator<`u`&&(navigator.vendor?.match(/apple/i)||/AppleWebKit/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent)||/\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent))):Je;let Xe=null;const Ze=()=>Xe===null?Xe=typeof navigator<`u`&&navigator.userAgent?.includes(`Firefox`):Xe;let Qe=null;const $e=()=>Qe===null?Qe=!(typeof navigator>`u`||!navigator.vendor?.includes(`Google Inc`)&&!/Chrome/.test(navigator.userAgent)):Qe;let et=null;const tt=()=>et===null?et=typeof navigator<`u`&&/Android/.test(navigator.userAgent):et,nt=e=>globalThis.isSecureContext!==void 0&&!globalThis.isSecureContext?`${e} is not available in this environment; this may be because this page is running in an insecure context. Try serving your page over HTTPS or use localhost.`:`${e} is not available in this environment.`,rt=(async()=>{})().constructor,I=e=>e instanceof rt||e instanceof Promise||typeof e?.then==`function`,it=(e,t)=>e===-1?t:e,at=(e,t,n,r)=>e<=r&&n<=t,ot=e=>{let t;try{t=atob(e)}catch{throw Error(`Invalid base64 string.`)}let n=new Uint8Array(t.length);for(let e=0;e<t.length;e++)n[e]=t.charCodeAt(e);return n},st=(e,t)=>{if(e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(e[n]!==t[n])return!1;return!0},ct=()=>{Symbol.dispose??=Symbol(`Symbol.dispose`)},lt=e=>typeof e==`number`&&!Number.isNaN(e),ut=(e,t)=>{if(/^(?:[a-z][a-z0-9+.-]*:\/\/|(?:data|blob):)/i.test(t))return t;if(e.includes(`://`)){let t=e.search(/[?#]/);t!==-1&&(e=e.slice(0,t))}let n=t.search(/[?#]/),r=n===-1?``:t.slice(n);n!==-1&&(t=t.slice(0,n));let i;if(t===``)i=e;else if(t.startsWith(`/`)){let n=e.indexOf(`://`);if(n===-1)i=t;else if(t.startsWith(`//`))i=e.slice(0,n+1)+t;else{let r=e.indexOf(`/`,n+3);i=r===-1?e+t:e.slice(0,r)+t}}else{let n=e.indexOf(`://`),r=e.lastIndexOf(`/`);i=n!==-1&&r===n+2?e+`/`+t:r===-1?t:e.slice(0,r+1)+t}let a=``,o=i.indexOf(`://`);if(o!==-1){let e=i.indexOf(`/`,o+3);e!==-1&&(a=i.slice(0,e),i=i.slice(e))}let s=i.split(`/`),c=[];for(let e of s)e===`..`?c.length===0||c[c.length-1]===`..`?c.push(`..`):(c.length!==1||c[0]!==``)&&c.pop():e!==`.`&&c.push(e);return a+c.join(`/`)+r},dt=(e,t)=>{let n=e.indexOf(`#`),r=n===-1?e:e.slice(0,n),i=r.indexOf(`?`);return i===-1?null:new URLSearchParams(r.slice(i+1)).get(t)},ft=(e,t)=>{let n=0;for(let r=0;r<e.length;r++)t(e[r])&&n++;return n},pt=(e,t)=>{let n=-1,r=1/0;for(let i=0;i<e.length;i++){let a=t(e[i]);(n===-1||a<r)&&(r=a,n=i)}return n},mt=e=>{C(Number.isInteger(e.num)),C(Number.isInteger(e.den)),C(e.den!==0);let t=Math.abs(e.num),n=Math.abs(e.den);for(;n!==0;){let e=t%n;t=n,n=e}let r=t||1;return{num:e.num/r,den:e.den/r}},ht=(e,t)=>{if(typeof e!=`object`||!e)throw TypeError(`${t} must be an object.`);if(!Number.isInteger(e.left)||e.left<0)throw TypeError(`${t}.left must be a non-negative integer.`);if(!Number.isInteger(e.top)||e.top<0)throw TypeError(`${t}.top must be a non-negative integer.`);if(!Number.isInteger(e.width)||e.width<0)throw TypeError(`${t}.width must be a non-negative integer.`);if(!Number.isInteger(e.height)||e.height<0)throw TypeError(`${t}.height must be a non-negative integer.`)},gt=/* @__PURE__ */ new Map,_t=(e,t)=>{let n=globalThis[Symbol.for(`mediabunny:workerUrl`)];if(n!==void 0&&typeof n!=`string`&&!(n instanceof URL))throw TypeError(`globalThis[Symbol.for('mediabunny:workerUrl')], when provided, must be a string or URL.`);if(n!==void 0)return new Worker(n,{name:e});let r=gt.get(t);return r||(r=URL.createObjectURL(new Blob([`(${t.toString()})();`],{type:`text/javascript`})),gt.set(t,r)),new Worker(r,{name:e})},vt=e=>new Promise(t=>setTimeout(t,e)),yt=e=>Array.isArray(e)?e:[e];var bt=class{constructor(){this._listeners=/* @__PURE__ */ new Map}on(e,t,n){this._listeners.has(e)||this._listeners.set(e,/* @__PURE__ */ new Set);let r={fn:t,once:n?.once??!1};return this._listeners.get(e).add(r),()=>{this._listeners.get(e)?.delete(r)}}_emit(...e){let[t,n]=e,r=this._listeners.get(t);if(r){for(let e of[...r])if(r.has(e)){e.once&&r.delete(e);try{e.fn(n)}catch(e){console.error(e)}}}}};const xt=(e,t=0,n=1)=>{let r=/* @__PURE__ */ new Date(0);return r.setUTCFullYear(e,t,n),r},St=/^(\d{4})(?:-(\d{2})(?:-(\d{2})(?:[T ](\d{2})(?::(\d{2})(?::(\d{2})(?:\.(\d+))?)?)?)?)?)?(?:Z|([+-])(\d{2})(?::?(\d{2}))?)?$/,Ct=e=>{let t=St.exec(e);if(!t)return null;let[,n,r=`01`,i=`01`,a=`00`,o=`00`,s=`00`,c=``,l=`+`,u=`00`,d=`00`]=t,f=`${n}-${r}-${i}T${a}:${o}:${s}`,p=/* @__PURE__ */ new Date(`${f}.${c.padEnd(3,`0`).slice(0,3)}Z`);if(Number.isNaN(p.getTime())||!p.toISOString().startsWith(f)||Number(u)>23||Number(d)>59)return null;let m=(l===`-`?-1:1)*(60*Number(u)+Number(d));return p.setTime(p.getTime()-6e4*m),p};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var wt;(function(e){e[e.Silent=0]=`Silent`,e[e.Errors=1]=`Errors`,e[e.Warnings=2]=`Warnings`,e[e.Info=3]=`Info`})(wt||={});var L=class e{constructor(){}static get level(){return e._level}static set level(t){if(t!==wt.Silent&&t!==wt.Errors&&t!==wt.Warnings&&t!==wt.Info)throw TypeError(`Invalid log level. Use one of the values of the LogLevel enum.`);e._level=t}static get _emitter(){return e._emitterInstance??=new bt}static on(t,n,r){return e._emitter.on(t,n,r)}static _error(...t){e._emitter._emit(`error`,t),e._level>=wt.Errors&&console.error(...t)}static _warn(...t){e._emitter._emit(`warn`,t),e._level>=wt.Warnings&&console.warn(...t)}static _info(...t){e._emitter._emit(`info`,t),e._level>=wt.Info&&console.info(...t)}};L._level=wt.Info,L._emitterInstance=null;
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var Tt=class{constructor(e,t){if(this.data=e,this.mimeType=t,!(e instanceof Uint8Array))throw TypeError(`data must be a Uint8Array.`);if(typeof t!=`string`)throw TypeError(`mimeType must be a string.`)}},Et=class{constructor(e,t,n,r){if(this.data=e,this.mimeType=t,this.name=n,this.description=r,!(e instanceof Uint8Array))throw TypeError(`data must be a Uint8Array.`);if(t!==void 0&&typeof t!=`string`)throw TypeError(`mimeType, when provided, must be a string.`);if(n!==void 0&&typeof n!=`string`)throw TypeError(`name, when provided, must be a string.`);if(r!==void 0&&typeof r!=`string`)throw TypeError(`description, when provided, must be a string.`)}};const Dt={default:!0,primary:!0,forced:!1,original:!1,commentary:!1,hearingImpaired:!1,visuallyImpaired:!1};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var R=class e{constructor(e){this.bytes=e,this.pos=0}seekToByte(e){this.pos=8*e}readBit(){let e=Math.floor(this.pos/8),t=this.bytes[e]??0,n=7-(this.pos&7),r=(t&1<<n)>>n;return this.pos++,r}readBits(e){if(e===1)return this.readBit();let t=0;for(let n=0;n<e;n++)t=2*t+this.readBit();return t}writeBits(e,t){let n=this.pos+e;for(let e=this.pos;e<n;e++){let r=Math.floor(e/8),i=this.bytes[r],a=7-(e&7),o=Math.floor(t/2**(n-e-1))&1;i&=~(1<<a),i|=o<<a,this.bytes[r]=i}this.pos=n}copyBits(e,t){let n=0;for(;n<e-7;n+=8)this.writeBits(8,t.readBits(8));let r=e-n;r>0&&this.writeBits(r,t.readBits(r))}readAlignedByte(){if(this.pos%8!=0)throw Error(`Bitstream is not byte-aligned.`);let e=this.pos/8,t=this.bytes[e]??0;return this.pos+=8,t}skipBits(e){this.pos+=e}getBitsLeft(){return this.bytes.length*8-this.pos}clone(){let t=new e(this.bytes);return t.pos=this.pos,t}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const Ot=[96e3,88200,64e3,48e3,44100,32e3,24e3,22050,16e3,12e3,11025,8e3,7350],kt=[-1,1,2,3,4,5,6,8],At=[1,2,3,4,6,7,17,19,20,21,22],jt=e=>{if(!e||e.byteLength<2)throw TypeError(`AAC description must be at least 2 bytes long.`);let t=new R(e),n=Mt(t),{frequencyIndex:r,sampleRate:i}=Nt(t),a=t.readBits(4),o=null;a>=1&&a<=7&&(o=kt[a]);let s=n,c=n===5||n===29,l=!1,u=i;(n===5||n===29)&&(l=n===29,u=Nt(t).sampleRate,s=Mt(t),s===22&&t.skipBits(4));let d=1024,f=null;if(At.includes(s)&&(d=t.readBits(1)?960:1024,a===0&&(t.readBits(1)&&t.skipBits(14),t.skipBits(1),f=Vt(t),o=Ht(f))),n!==5&&n!==29)for(;t.getBitsLeft()>15;){let e=t.pos;if(t.readBits(11)!==695)t.pos=e+1;else{Mt(t)===5&&t.readBits(1)&&(c=!0,u=Nt(t).sampleRate,t.getBitsLeft()>11&&t.readBits(11)===1352&&(l=!!t.readBits(1)));break}}return o!==null&&o>1&&(l=!1),{objectType:n,coreObjectType:s,frequencyIndex:r,channelConfiguration:a,coreSampleRate:i,outputSampleRate:u,outputNumberOfChannels:l&&o===1?2:o,frameLength:d,sbrPresent:c,programConfigElement:f}},Mt=e=>{let t=e.readBits(5);return t===31?32+e.readBits(6):t},Nt=e=>{let t=e.readBits(4);return t===15?{frequencyIndex:t,sampleRate:e.readBits(24)}:{frequencyIndex:t,sampleRate:t<Ot.length?Ot[t]:null}},Pt=e=>{let t=e.objectType===5||e.objectType===29,n=e.objectType===29,r=t?e.outputSampleRate/2:e.outputSampleRate,i=n?1:e.outputNumberOfChannels,a=e.programConfigElement?0:kt.indexOf(i);if(a===-1)throw TypeError(`Unsupported number of channels: ${e.outputNumberOfChannels}`);let o=16;e.objectType>=32&&(o+=6),Lt(r)===15&&(o+=24),t&&(o+=9,Lt(e.outputSampleRate)===15&&(o+=24));let s=Math.ceil(o/8)+(e.programConfigElement?Rt(e.programConfigElement):0),c=new Uint8Array(s),l=new R(c);return Ft(l,e.objectType),It(l,r),l.writeBits(4,a),t&&(It(l,e.outputSampleRate),Ft(l,2)),l.writeBits(3,0),e.programConfigElement&&zt(l,e.programConfigElement),c.subarray(0,Math.ceil(l.pos/8))},Ft=(e,t)=>{t<32?e.writeBits(5,t):(e.writeBits(5,31),e.writeBits(6,t-32))},It=(e,t)=>{let n=Lt(t);e.writeBits(4,n),n===15&&e.writeBits(24,t)},Lt=e=>{let t=Ot.indexOf(e);return t===-1?15:t},Rt=e=>64+e.comment.byteLength,zt=(e,t)=>{e.writeBits(4,t.elementInstanceTag),e.writeBits(2,t.objectType),e.writeBits(4,t.samplingFrequencyIndex),e.writeBits(4,t.frontElements.length),e.writeBits(4,t.sideElements.length),e.writeBits(4,t.backElements.length),e.writeBits(2,t.lfeElementTags.length),e.writeBits(3,t.assocDataElementTags.length),e.writeBits(4,t.ccElements.length),e.writeBits(1,+(t.monoMixdownElementNumber!==null)),t.monoMixdownElementNumber!==null&&e.writeBits(4,t.monoMixdownElementNumber),e.writeBits(1,+(t.stereoMixdownElementNumber!==null)),t.stereoMixdownElementNumber!==null&&e.writeBits(4,t.stereoMixdownElementNumber),e.writeBits(1,+(t.matrixMixdown!==null)),t.matrixMixdown&&(e.writeBits(2,t.matrixMixdown.index),e.writeBits(1,+t.matrixMixdown.pseudoSurroundEnabled));for(let n of[...t.frontElements,...t.sideElements,...t.backElements])e.writeBits(1,+n.isCpe),e.writeBits(4,n.tagSelect);for(let n of[...t.lfeElementTags,...t.assocDataElementTags])e.writeBits(4,n);for(let n of t.ccElements)e.writeBits(1,+n.isIndependentlySwitched),e.writeBits(4,n.tagSelect);e.pos=8*Math.ceil(e.pos/8),e.writeBits(8,t.comment.byteLength),e.bytes.set(t.comment,e.pos/8),e.pos+=8*t.comment.byteLength},Bt=e=>{let t=new R(e);if(t.readBits(3)!==5)return null;let n=Vt(t),r=t.pos/8;if(r>e.byteLength)throw Error(`Invalid ADTS frame: its program config element extends past the end of the frame.`);return{programConfigElement:n,size:r}},Vt=e=>{let t=e.readBits(4),n=e.readBits(2),r=e.readBits(4),i=e.readBits(4),a=e.readBits(4),o=e.readBits(4),s=e.readBits(2),c=e.readBits(3),l=e.readBits(4),u=e.readBits(1)?e.readBits(4):null,d=e.readBits(1)?e.readBits(4):null,f=e.readBits(1)?{index:e.readBits(2),pseudoSurroundEnabled:!!e.readBits(1)}:null,p=t=>Array.from({length:t},()=>({isCpe:!!e.readBits(1),tagSelect:e.readBits(4)})),m=p(i),h=p(a),g=p(o),_=Array.from({length:s},()=>e.readBits(4)),v=Array.from({length:c},()=>e.readBits(4)),y=Array.from({length:l},()=>({isIndependentlySwitched:!!e.readBits(1),tagSelect:e.readBits(4)}));e.pos=8*Math.ceil(e.pos/8);let b=e.readBits(8),x=e.bytes.slice(e.pos/8,e.pos/8+b);return e.pos+=8*b,{elementInstanceTag:t,objectType:n,samplingFrequencyIndex:r,frontElements:m,sideElements:h,backElements:g,lfeElementTags:_,assocDataElementTags:v,ccElements:y,monoMixdownElementNumber:u,stereoMixdownElementNumber:d,matrixMixdown:f,comment:x}},Ht=e=>[...e.frontElements,...e.sideElements,...e.backElements].reduce((e,t)=>e+(t.isCpe?2:1),e.lfeElementTags.length),Ut=[44100,48e3,32e3],Wt=[-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,32,40,48,56,64,80,96,112,128,160,192,224,256,320,-1,-1,32,48,56,64,80,96,112,128,160,192,224,256,320,384,-1,-1,32,64,96,128,160,192,224,256,288,320,352,384,416,448,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,16,24,32,40,48,56,64,80,96,112,128,144,160,-1,-1,8,16,24,32,40,48,56,64,80,96,112,128,144,160,-1,-1,32,48,56,64,80,96,112,128,144,160,176,192,224,256,-1],Gt=(e,t,n,r,i)=>t===0?0:t===1?Math.floor(144*n/(r<<e))+i:t===2?Math.floor(144*n/r)+i:(Math.floor(12*n/r)+i)*4,Kt=(e,t,n,r)=>t===0?0:t===1?144*n/(r<<e):t===2?144*n/r:12*n/r*4,qt=(e,t)=>e===3?t===3?21:36:t===3?13:21,Jt=(e,t)=>{
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
let n=e>>>24,r=e>>>16&255,i=e>>>8&255,a=e&255;if(n!==255&&r!==255&&i!==255&&a!==255)return{header:null,bytesAdvanced:4};if(n!==255||(r&224)!=224)return{header:null,bytesAdvanced:1};let o=0,s=0;r&16?o=r&8?0:1:(o=1,s=1);let c=r>>3&3,l=r>>1&3,u=i>>4&15,d=i>>2&3;if(c===1||d===3)return{header:null,bytesAdvanced:1};let f=i>>1&1,p=a>>6&3,m=a>>4&3,h=a>>3&1,g=a>>2&1,_=a&3,v=Wt[o*16*4+l*16+u];if(v===-1)return{header:null,bytesAdvanced:1};let y=v*1e3,b=Ut[d]>>o+s,x=Gt(o,l,y,b,f);if(t!==null&&t<x)return{header:null,bytesAdvanced:1};let S;return S=c===3?l===3?384:1152:l===3?384:l===2?1152:576,{header:{totalSize:x,mpegVersionId:c,lowSamplingFrequency:o,layer:l,bitrate:y,frequencyIndex:d,sampleRate:b,channel:p,modeExtension:m,copyright:h,original:g,emphasis:_,audioSamplesInFrame:S},bytesAdvanced:1}},Yt=e=>{let t=2130706432,n=0;for(;t!==0;)n>>=1,n|=e&t,t>>=8;return n};var Xt;(function(e){e[e.FrameCount=1]=`FrameCount`,e[e.FileSize=2]=`FileSize`,e[e.Toc=4]=`Toc`,e[e.Quality=8]=`Quality`})(Xt||={});const Zt=e=>e===3?1:2,Qt=[48e3,44100,32e3],$t=[24e3,22050,16e3]
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var en=class{constructor(e){this.input=e}dispose(){}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const tn=/* #__PURE__ */ new Uint8Array;var nn=class e{constructor(e,t,n,r,i=-1,a,o){if(this.data=e,this.type=t,this.timestamp=n,this.duration=r,this.sequenceNumber=i,e===tn&&a===void 0)throw Error(`Internal error: byteLength must be explicitly provided when constructing metadata-only packets.`);if(a===void 0&&(a=e.byteLength),!(e instanceof Uint8Array))throw TypeError(`data must be a Uint8Array.`);if(t!==`key`&&t!==`delta`)throw TypeError(`type must be either "key" or "delta".`);if(!Number.isFinite(n))throw TypeError(`timestamp must be a number.`);if(!Number.isFinite(r)||r<0)throw TypeError(`duration must be a non-negative number.`);if(!Number.isFinite(i))throw TypeError(`sequenceNumber must be a number.`);if(!Number.isInteger(a)||a<0)throw TypeError(`byteLength must be a non-negative integer.`);if(o!==void 0&&(typeof o!=`object`||!o))throw TypeError(`sideData, when provided, must be an object.`);if(o?.alpha!==void 0&&!(o.alpha instanceof Uint8Array))throw TypeError(`sideData.alpha, when provided, must be a Uint8Array.`);if(o?.alphaByteLength!==void 0&&(!Number.isInteger(o.alphaByteLength)||o.alphaByteLength<0))throw TypeError(`sideData.alphaByteLength, when provided, must be a non-negative integer.`);this.byteLength=a,this.sideData=o??{},this.sideData.alpha&&this.sideData.alphaByteLength===void 0&&(this.sideData.alphaByteLength=this.sideData.alpha.byteLength)}get isMetadataOnly(){return this.data===tn}get microsecondTimestamp(){return Math.trunc(Ke*this.timestamp)}get microsecondDuration(){return Math.trunc(Ke*this.duration)}toEncodedVideoChunk(){if(this.isMetadataOnly)throw TypeError(`Metadata-only packets cannot be converted to a video chunk.`);if(typeof EncodedVideoChunk>`u`)throw Error(`EncodedVideoChunk is not available in this environment.`);return new EncodedVideoChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}alphaToEncodedVideoChunk(e=this.type){if(!this.sideData.alpha)throw TypeError(`This packet does not contain alpha side data.`);if(this.isMetadataOnly)throw TypeError(`Metadata-only packets cannot be converted to a video chunk.`);if(typeof EncodedVideoChunk>`u`)throw Error(`EncodedVideoChunk is not available in this environment.`);return new EncodedVideoChunk({data:this.sideData.alpha,type:e,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}toEncodedAudioChunk(){if(this.isMetadataOnly)throw TypeError(`Metadata-only packets cannot be converted to an audio chunk.`);if(typeof EncodedAudioChunk>`u`)throw Error(`EncodedAudioChunk is not available in this environment.`);return new EncodedAudioChunk({data:this.data,type:this.type,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration})}static fromEncodedChunk(t,n){if(!(t instanceof EncodedVideoChunk||t instanceof EncodedAudioChunk))throw TypeError(`chunk must be an EncodedVideoChunk or EncodedAudioChunk.`);let r=new Uint8Array(t.byteLength);return t.copyTo(r),new e(r,t.type,t.timestamp/1e6,(t.duration??0)/1e6,void 0,void 0,n)}clone(t){if(t!==void 0&&(typeof t!=`object`||!t))throw TypeError(`options, when provided, must be an object.`);if(t?.data!==void 0&&!(t.data instanceof Uint8Array))throw TypeError(`options.data, when provided, must be a Uint8Array.`);if(t?.type!==void 0&&t.type!==`key`&&t.type!==`delta`)throw TypeError(`options.type, when provided, must be either "key" or "delta".`);if(t?.timestamp!==void 0&&!Number.isFinite(t.timestamp))throw TypeError(`options.timestamp, when provided, must be a number.`);if(t?.duration!==void 0&&!Number.isFinite(t.duration))throw TypeError(`options.duration, when provided, must be a number.`);if(t?.sequenceNumber!==void 0&&!Number.isFinite(t.sequenceNumber))throw TypeError(`options.sequenceNumber, when provided, must be a number.`);if(t?.sideData!==void 0&&(typeof t.sideData!=`object`||t.sideData===null))throw TypeError(`options.sideData, when provided, must be an object.`);return new e(t?.data??this.data,t?.type??this.type,t?.timestamp??this.timestamp,t?.duration??this.duration,t?.sequenceNumber??this.sequenceNumber,t?.data?.byteLength??this.byteLength,t?.sideData??this.sideData)}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const rn=e=>{let t=(e.hasVideo?`video/`:e.hasAudio?`audio/`:`application/`)+(e.isQuickTime?`quicktime`:`mp4`);if(e.codecStrings.length>0){let n=[...new Set(e.codecStrings)];t+=`; codecs="${n.join(`, `)}"`}return t},an=e=>{if(e.length<24)throw Error(`Invalid pssh box: too small.`);let t=M(e),n=0,r=t.getUint8(n);n+=1,n+=3;let i=Ce(e.subarray(n,n+16));n+=16;let a=null;if(r>0){let r=t.getUint32(n);if(n+=4,n+16*r+4>e.length)throw Error(`Invalid pssh box: key ID count exceeds box size.`);if(r>0){a=[];for(let t=0;t<r;t++)a.push(Ce(e.subarray(n,n+16))),n+=16}}let o=t.getUint32(n);return n+=4,{systemId:i,keyIds:a,data:e.slice(n,n+o)}},on=(e,t)=>{if(e.systemId!==t.systemId||!st(e.data,t.data))return!1;let n=e.keyIds,r=t.keyIds;return!n||!r?n===r:n.length===r.length&&n.every((e,t)=>e===r[t])},sn=e=>{
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
let t=J(e),n=Y(e,4),r=8;t===1&&(t=Ho(e),r=16);let i=t-r;return i<0?null:{name:n,totalSize:t,headerSize:r,contentSize:i}},cn=e=>zo(e)/65536,ln=e=>zo(e)/1073741824,un=e=>{let t=0;for(let n=0;n<4;n++){t<<=7;let n=K(e);if(t|=n&127,!(n&128))break}return t},dn=e=>{if(K(e)!==3)throw Error(`Invalid esds: expected ES_Descriptor.`);un(e),e.skip(2);let t=K(e),n=!!(t&128),r=!!(t&64),i=!!(t&32);if(n&&e.skip(2),r){let t=K(e);e.skip(t)}if(i&&e.skip(2),K(e)!==4)throw Error(`Invalid esds: expected DecoderConfigDescriptor.`);let a=un(e),o=e.filePos,s=K(e);e.skip(12);let c=null;if(a>e.filePos-o){if(K(e)!==5)throw Error(`Invalid esds: expected DecoderSpecificInfo.`);let t=un(e);c=G(e,t)}return{objectTypeIndication:s,decoderSpecificInfo:c}},fn=e=>{let t=q(e);return e.skip(2),t=Math.min(t,e.remainingLength),N.decode(G(e,t))},pn=e=>{let t=sn(e);if(!t||t.name!==`data`||t.contentSize<8||e.remainingLength<8)return null;let n=J(e);e.skip(4);let r=G(e,t.contentSize-8);switch(n){case 1:return N.decode(r);case 2:return new le(`utf-16be`).decode(r);case 13:return new Tt(r,`image/jpeg`);case 14:return new Tt(r,`image/png`);case 27:return new Tt(r,`image/bmp`);default:return r}},mn=/* @__PURE__ */ new Uint32Array(256),hn=/* @__PURE__ */ new Uint32Array(256),gn=/* @__PURE__ */ new Uint32Array(256),_n=/* @__PURE__ */ new Uint32Array(256),vn=/* @__PURE__ */ new Uint32Array(256),z=/* @__PURE__ */ new Uint32Array(256),yn=/* @__PURE__ */ new Uint32Array(10)
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;let bn=!1;const xn=()=>{let e=/* @__PURE__ */ new Uint8Array(256),t=/* @__PURE__ */ new Uint8Array(256),n=/* @__PURE__ */ new Uint8Array(256);for(let e=0,r=1;e<256;e++)n[e]=r,t[r]=e,r=r^r<<1^(r&128?283:0);let r=(e,r)=>e&&r?n[(t[e]+t[r])%255]:0;e[0]=99;for(let r=1;r<256;r++){let i=n[255-t[r]],a=i^i<<1^i<<2^i<<3^i<<4;a=a>>>8^a&255^99,e[r]=a}for(let t=0;t<256;t++){let n=e[t],i=e.indexOf(t);mn[t]=n<<24|n<<16|n<<8|n,z[t]=i<<24|i<<16|i<<8|i;let a=r(i,14),o=r(i,9),s=r(i,13),c=r(i,11),l=a<<24|o<<16|s<<8|c;hn[t]=l,gn[t]=l>>>8|l<<24,_n[t]=l>>>16|l<<16,vn[t]=l>>>24|l<<8}let i=1;for(let e=0;e<10;e++)yn[e]=i<<24,i=i<<1^(i&128?283:0);bn=!0};var Sn=class{constructor(){this.roundkey=/* @__PURE__ */ new Uint32Array(44),this.iv=new Uint32Array(16/Uint32Array.BYTES_PER_ELEMENT),this.in=/* @__PURE__ */ new Uint8Array(16),this.out=/* @__PURE__ */ new Uint8Array(16),this.inView=new DataView(this.in.buffer),this.outView=new DataView(this.out.buffer)}init({key:e,iv:t}){C(e.byteLength===16),C(t.byteLength===16),bn||xn();let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=new DataView(t.buffer,t.byteOffset,t.byteLength);this.roundkey[0]=n.getUint32(0,!1),this.roundkey[1]=n.getUint32(4,!1),this.roundkey[2]=n.getUint32(8,!1),this.roundkey[3]=n.getUint32(12,!1),this.iv[0]=r.getUint32(0,!1),this.iv[1]=r.getUint32(4,!1),this.iv[2]=r.getUint32(8,!1),this.iv[3]=r.getUint32(12,!1);for(let e=4;e<44;e+=4){let t=this.roundkey[e-1];this.roundkey[e]=this.roundkey[e-4]^mn[t>>>16&255]&4278190080^mn[t>>>8&255]&16711680^mn[t>>>0&255]&65280^mn[t>>>24&255]&255^yn[e/4-1],this.roundkey[e+1]=this.roundkey[e-3]^this.roundkey[e],this.roundkey[e+2]=this.roundkey[e-2]^this.roundkey[e+1],this.roundkey[e+3]=this.roundkey[e-1]^this.roundkey[e+2]}for(let e=0,t=40;e<t;e+=4,t-=4)for(let n=0;n<4;n++){let r=this.roundkey[e+n];this.roundkey[e+n]=this.roundkey[t+n],this.roundkey[t+n]=r}for(let e=4;e<40;e+=4)for(let t=0;t<4;t++){let n=this.roundkey[e+t];this.roundkey[e+t]=hn[mn[n>>>24&255]&255]^gn[mn[n>>>16&255]&255]^_n[mn[n>>>8&255]&255]^vn[mn[n>>>0&255]&255]}}decrypt(){let e=this.inView.getUint32(0,!1)^this.roundkey[0],t=this.inView.getUint32(4,!1)^this.roundkey[1],n=this.inView.getUint32(8,!1)^this.roundkey[2],r=this.inView.getUint32(12,!1)^this.roundkey[3],i=this.inView.getUint32(0,!1),a=this.inView.getUint32(4,!1),o=this.inView.getUint32(8,!1),s=this.inView.getUint32(12,!1),c,l,u,d;for(let i=1;i<10;i++){let a=i*4;c=hn[e>>>24]^gn[r>>>16&255]^_n[n>>>8&255]^vn[t&255]^this.roundkey[a],l=hn[t>>>24]^gn[e>>>16&255]^_n[r>>>8&255]^vn[n&255]^this.roundkey[a+1],u=hn[n>>>24]^gn[t>>>16&255]^_n[e>>>8&255]^vn[r&255]^this.roundkey[a+2],d=hn[r>>>24]^gn[n>>>16&255]^_n[t>>>8&255]^vn[e&255]^this.roundkey[a+3],e=c,t=l,n=u,r=d}let f=z[e>>>24&255]&4278190080^z[r>>>16&255]&16711680^z[n>>>8&255]&65280^z[t>>>0&255]&255^this.roundkey[40],p=z[t>>>24&255]&4278190080^z[e>>>16&255]&16711680^z[r>>>8&255]&65280^z[n>>>0&255]&255^this.roundkey[41],m=z[n>>>24&255]&4278190080^z[t>>>16&255]&16711680^z[e>>>8&255]&65280^z[r>>>0&255]&255^this.roundkey[42],h=z[r>>>24&255]&4278190080^z[n>>>16&255]&16711680^z[t>>>8&255]&65280^z[e>>>0&255]&255^this.roundkey[43];this.outView.setUint32(0,f^this.iv[0],!1),this.outView.setUint32(4,p^this.iv[1],!1),this.outView.setUint32(8,m^this.iv[2],!1),this.outView.setUint32(12,h^this.iv[3],!1),this.iv[0]=i,this.iv[1]=a,this.iv[2]=o,this.iv[3]=s}};const Cn=(e,t,n)=>{let r=!1,i=!1,a=0,o=2**16,s=new Sn,c=()=>{i||(i=!0,n())};return new ReadableStream({pull:async n=>{try{let i=r?null:Promise.resolve(t());i?.catch(()=>{});let l=o+16,u=e.requestSliceRange(a,0,l);if(I(u)&&(u=await u),!u||u.length===0)throw Error(`Invalid ciphertext.`);let d=u.length;if(d%16!=0)throw Error(`Invalid ciphertext.`);let f=d===l?d-16:d,p=G(u,f),m=new Uint8Array(f);i&&(s.init(await i),r=!0);for(let e=0;e<f;e+=16)s.in.set(p.subarray(e,e+16)),s.decrypt(),m.set(s.out,e);if(f<d)n.enqueue(m),a+=f;else{let e=m[f-1];if(e===0||e>16)throw Error(`Invalid PKCS#7 padding. Incorrect key or corrupted data.`);let t=m.subarray(0,f-e);n.enqueue(t),n.close(),c()}}catch(e){throw c(),e}},cancel:()=>{c()}})},wn=[2,1,1,2,2,2,2,1,1,2,2,1,1]
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;var Tn=class e extends en{constructor(e){super(e),this.moovSlice=null,this.currentTrack=null,this.tracks=[],this.idToTrack=/* @__PURE__ */ new Map,this.metadataPromise=null,this.movieTimescale=-1,this.movieDurationInTimescale=-1,this.movieMatrix=D,this.isQuickTime=!1,this.metadataTags={},this.currentMetadataKeys=null,this.isFragmented=!1,this.fragmentTrackDefaults=/* @__PURE__ */ new Map,this.psshBoxes=[],this.currentFragment=null,this.isReadingTraf=!1,this.currentFragmentTrackState=null,this.lastReadFragment=null,this.fragmentSummaries=/* @__PURE__ */ new Map,this.decryptionKeyCache=/* @__PURE__ */ new Map,this.boxNestingDepth=0,this.reader=e._reader}async getTrackBackings(){return await this.readMetadata(),this.tracks.map(e=>e.trackBacking)}async getMimeType(){await this.readMetadata();let e=await this.getTrackBackings(),t=await Promise.all(e.map(e=>e.getDecoderConfig().then(e=>e?.codec??null)));return rn({isQuickTime:this.isQuickTime,hasVideo:this.tracks.some(e=>e.info?.type===`video`),hasAudio:this.tracks.some(e=>e.info?.type===`audio`),codecStrings:t.filter(Boolean)})}async getMetadataTags(){return await this.readMetadata(),this.metadataTags}readMetadata(){return this.metadataPromise??=(async()=>{let e=0,t=!1,n=!1;for(;;){let r=this.reader.requestSliceRange(e,8,16);if(I(r)&&(r=await r),!r)break;let i=e,a=sn(r);if(!a)break;if((a.name===`ftyp`||a.name===`styp`)&&r.remainingLength>=4){let e=Y(r,4);this.isQuickTime=e===`qt  `}else if(a.name===`moov`){let e=this.reader.requestSlice(r.filePos,a.contentSize);if(I(e)&&(e=await e),!e)break;if(this.moovSlice=e,this.readContiguousBoxes(this.moovSlice),this.movieTimescale===-1)throw Error(`Invalid moov box: missing mvhd box.`);let o=this.metadataTags.raw?.iTunSMPB;for(let e of this.tracks){if(typeof o==`string`&&e.info?.type===`audio`&&e.info.codec===`aac`&&e.timestampOffset===0){let t=Number.parseInt(o.trim().split(/\s+/)[1]??``,16);if(t>0){let n=t/e.info.sampleRate;e.timestampOffset=Math.round(n*e.timescale)}}let t=e.editListPreviousSegmentDurations/this.movieTimescale;e.timestampOffset-=Math.round(t*e.timescale)}t=this.isFragmented&&this.reader.fileSize!==null&&this.reader.fileSize>i+a.totalSize,n=!0;break}else if(a.name===`moof`){if(!this.input._initInput)throw Error(`"moof" box encountered with no "moov" box present; this file is likely a Segment as described in ISO/IEC 14496-12 Section 8.16. A separate init file that contains a "moov" box is required to read this file, please provide it using InputOptions.initInput.`);await this.copyMetadataFromInitInput(this.input._initInput),t=!1,n=!0;break}e=i+a.totalSize}if(!n){if(!this.input._initInput)throw Error(`No "moov" box found; the file is invalid or incomplete.`);await this.copyMetadataFromInitInput(this.input._initInput)}if(t){C(this.reader.fileSize!==null);let e=this.reader.requestSlice(this.reader.fileSize-4,4);I(e)&&(e=await e),C(e);let t=J(e),n=this.reader.fileSize-t;if(n>=0&&n<=this.reader.fileSize-16){let e=this.reader.requestSliceRange(n,8,16);if(I(e)&&(e=await e),e){let t=sn(e);if(t&&t.name===`mfra`){let n=this.reader.requestSlice(e.filePos,t.contentSize);I(n)&&(n=await n),n&&this.readContiguousBoxes(n)}}}}for(let e of this.tracks){let t=e.fragmentLookupTable;t.sort((e,t)=>e.timestamp-t.timestamp);let n=0;for(let e of t)(n===0||e.timestamp!==t[n-1].timestamp)&&(t[n++]=e);t.length=n}})()}async copyMetadataFromInitInput(t){let n=await t._getDemuxer();if(n.constructor!==e)throw Error(`Init input must match the input's format.`);await n.readMetadata(),this.movieTimescale=n.movieTimescale,this.movieDurationInTimescale=n.movieDurationInTimescale,this.movieMatrix=n.movieMatrix,this.metadataTags=n.metadataTags,this.isFragmented=!0,this.fragmentTrackDefaults=n.fragmentTrackDefaults,this.psshBoxes=n.psshBoxes;for(let e of n.tracks){let t={id:e.id,demuxer:this,trackBacking:null,disposition:e.disposition,timescale:e.timescale,durationInMediaTimescale:e.durationInMediaTimescale,durationInMovieTimescale:e.durationInMovieTimescale,matrix:e.matrix,internalCodecId:e.internalCodecId,name:e.name,languageCode:e.languageCode,sampleTableByteOffset:null,sampleTable:null,fragmentLookupTable:[],fragmentPositionCache:[],editListPreviousSegmentDurations:e.editListPreviousSegmentDurations,timestampOffset:e.timestampOffset,encryptionInfo:e.encryptionInfo,encryptionAuxInfo:null,frmaCodecString:null,maxBitrate:e.maxBitrate,avgBitrate:e.avgBitrate,info:e.info};e.trackBacking&&(C(t.info),t.info.type===`video`&&t.info.width!==-1?(t.trackBacking=new Dn(t),this.tracks.push(t),this.idToTrack.set(t.id,t)):t.info.type===`audio`&&t.info.numberOfChannels!==-1&&(t.trackBacking=new On(t),this.tracks.push(t),this.idToTrack.set(t.id,t)))}}getSampleTableForTrack(e){if(e.sampleTable)return e.sampleTable;let t={sampleTimingEntries:[],sampleCompositionTimeOffsets:[],sampleSizes:[],sampleCount:0,cumulativeSampleSizes:null,keySampleIndices:null,chunkOffsets:[],sampleToChunk:[],sortedCompositionTimeOffsets:null};if(e.sampleTable=t,e.sampleTableByteOffset===null)return t;C(this.moovSlice);let n=this.moovSlice.slice(e.sampleTableByteOffset);this.currentTrack=e;try{this.traverseBox(n)}catch(t){throw e.sampleTable=null,t}finally{this.currentTrack=null}let r=O(t.sampleTimingEntries),i=P(t.sampleToChunk,t.chunkOffsets.length-1,e=>e.startChunkIndex),a=t.sampleToChunk[i];if(t.sampleCount=Math.min(t.sampleCount,r?r.startIndex+r.count:0,a?a.startSampleIndex+(t.chunkOffsets.length-a.startChunkIndex)*a.samplesPerChunk:0),Vn(t.sampleTimingEntries,t.sampleCount),Vn(t.sampleCompositionTimeOffsets,t.sampleCount),e.info?.type===`audio`&&e.info.codec&&vc.includes(e.info.codec)&&t.sampleCompositionTimeOffsets.length===0&&t.sampleTimingEntries.length>0){C(e.info?.type===`audio`);let n=Nc(e.info.codec),r=[],i=[];for(let a=0;a<t.sampleToChunk.length;a++){let o=t.sampleToChunk[a],s=t.sampleToChunk[a+1],c=Math.min(s?s.startChunkIndex:1/0,t.chunkOffsets.length)-o.startChunkIndex,l=i.length;for(let a=0;a<c;a++){let s=o.startSampleIndex+a*o.samplesPerChunk,c=s+o.samplesPerChunk,l=P(t.sampleTimingEntries,s,e=>e.startIndex),u=t.sampleTimingEntries[l],d=P(t.sampleTimingEntries,c,e=>e.startIndex),f=t.sampleTimingEntries[d],p=u.startDecodeTimestamp+(s-u.startIndex)*u.delta,m=f.startDecodeTimestamp+(c-f.startIndex)*f.delta-p,h=O(r);h&&h.delta===m?h.count++:r.push({startIndex:i.length,startDecodeTimestamp:p,count:1,delta:m});let g=Math.round(m*e.info.sampleRate/e.timescale)*n.sampleSize*e.info.numberOfChannels;i.push(g)}o.startSampleIndex=l,o.samplesPerChunk=1}t.sampleTimingEntries=r,t.sampleSizes=i,t.sampleCount=i.length}if(t.sampleCompositionTimeOffsets.length>0){let e=t.sampleCompositionTimeOffsets,n=O(e),r=n.startIndex+n.count;r<t.sampleCount&&e.push({startIndex:r,count:t.sampleCount-r,offset:0,startTimestamp:-1,lastTimestamp:-1,maxLastTimestamp:-1});let i=e.filter(e=>e.count>0),a=t.sampleTimingEntries,o=0,s=e=>{for(;o+1<a.length&&a[o+1].startIndex<=e;)o++;let t=a[o];return t.startDecodeTimestamp+(e-t.startIndex)*t.delta};for(let e of i){let t=e.startIndex+e.count-1;e.startTimestamp=s(e.startIndex)+e.offset,e.lastTimestamp=s(t)+e.offset}i.sort((e,t)=>e.startTimestamp-t.startTimestamp||e.startIndex-t.startIndex);let c=-1/0;for(let e of i)c=Math.max(c,e.lastTimestamp),e.maxLastTimestamp=c;t.sortedCompositionTimeOffsets=i}if(t.sampleSizes.length>1){t.cumulativeSampleSizes=[0];for(let e=0;e<t.sampleSizes.length;e++)t.cumulativeSampleSizes.push(t.cumulativeSampleSizes[e]+t.sampleSizes[e])}return t}readFragment(e){if(this.lastReadFragment?.moofOffset===e)return this.lastReadFragment.promise;let t=(async()=>{let t=this.reader.requestSliceRange(e,8,16);I(t)&&(t=await t),C(t);let n=sn(t);C(n?.name===`moof`);let r=this.reader.requestSlice(e,n.totalSize);if(I(r)&&(r=await r),!r)return null;this.traverseBox(r);let i=this.currentFragment;C(i&&i.moofOffset===e),this.currentFragment=null,this.fragmentSummaries.set(e,{moofSize:i.moofSize,trackIds:new Set(i.trackData.keys())});for(let[,e]of i.trackData){let t=e.track,{fragmentPositionCache:n}=t;if(!e.startTimestampIsFinal){let r=Ee(t.fragmentLookupTable,i.moofOffset,e=>e.moofOffset),a=t.fragmentLookupTable[r];if(a&&e.trunSampleCounts.length>=a.trunNumber&&e.trunSampleCounts[a.trunNumber-1]>=a.sampleNumber){let t=0;for(let n=1;n<a.trunNumber;n++)t+=e.trunSampleCounts[n-1];t+=a.sampleNumber-1;let n=e.samples[t];C(n);let r=a.timestamp-n.presentationTimestamp;Rn(e,r)}else{let r=P(n,i.moofOffset-1,e=>e.moofOffset);if(r!==-1){let t=n[r];Rn(e,t.endDecodeTimestamp)}else{let n=O(this.getSampleTableForTrack(t).sampleTimingEntries);if(n){let{startDecodeTimestamp:t,count:r,delta:i}=n;Rn(e,t+r*i)}}}e.startTimestampIsFinal=!0}let r=P(n,e.startTimestamp,e=>e.startTimestamp),a=n[r],o=n[r+1];if((!a||a.moofOffset<i.moofOffset)&&(!o||o.moofOffset>i.moofOffset)&&n.splice(r+1,0,{moofOffset:i.moofOffset,startTimestamp:e.startTimestamp,endDecodeTimestamp:e.endDecodeTimestamp,hasKeyFrame:e.firstKeyFrameTimestamp!==null}),e.encryptionAuxInfo&&t.encryptionInfo){let n=await Un(this.reader,t.encryptionInfo,e.encryptionAuxInfo);for(let t=0;t<Math.min(e.samples.length,n.length);t++){let r=n[t];e.samples[t].encryption=r}}}return i})();return this.lastReadFragment={moofOffset:e,promise:t},t.catch(()=>{this.lastReadFragment?.promise===t&&(this.lastReadFragment=null)}),t}readContiguousBoxes(e){if(this.boxNestingDepth===64)throw Error(`Invalid file: boxes are nested too deeply.`);let t=e.filePos;this.boxNestingDepth++;try{for(;e.filePos-t<=e.length-8&&this.traverseBox(e););}finally{this.boxNestingDepth--}}*iterateContiguousBoxes(e){let t=e.filePos;for(;e.filePos-t<=e.length-8;){let t=e.filePos,n=sn(e);if(!n)break;yield{boxInfo:n,slice:e},e.filePos=t+n.totalSize}}traverseBox(e){let t=e.filePos,n=sn(e);if(!n)return!1;let r=e.filePos,i=t+n.totalSize;switch(n.name){case`mdia`:case`minf`:case`dinf`:case`mfra`:case`edts`:case`sinf`:case`schi`:this.readContiguousBoxes(e.slice(r,n.contentSize));break;case`mvhd`:{let t=K(e);e.skip(3);let n;if(t===1?(n=Ho(e),e.skip(8),this.movieTimescale=J(e),this.movieDurationInTimescale=Ho(e)):(n=J(e),e.skip(4),this.movieTimescale=J(e),this.movieDurationInTimescale=J(e)),n!==0&&(this.metadataTags.creationTime=/* @__PURE__ */ new Date(1e3*(n-2082844800))),this.movieTimescale===0)throw Error(`Invalid mvhd box: timescale must not be 0.`);e.skip(16),this.movieMatrix=zn(e)}break;case`trak`:{if(this.currentFragment||this.currentTrack)break;let t={id:-1,demuxer:this,trackBacking:null,disposition:{...Dt,primary:!1},info:null,timescale:-1,durationInMovieTimescale:-1,durationInMediaTimescale:-1,matrix:D,internalCodecId:null,name:null,languageCode:`und`,sampleTableByteOffset:-1,sampleTable:null,fragmentLookupTable:[],fragmentPositionCache:[],editListPreviousSegmentDurations:0,timestampOffset:0,encryptionInfo:null,encryptionAuxInfo:null,frmaCodecString:null,maxBitrate:null,avgBitrate:null};this.currentTrack=t,this.readContiguousBoxes(e.slice(r,n.contentSize)),t.id!==-1&&t.timescale!==-1&&t.info!==null&&t.sampleTableByteOffset!==-1&&(t.info.type===`video`&&t.info.width!==-1?(t.trackBacking=new Dn(t),this.tracks.push(t),this.idToTrack.set(t.id,t)):t.info.type===`audio`&&t.info.numberOfChannels!==-1&&(t.trackBacking=new On(t),this.tracks.push(t),this.idToTrack.set(t.id,t))),this.currentTrack=null}break;case`tkhd`:{let t=this.currentTrack;if(!t||this.currentFragment)break;let n=K(e),r=!!(Fo(e)&1);if(t.disposition.default=r,n===0)e.skip(8),t.id=J(e),e.skip(4),t.durationInMovieTimescale=J(e);else if(n===1)e.skip(16),t.id=J(e),e.skip(4),t.durationInMovieTimescale=Ho(e);else throw Error(`Incorrect track header version ${n}.`);e.skip(16);let i=zn(e);t.matrix=oe(i,this.movieMatrix)}break;case`elst`:{let t=this.currentTrack;if(!t)break;let n=K(e);e.skip(3);let r=!1,i=0,a=J(e);for(let o=0;o<a;o++){let a=n===1?Ho(e):J(e),o=n===1?Uo(e):zo(e),s=cn(e);if(r){L._warn(`Unsupported edit list: multiple edits are not currently supported. Only using first edit.`);break}if(o===-1)i+=a;else{if(s!==1){L._warn(`Unsupported edit list entry: media rate must be 1.`);break}t.editListPreviousSegmentDurations=i,t.timestampOffset=o,r=!0}}}break;case`mdhd`:{let t=this.currentTrack;if(!t)break;let n=K(e);if(e.skip(3),n===0?(e.skip(8),t.timescale=J(e),t.durationInMediaTimescale=J(e)):n===1&&(e.skip(16),t.timescale=J(e),t.durationInMediaTimescale=Ho(e)),t.durationInMediaTimescale===2**(n===1?64:32)-1&&(t.durationInMediaTimescale=-1),t.timescale===0)throw Error(`Invalid mdhd box: timescale must not be 0.`);let r=q(e);if(r>0){t.languageCode=``;for(let e=0;e<3;e++)t.languageCode=String.fromCharCode(96+(r&31))+t.languageCode,r>>=5;Ge(t.languageCode)||(t.languageCode=`und`)}}break;case`hdlr`:{let t=this.currentTrack;if(!t)break;e.skip(8);let n=Y(e,4);n===`vide`?t.info={type:`video`,width:-1,height:-1,squarePixelWidth:-1,squarePixelHeight:-1,codec:null,codecDescription:null,colorSpace:{...ye},avcType:null,avcCodecInfo:null,hevcType:null,hevcCodecInfo:null,vp9CodecInfo:null,av1CodecInfo:null,proresCodecInfo:null,proresFormat:null}:n===`soun`&&(t.info={type:`audio`,numberOfChannels:-1,sampleRate:-1,codec:null,codecDescription:null,aacCodecInfo:null,dtsFormat:null,pcmLittleEndian:!1,pcmSampleSize:null})}break;case`stbl`:{let i=this.currentTrack;if(!i)break;i.sampleTableByteOffset=t,this.readContiguousBoxes(e.slice(r,n.contentSize))}break;case`stsd`:{let t=this.currentTrack;if(!t||t.info===null||t.sampleTable)break;let n=K(e);e.skip(3);let r=J(e);for(let i=0;i<r;i++){let r=e.filePos,i=sn(e);if(!i)break;t.internalCodecId=i.name;let a=i.name.toLowerCase();if(t.info.type===`video`){e.skip(24),t.info.width=q(e),t.info.height=q(e),t.info.squarePixelWidth=t.info.width,t.info.squarePixelHeight=t.info.height,e.skip(50),t.frmaCodecString=null,this.readContiguousBoxes(e.slice(e.filePos,r+i.totalSize-e.filePos));let n=a===`encv`?t.frmaCodecString:a;t.frmaCodecString=null,n===`avc1`||n===`avc3`||n===`aivx`||n===`xalg`||n===`avlg`?(t.info.codec=`avc`,t.info.avcType=n===`avc3`||n===`aivx`?3:1):n===`hvc1`||n===`hev1`?(t.info.codec=`hevc`,t.info.hevcType=n):n===`vp08`?t.info.codec=`vp8`:n===`vp09`?t.info.codec=`vp9`:n===`av01`?t.info.codec=`av1`:wc.includes(a)?(t.info.codec=`prores`,t.info.proresFormat=a):n===null?L._warn(`Unknown encrypted video codec due to missing frma box.`):L._warn(`Unsupported video codec (sample entry type '${i.name}').`)}else{e.skip(8);let o=q(e);e.skip(6);let s=q(e),c=q(e);e.skip(4);let l=J(e)/65536,u=null;n===0&&o>0&&(o===1?(e.skip(4),c=8*J(e),e.skip(8)):o===2&&(e.skip(4),l=Ko(e),s=J(e),e.skip(4),c=J(e),u=J(e),e.skip(8))),t.info.numberOfChannels=s,t.info.sampleRate=l||t.timescale,t.frmaCodecString=null,this.readContiguousBoxes(e.slice(e.filePos,r+i.totalSize-e.filePos));let d=a===`enca`?t.frmaCodecString:a;if(t.frmaCodecString=null,d!==`mp4a`){if(d===`.mp3`)t.info.codec=`mp3`;else if(d===`opus`)t.info.codec=`opus`,t.info.sampleRate=Ac;else if(d===`flac`)t.info.codec=`flac`;else if(d===`ulaw`)t.info.codec=`ulaw`;else if(d===`alaw`)t.info.codec=`alaw`;else if(d===`ac-3`)t.info.codec=`ac3`;else if(d===`ec-3`)t.info.codec=`eac3`;else if(Tc.includes(d))t.info.codec=`dts`,t.info.dtsFormat=d;else if(d===`mlpa`)t.info.codec=`truehd`;else if(d===`twos`)c===8?t.info.codec=`pcm-s8`:c===16?t.info.codec=t.info.pcmLittleEndian?`pcm-s16`:`pcm-s16be`:(L._warn(`Unsupported sample size ${c} for codec 'twos'.`),t.info.codec=null);else if(d===`sowt`)c===8?t.info.codec=`pcm-s8`:c===16?t.info.codec=`pcm-s16`:(L._warn(`Unsupported sample size ${c} for codec 'sowt'.`),t.info.codec=null);else if(d===`raw `)t.info.codec=`pcm-u8`;else if(d===`in24`)t.info.codec=t.info.pcmLittleEndian?`pcm-s24`:`pcm-s24be`;else if(d===`in32`)t.info.codec=t.info.pcmLittleEndian?`pcm-s32`:`pcm-s32be`;else if(d===`fl32`)t.info.codec=t.info.pcmLittleEndian?`pcm-f32`:`pcm-f32be`;else if(d===`fl64`)t.info.codec=t.info.pcmLittleEndian?`pcm-f64`:`pcm-f64be`;else if(d===`ipcm`){let e=t.info.pcmSampleSize;t.info.pcmLittleEndian?e===16?t.info.codec=`pcm-s16`:e===24?t.info.codec=`pcm-s24`:e===32?t.info.codec=`pcm-s32`:(L._warn(`Invalid ipcm sample size ${e}.`),t.info.codec=null):e===16?t.info.codec=`pcm-s16be`:e===24?t.info.codec=`pcm-s24be`:e===32?t.info.codec=`pcm-s32be`:(L._warn(`Invalid ipcm sample size ${e}.`),t.info.codec=null)}else if(d===`fpcm`){let e=t.info.pcmSampleSize;t.info.pcmLittleEndian?e===32?t.info.codec=`pcm-f32`:e===64?t.info.codec=`pcm-f64`:(L._warn(`Invalid fpcm sample size ${e}.`),t.info.codec=null):e===32?t.info.codec=`pcm-f32be`:e===64?t.info.codec=`pcm-f64be`:(L._warn(`Invalid fpcm sample size ${e}.`),t.info.codec=null)}else if(d===`lpcm`&&u!==null){let e=c+7>>3,n=!!(u&1),r=!!(u&2),i=u&4?-1:0;c>0&&c<=64&&(n?c===32?t.info.codec=r?`pcm-f32be`:`pcm-f32`:c===64&&(t.info.codec=r?`pcm-f64be`:`pcm-f64`):i&1<<e-1?e===1?t.info.codec=`pcm-s8`:e===2?t.info.codec=r?`pcm-s16be`:`pcm-s16`:e===3?t.info.codec=r?`pcm-s24be`:`pcm-s24`:e===4&&(t.info.codec=r?`pcm-s32be`:`pcm-s32`):e===1&&(t.info.codec=`pcm-u8`)),t.info.codec===null&&L._warn(`Unsupported PCM format.`)}else d===null?L._warn(`Unknown encrypted audio codec due to missing frma box.`):L._warn(`Unsupported audio codec (sample entry type '${i.name}').`)}}e.filePos=r+i.totalSize}}break;case`frma`:{let t=this.currentTrack;if(!t)break;t.frmaCodecString=Y(e,4).toLowerCase()}break;case`schm`:{let t=this.currentTrack;if(!t)break;e.skip(4);let n=Y(e,4);n===`cenc`||n===`cens`||n===`cbcs`?t.encryptionInfo={scheme:n,defaultKid:null,defaultIsProtected:null,defaultPerSampleIvSize:null,defaultConstantIv:null,defaultCryptByteBlock:null,defaultSkipByteBlock:null}:L._warn(`Unsupported encryption scheme '${n}'.`)}break;case`tenc`:{let t=this.currentTrack;if(!t||!t.encryptionInfo)break;let n=K(e);e.skip(3),e.skip(1);let r=K(e);if(n>0?(t.encryptionInfo.defaultCryptByteBlock=r>>4,t.encryptionInfo.defaultSkipByteBlock=r&15):(t.encryptionInfo.defaultCryptByteBlock=0,t.encryptionInfo.defaultSkipByteBlock=0),t.encryptionInfo.defaultIsProtected=K(e)!==0,t.encryptionInfo.defaultPerSampleIvSize=K(e),t.encryptionInfo.defaultKid=Ce(G(e,16)),t.encryptionInfo.defaultPerSampleIvSize>16)throw Error(`Invalid tenc box: IV size must not exceed 16 bytes.`);if(t.encryptionInfo.defaultIsProtected&&t.encryptionInfo.defaultPerSampleIvSize===0){let n=K(e);if(n>16)throw Error(`Invalid tenc box: IV size must not exceed 16 bytes.`);let r=/* @__PURE__ */ new Uint8Array(16);r.set(G(e,n),0),t.encryptionInfo.defaultConstantIv=r}}break;case`avcC`:{let t=this.currentTrack;if(!t||t.info?.type!==`video`||n.contentSize===0)break;t.info.codecDescription=G(e,n.contentSize);let r=cs(t.info.codecDescription)?.sequenceParameterSets[0],i=r&&ds(r);i&&Bn(t,i.pixelAspectRatio)}break;case`hvcC`:{let t=this.currentTrack;if(!t||t.info?.type!==`video`||n.contentSize===0)break;t.info.codecDescription=G(e,n.contentSize);let r=Es(t.info.codecDescription)?.arrays.find(e=>e.nalUnitType===Z.SPS_NUT)?.nalUnits[0],i=r&&_s(r);i&&Bn(t,i.pixelAspectRatio)}break;case`vpcC`:{let t=this.currentTrack;if(!t||t.info?.type!==`video`)break;e.skip(4);let n=K(e),r=K(e),i=K(e),a=i>>4,o=i>>1&7,s=i&1,c=K(e),l=K(e),u=K(e);t.info.vp9CodecInfo={profile:n,level:r,bitDepth:a,chromaSubsampling:o,videoFullRangeFlag:s,colourPrimaries:c,transferCharacteristics:l,matrixCoefficients:u}}break;case`av1C`:{let t=this.currentTrack;if(!t||t.info?.type!==`video`)break;e.skip(1);let r=K(e),i=r>>5,a=r&31,o=K(e),s=o>>7,c=o>>6&1,l=o>>5&1,u=o>>4&1,d=o>>3&1,f=o>>2&1,p=o&3,m=i===2&&c?l?12:10:c?10:8;e.skip(1);let h=G(e,n.contentSize-4),g=Ns(h);t.info.av1CodecInfo={profile:i,level:a,tier:s,bitDepth:m,monochrome:u,chromaSubsamplingX:d,chromaSubsamplingY:f,chromaSamplePosition:p,videoFullRangeFlag:g?.videoFullRangeFlag??0,colourPrimaries:g?.colourPrimaries??2,transferCharacteristics:g?.transferCharacteristics??2,matrixCoefficients:g?.matrixCoefficients??2}}break;case`colr`:{let t=this.currentTrack;if(!t||t.info?.type!==`video`)break;let n=Y(e,4);if(n!==`nclx`&&n!==`nclc`)break;let r=q(e),i=q(e),a=q(e),o;n===`nclx`&&(o=!!(K(e)&128)),t.info.colorSpace={primaries:pe[r],transfer:he[i],matrix:_e[a],fullRange:o}}break;case`pasp`:{let t=this.currentTrack;if(!t||t.info?.type!==`video`)break;let n=J(e),r=J(e);n>0&&r>0&&(t.info.squarePixelWidth=t.info.width,t.info.squarePixelHeight=t.info.height,n>r?t.info.squarePixelWidth=Math.round(t.info.width*n/r):t.info.squarePixelHeight=Math.round(t.info.height*r/n))}break;case`btrt`:{let t=this.currentTrack;if(!t)break;e.skip(4);let n=J(e),r=J(e);t.maxBitrate=n>0?n:null,t.avgBitrate=r>0?r:null}break;case`wave`:this.readContiguousBoxes(e.slice(r,n.contentSize));break;case`esds`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;e.skip(4);let{objectTypeIndication:n,decoderSpecificInfo:r}=dn(e);if(n===64||n===103?(t.info.codec=`aac`,t.info.aacCodecInfo={isMpeg2:n===103,objectType:null}):n===105||n===107?t.info.codec=`mp3`:n===221?t.info.codec=`vorbis`:n===169?t.info.codec=`dts`:L._warn(`Unsupported audio codec (objectTypeIndication ${n}) - discarding track.`),r&&(t.info.codecDescription=r,t.info.codec===`aac`)){let e=jt(t.info.codecDescription);e.outputNumberOfChannels!==null&&(t.info.numberOfChannels=e.outputNumberOfChannels),e.outputSampleRate!==null&&(t.info.sampleRate=e.outputSampleRate)}}break;case`enda`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;t.info.pcmLittleEndian=!!(q(e)&255)}break;case`pcmC`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;e.skip(4);let n=K(e);t.info.pcmLittleEndian=!!(n&1),t.info.pcmSampleSize=K(e)}break;case`srat`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;e.skip(4),t.info.sampleRate=J(e)}break;case`dOps`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;e.skip(1);let r=K(e),i=q(e),a=J(e),o=Io(e),s=K(e),c=s===0?/* @__PURE__ */ new Uint8Array:G(e,n.contentSize-11),l=new Uint8Array(19+c.byteLength),u=new DataView(l.buffer);u.setUint32(0,1332770163,!1),u.setUint32(4,1214603620,!1),u.setUint8(8,1),u.setUint8(9,r),u.setUint16(10,i,!0),u.setUint32(12,a,!0),u.setInt16(16,o,!0),u.setUint8(18,s),l.set(c,19),t.info.codecDescription=l,t.info.numberOfChannels=r}break;case`dfLa`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;e.skip(4);let n=e.filePos;for(;e.filePos<i;){let n=K(e),r=Fo(e);if((n&127)===Ws.STREAMINFO){e.skip(10);let n=J(e),r=n>>>12,i=(n>>9&7)+1;t.info.sampleRate=r,t.info.numberOfChannels=i,e.skip(20)}else e.skip(r);if(n&128)break}let r=e.filePos;e.filePos=n;let a=G(e,r-n),o=new Uint8Array(4+a.byteLength);new DataView(o.buffer).setUint32(0,1716281667,!1),o.set(a,4),t.info.codecDescription=o}break;case`dac3`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;let n=new R(G(e,3)),r=n.readBits(2);n.skipBits(8);let i=n.readBits(3),a=n.readBits(1);r<3&&(t.info.sampleRate=Qt[r]),t.info.numberOfChannels=Ks[i]+a}break;case`dec3`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;let r=G(e,n.contentSize),i=$s(r);if(!i){L._warn(`Invalid dec3 box contents, ignoring.`);break}let a=ec(i);a!==null&&(t.info.sampleRate=a),t.info.numberOfChannels=tc(i)}break;case`ddts`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;let r=G(e,Math.min(n.contentSize,20)),i=hc(r);if(!i){L._warn(`Invalid ddts box contents, ignoring.`);break}t.info.sampleRate=i.sampleRate,i.numberOfChannels!==null&&(t.info.numberOfChannels=i.numberOfChannels)}break;case`dmlp`:{let t=this.currentTrack;if(!t||t.info?.type!==`audio`)break;let n=J(e),r=n>>>28;if(r===15){L._warn(`Invalid dmlp box contents, ignoring.`);break}t.info.sampleRate=(r&8?44100:48e3)<<(r&7);let i=n>>>15&31,a=n&8191||i,o=0;for(let e=0;e<wn.length;e++)a&1<<e&&(o+=wn[e]);t.info.numberOfChannels=o}break;case`stts`:{let t=this.currentTrack;if(!t||!t.sampleTable)break;e.skip(4);let n=J(e),r=0,i=0;for(let a=0;a<n;a++){let n=J(e),a=J(e);t.sampleTable.sampleTimingEntries.push({startIndex:r,startDecodeTimestamp:i,count:n,delta:a}),r+=n,i+=n*a}}break;case`ctts`:{let t=this.currentTrack;if(!t||!t.sampleTable)break;e.skip(4);let n=J(e),r=0;for(let i=0;i<n;i++){let n=J(e),i=zo(e);t.sampleTable.sampleCompositionTimeOffsets.push({startIndex:r,count:n,offset:i,startTimestamp:-1,lastTimestamp:-1,maxLastTimestamp:-1}),r+=n}}break;case`stsz`:{let t=this.currentTrack;if(!t||!t.sampleTable)break;e.skip(4);let n=J(e),r=J(e);if(n===0)for(let n=0;n<r;n++){let n=J(e);t.sampleTable.sampleSizes.push(n)}else t.sampleTable.sampleSizes.push(n);t.sampleTable.sampleCount=r}break;case`stz2`:{let t=this.currentTrack;if(!t||!t.sampleTable)break;e.skip(4),e.skip(3);let n=K(e),r=J(e);if(n!==4&&n!==8&&n!==16)throw Error(`Invalid stz2 box: unsupported field size ${n}.`);let i=new R(G(e,Math.ceil(r*n/8)));for(let e=0;e<r;e++){let e=i.readBits(n);t.sampleTable.sampleSizes.push(e)}t.sampleTable.sampleCount=r}break;case`stss`:{let t=this.currentTrack;if(!t||!t.sampleTable)break;e.skip(4),t.sampleTable.keySampleIndices=[];let n=J(e);for(let r=0;r<n;r++){let n=J(e)-1;t.sampleTable.keySampleIndices.push(n)}t.sampleTable.keySampleIndices.sort((e,t)=>e-t),t.sampleTable.keySampleIndices[0]!==0&&t.sampleTable.keySampleIndices.unshift(0)}break;case`stsc`:{let t=this.currentTrack;if(!t||!t.sampleTable)break;e.skip(4);let n=J(e),r=0;for(let i=0;i<n;i++){let n=J(e)-1,i=J(e),a=J(e),o=O(t.sampleTable.sampleToChunk);o&&n<=o.startChunkIndex?r++:t.sampleTable.sampleToChunk.push({startSampleIndex:-1,startChunkIndex:n,samplesPerChunk:i,sampleDescriptionIndex:a})}r>0&&L._warn(`Skipped ${r} invalid stsc entries whose chunk indices weren't strictly increasing.`);let i=0;for(let e=0;e<t.sampleTable.sampleToChunk.length;e++)if(t.sampleTable.sampleToChunk[e].startSampleIndex=i,e<t.sampleTable.sampleToChunk.length-1){let n=t.sampleTable.sampleToChunk[e+1].startChunkIndex-t.sampleTable.sampleToChunk[e].startChunkIndex;i+=n*t.sampleTable.sampleToChunk[e].samplesPerChunk}}break;case`stco`:{let t=this.currentTrack;if(!t||!t.sampleTable)break;e.skip(4);let n=J(e);for(let r=0;r<n;r++){let n=J(e);t.sampleTable.chunkOffsets.push(n)}}break;case`co64`:{let t=this.currentTrack;if(!t||!t.sampleTable)break;e.skip(4);let n=J(e);for(let r=0;r<n;r++){let n=Ho(e);t.sampleTable.chunkOffsets.push(n)}}break;case`mvex`:this.isFragmented=!0,this.readContiguousBoxes(e.slice(r,n.contentSize));break;case`mehd`:{let t=K(e);e.skip(3);let n=t===1?Ho(e):J(e);this.movieDurationInTimescale=n}break;case`trex`:{e.skip(4);let t=J(e),n=J(e),r=J(e),i=J(e),a=J(e);this.fragmentTrackDefaults.set(t,{trackId:t,defaultSampleDescriptionIndex:n,defaultSampleDuration:r,defaultSampleSize:i,defaultSampleFlags:a})}break;case`tfra`:{let t=K(e);e.skip(3);let n=J(e),r=this.idToTrack.get(n);if(!r)break;let i=J(e),a=(i&48)>>4,o=(i&12)>>2,s=i&3,c=[K,q,Fo,J],l=c[a],u=c[o],d=c[s],f=J(e);for(let n=0;n<f;n++){let n=t===1?Ho(e):J(e),i=t===1?Ho(e):J(e);l(e);let a=u(e),o=d(e);a>=1&&o>=1&&r.fragmentLookupTable.push({timestamp:n,moofOffset:i,trunNumber:a,sampleNumber:o})}}break;case`moof`:if(this.currentFragment)break;this.currentFragment={moofOffset:t,moofSize:n.totalSize,implicitBaseDataOffset:t,trackData:/* @__PURE__ */ new Map,psshBoxes:[],sampleCount:0};try{this.readContiguousBoxes(e.slice(r,n.contentSize))}catch(e){throw this.currentFragment=null,e}finally{this.currentTrack=null,this.currentFragmentTrackState=null}break;case`traf`:{if(!this.currentFragment||this.isReadingTraf)break;this.isReadingTraf=!0;try{this.readContiguousBoxes(e.slice(r,n.contentSize))}finally{this.isReadingTraf=!1}let t=this.currentFragmentTrackState;if(this.currentFragmentTrackState=null,this.currentTrack){C(t);let e=this.currentFragment.trackData.get(this.currentTrack.id);cond:if(e){if(e.samples.length===0){this.currentFragment.trackData.delete(this.currentTrack.id);break cond}e.presentationTimestamps=e.samples.map((e,t)=>({presentationTimestamp:e.presentationTimestamp,sampleIndex:t})).sort((e,t)=>e.presentationTimestamp-t.presentationTimestamp);for(let t=0;t<e.presentationTimestamps.length;t++){let n=e.presentationTimestamps[t],r=e.samples[n.sampleIndex];e.firstKeyFrameTimestamp===null&&r.isKeyFrame&&(e.firstKeyFrameTimestamp=r.presentationTimestamp),t<e.presentationTimestamps.length-1&&(r.duration=e.presentationTimestamps[t+1].presentationTimestamp-n.presentationTimestamp)}let n=e.samples[e.presentationTimestamps[0].sampleIndex],r=e.samples[O(e.presentationTimestamps).sampleIndex];e.startTimestamp=n.presentationTimestamp,e.endTimestamp=r.presentationTimestamp+r.duration,e.endDecodeTimestamp=t.currentTimestamp,t.startTimestamp!==null&&(Rn(e,t.startTimestamp),e.startTimestampIsFinal=!0),t.encryptionAuxInfo&&!e.samples[0].encryption&&(e.encryptionAuxInfo=t.encryptionAuxInfo)}this.currentTrack=null}}break;case`pssh`:{if(this.input._formatOptions.isobmff?._suppressPsshParsing)break;let t=an(G(e,n.contentSize));this.currentFragment?this.currentFragment.psshBoxes.push(t):this.currentTrack||this.psshBoxes.push(t)}break;case`tfhd`:{if(!this.currentFragment||!this.isReadingTraf||this.currentFragmentTrackState)break;e.skip(1);let t=Fo(e),n=!!(t&1),r=!!(t&2),i=!!(t&8),a=!!(t&16),o=!!(t&32),s=!!(t&65536),c=!!(t&131072),l=J(e),u=this.fragmentTrackDefaults.get(l),d={baseDataOffset:this.currentFragment.implicitBaseDataOffset,sampleDescriptionIndex:u?.defaultSampleDescriptionIndex??null,defaultSampleDuration:u?.defaultSampleDuration??null,defaultSampleSize:u?.defaultSampleSize??null,defaultSampleFlags:u?.defaultSampleFlags??null,startTimestamp:null,encryptionAuxInfo:null,currentOffset:null,currentTimestamp:0};this.currentFragmentTrackState=d,n?d.baseDataOffset=Ho(e):c&&(d.baseDataOffset=this.currentFragment.moofOffset),r&&(d.sampleDescriptionIndex=J(e)),i&&(d.defaultSampleDuration=J(e)),a&&(d.defaultSampleSize=J(e)),o&&(d.defaultSampleFlags=J(e)),s&&(d.defaultSampleDuration=0);let f=this.idToTrack.get(l);if(!f)break;if(this.currentFragment.trackData.has(l)){L._warn(`Multiple traf boxes for track ${l} in the same moof box; ignoring the samples of all but the first.`);break}this.currentTrack=f}break;case`tfdt`:{if(!this.currentFragmentTrackState)break;let t=K(e);e.skip(3);let n=t===0?J(e):Ho(e);this.currentFragmentTrackState.startTimestamp=n}break;case`trun`:{let t=this.currentFragmentTrackState;if(!t||!this.currentFragment)break;let n=this.currentTrack;e.skip(1);let r=Fo(e),i=!!(r&1),a=!!(r&4),o=!!(r&256),s=!!(r&512),c=!!(r&1024),l=!!(r&2048),u=J(e),{defaultSampleDuration:d,defaultSampleSize:f,defaultSampleFlags:p}=t;if(u>0&&(!o&&d===null||!s&&f===null||!c&&p===null))throw Error(`Invalid trun box: sample values are missing and there are no defaults.`);if(this.currentFragment.sampleCount+=u,this.currentFragment.sampleCount>2**20)throw Error(`Too many (> 2^20) samples in fragment.`);let m=null;i&&(m=zo(e));let h=null;a&&(h=J(e));let g=m===null?t.currentOffset??t.baseDataOffset:t.baseDataOffset+m,_=null;n&&(_=this.currentFragment.trackData.get(n.id)??null,_||(_={track:n,startTimestamp:0,endTimestamp:0,endDecodeTimestamp:0,firstKeyFrameTimestamp:null,samples:[],presentationTimestamps:[],startTimestampIsFinal:!1,trunSampleCounts:[],encryptionAuxInfo:null},this.currentFragment.trackData.set(n.id,_)),_.trunSampleCounts.push(u));for(let n=0;n<u;n++){let r;r=o?J(e):d;let i;i=s?J(e):f;let a;a=c?J(e):p,n===0&&h!==null&&(a=h);let u=0;l&&(u=zo(e)),_?.samples.push({presentationTimestamp:t.currentTimestamp+u,duration:r,byteOffset:g,byteSize:i,isKeyFrame:!(a&65536),encryption:null}),g+=i,t.currentTimestamp+=r}t.currentOffset=g,this.currentFragment.implicitBaseDataOffset=g}break;case`saiz`:{let t=this.currentTrack;if(!t||!t.encryptionInfo)break;if(e.skip(1),Fo(e)&1){let n=Y(e,4),r=J(e);if(n!==t.encryptionInfo.scheme||r!==0)break}let n=K(e),r=J(e),i=null;n===0&&r>0&&(i=G(e,r));let a=Hn(t,this.currentFragmentTrackState);a.defaultSampleInfoSize=n,a.sampleSizes=i,a.sampleCount=r}break;case`saio`:{let t=this.currentTrack;if(!t||!t.encryptionInfo)break;let n=K(e);if(Fo(e)&1){let n=Y(e,4),r=J(e);if(n!==t.encryptionInfo.scheme||r!==0)break}let r=J(e);if(r===0)break;r>1&&L._warn(`Multiple saio entries are not supported; using the first offset only.`);let i=n===0?J(e):Number(Ho(e));this.currentFragment&&(C(this.currentFragmentTrackState),i+=this.currentFragmentTrackState.baseDataOffset);let a=Hn(t,this.currentFragmentTrackState);a.offset=i}break;case`senc`:{let t=this.currentTrack;if(!t||!t.encryptionInfo)break;let n=this.currentFragment?.trackData.get(t.id);if(!n)break;e.skip(1);let r=!!(Fo(e)&2),i=J(e),a=t.encryptionInfo.defaultPerSampleIvSize;if(a===null)throw Error(`Invalid file: encrypted track is missing its tenc box.`);for(let o=0;o<Math.min(i,n.samples.length);o++){let i=/* @__PURE__ */ new Uint8Array(16);if(a>0)i.set(G(e,a),0);else if(t.encryptionInfo.defaultConstantIv)i.set(t.encryptionInfo.defaultConstantIv,0);else throw Error(`Invalid file: encrypted sample has no IV.`);let s=null;if(r){let t=q(e);s=[];for(let n=0;n<t;n++){let t=q(e),n=J(e);s.push({clearLen:t,protectedLen:n})}}let c=n.samples[o];c.encryption={iv:i,subsamples:s}}}break;case`udta`:{let t=this.iterateContiguousBoxes(e.slice(r,n.contentSize));for(let{boxInfo:e,slice:n}of t){if(e.name!==`meta`&&!this.currentTrack){let t=n.filePos;this.metadataTags.raw??={},e.name[0]===`©`?this.metadataTags.raw[e.name]??=fn(n):this.metadataTags.raw[e.name]??=G(n,e.contentSize),n.filePos=t}switch(e.name){case`meta`:n.skip(-e.headerSize),this.traverseBox(n);break;case`©nam`:this.currentTrack?this.currentTrack.name=fn(n):this.metadataTags.title??=fn(n);break;case`name`:this.currentTrack?this.currentTrack.name=N.decode(G(n,e.contentSize)):this.metadataTags.title??=fn(n);break;case`©des`:this.currentTrack||(this.metadataTags.description??=fn(n));break;case`©ART`:this.currentTrack||(this.metadataTags.artist??=fn(n));break;case`©alb`:this.currentTrack||(this.metadataTags.album??=fn(n));break;case`albr`:this.currentTrack||(this.metadataTags.albumArtist??=fn(n));break;case`©gen`:this.currentTrack||(this.metadataTags.genre??=fn(n));break;case`©day`:if(!this.currentTrack){let e=Ct(fn(n));e&&(this.metadataTags.date??=e)}break;case`©cmt`:this.currentTrack||(this.metadataTags.comment??=fn(n));break;case`©lyr`:this.currentTrack||(this.metadataTags.lyrics??=fn(n))}}}break;case`meta`:{if(this.currentTrack)break;let t=J(e)!==0;this.currentMetadataKeys=/* @__PURE__ */ new Map,t?this.readContiguousBoxes(e.slice(r,n.contentSize)):this.readContiguousBoxes(e.slice(r+4,n.contentSize-4)),this.currentMetadataKeys=null}break;case`keys`:{if(!this.currentMetadataKeys)break;e.skip(4);let t=J(e);for(let n=0;n<t;n++){let t=J(e);if(t<8)throw Error(`Invalid keys box: key size must be at least 8.`);e.skip(4);let r=N.decode(G(e,t-8));this.currentMetadataKeys.set(n+1,r)}}break;case`ilst`:{if(!this.currentMetadataKeys)break;let t=this.iterateContiguousBoxes(e.slice(r,n.contentSize));for(let{boxInfo:e,slice:n}of t){let t=e.name,r=(t.charCodeAt(0)<<24)+(t.charCodeAt(1)<<16)+(t.charCodeAt(2)<<8)+t.charCodeAt(3);this.currentMetadataKeys.has(r)&&(t=this.currentMetadataKeys.get(r));let i=null;if(t===`----`){let r=null,a=n.slice(n.filePos,e.contentSize),o=this.iterateContiguousBoxes(a);for(let{boxInfo:e,slice:t}of o)if(e.name===`name`&&r===null){if(e.contentSize<4)throw Error(`Invalid 'name' box: too small.`);t.skip(4),r=N.decode(G(t,e.contentSize-4))}else e.name===`data`&&i===null&&(t.filePos-=e.headerSize,i=pn(t));if(r===null)continue;t=r}else i=pn(n);switch(this.metadataTags.raw??={},this.metadataTags.raw[t]??=i,t){case`©nam`:case`titl`:case`com.apple.quicktime.title`:case`title`:typeof i==`string`&&(this.metadataTags.title??=i);break;case`©des`:case`desc`:case`dscp`:case`com.apple.quicktime.description`:case`description`:typeof i==`string`&&(this.metadataTags.description??=i);break;case`©ART`:case`com.apple.quicktime.artist`:case`artist`:typeof i==`string`&&(this.metadataTags.artist??=i);break;case`©alb`:case`albm`:case`com.apple.quicktime.album`:case`album`:typeof i==`string`&&(this.metadataTags.album??=i);break;case`aART`:case`album_artist`:typeof i==`string`&&(this.metadataTags.albumArtist??=i);break;case`©cmt`:case`com.apple.quicktime.comment`:case`comment`:typeof i==`string`&&(this.metadataTags.comment??=i);break;case`©gen`:case`gnre`:case`com.apple.quicktime.genre`:case`genre`:typeof i==`string`&&(this.metadataTags.genre??=i);break;case`©lyr`:case`lyrics`:typeof i==`string`&&(this.metadataTags.lyrics??=i);break;case`©day`:case`rldt`:case`com.apple.quicktime.creationdate`:case`date`:if(typeof i==`string`){let e=Ct(i);e&&(this.metadataTags.date??=e)}break;case`tmpo`:if(i instanceof Uint8Array&&i.length>=2){let e=M(i).getInt16(0,!1);e>0&&(this.metadataTags.beatsPerMinute??=e)}break;case`covr`:case`com.apple.quicktime.artwork`:i instanceof Tt?(this.metadataTags.images??=[],this.metadataTags.images.push({data:i.data,kind:`coverFront`,mimeType:i.mimeType})):i instanceof Uint8Array&&(this.metadataTags.images??=[],this.metadataTags.images.push({data:i,kind:`coverFront`,mimeType:`image/*`}));break;case`track`:if(typeof i==`string`){let e=i.split(`/`),t=Number.parseInt(e[0],10),n=e[1]&&Number.parseInt(e[1],10);Number.isInteger(t)&&t>0&&(this.metadataTags.trackNumber??=t),n&&Number.isInteger(n)&&n>0&&(this.metadataTags.tracksTotal??=n)}break;case`trkn`:if(i instanceof Uint8Array&&i.length>=6){let e=M(i),t=e.getUint16(2,!1),n=e.getUint16(4,!1);t>0&&(this.metadataTags.trackNumber??=t),n>0&&(this.metadataTags.tracksTotal??=n)}break;case`disc`:case`disk`:if(i instanceof Uint8Array&&i.length>=6){let e=M(i),t=e.getUint16(2,!1),n=e.getUint16(4,!1);t>0&&(this.metadataTags.discNumber??=t),n>0&&(this.metadataTags.discsTotal??=n)}}}}}return e.filePos=i,!0}},En=class{constructor(e){this.internalTrack=e,this.packetToSampleIndex=/* @__PURE__ */ new WeakMap,this.packetToFragmentLocation=/* @__PURE__ */ new WeakMap,this.nextEac3Frames=/* @__PURE__ */ new WeakMap,this.inFileSampleCount=null}getNumber(){let e=this.internalTrack.demuxer,t=this.internalTrack.trackBacking.getType(),n=0;for(let r of e.tracks)if(r.trackBacking.getType()===t&&n++,r===this.internalTrack)break;return n}getCodec(){throw Error(`Not implemented on base class.`)}getInternalCodecId(){return this.internalTrack.internalCodecId}getName(){return this.internalTrack.name}getLanguageCode(){return this.internalTrack.languageCode}getTimeResolution(){return this.internalTrack.timescale}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getDisposition(){return this.internalTrack.disposition}getPairingMask(){return 1n}getBitrate(){return this.internalTrack.maxBitrate}getAverageBitrate(){return this.internalTrack.avgBitrate}async getDurationFromMetadata(){let e=this.internalTrack;return e.durationInMediaTimescale<=0||e.demuxer.isFragmented&&e.demuxer.getSampleTableForTrack(e).sampleCount>0?null:(C(e.trackBacking),((await e.trackBacking.getFirstPacket({metadataOnly:!0}))?.timestamp??0)+e.durationInMediaTimescale/e.timescale)}async getLiveRefreshInterval(){return null}async getFirstPacket(e){let t=await this.fetchPacketForSampleIndex(0,e);return t||!this.internalTrack.demuxer.isFragmented?t:this.fetchFirstFragmentedPacket(!1,e)}mapTimestampIntoTimescale(e){return Re(e*this.internalTrack.timescale)+this.internalTrack.timestampOffset}async getPacket(e,t){let n=this.mapTimestampIntoTimescale(e),r=await this.fetchPacketForTimestamp(n,t,kn);if(!this.internalTrack.demuxer.isFragmented)return r;let i=this.internalTrack.demuxer.reader.fileSize!==null,a=()=>this.performFragmentedLookup(null,e=>{let t=e.trackData.get(this.internalTrack.id);if(!t)return{sampleIndex:-1,correctSampleFound:!1};let r=P(t.presentationTimestamps,n,e=>e.presentationTimestamp);for(;r!==-1;){let e=t.samples[t.presentationTimestamps[r].sampleIndex];if(this.isFragmentSampleInFile(e))break;r--}return{sampleIndex:r===-1?-1:t.presentationTimestamps[r].sampleIndex,correctSampleFound:r!==-1&&n<t.endTimestamp}},n,n,t),o=await a();return!o&&!i&&this.internalTrack.demuxer.reader.fileSize!==null&&(o=await a()),!r||!o?r??o:r.timestamp>o.timestamp?r:o}async getNextPacket(e,t){let n=this.nextEac3Frames.get(e);if(n)return n;let r=this.packetToSampleIndex.get(e);if(r!==void 0){let e=await this.fetchPacketForSampleIndex(r+1,t);return e||!this.internalTrack.demuxer.isFragmented?e:this.fetchFirstFragmentedPacket(!1,t)}let i=this.packetToFragmentLocation.get(e);if(i===void 0)throw Error(`Packet was not created from this track.`);return this.performFragmentedLookup(i.fragment,e=>{if(e===i.fragment){let t=e.trackData.get(this.internalTrack.id);if(i.sampleIndex+1<t.samples.length)return{sampleIndex:i.sampleIndex+1,correctSampleFound:!0}}else if(e.trackData.get(this.internalTrack.id))return{sampleIndex:0,correctSampleFound:!0};return{sampleIndex:-1,correctSampleFound:!1}},-1/0,1/0,t)}async getKeyPacket(e,t){let n=this.mapTimestampIntoTimescale(e),r=await this.fetchPacketForTimestamp(n,t,An);if(!this.internalTrack.demuxer.isFragmented)return r;let i=this.internalTrack.demuxer.reader.fileSize!==null,a=()=>this.performFragmentedLookup(null,e=>{let t=e.trackData.get(this.internalTrack.id);if(!t)return{sampleIndex:-1,correctSampleFound:!1};let r=Ae(t.presentationTimestamps,e=>{let r=t.samples[e.sampleIndex];return r.isKeyFrame&&e.presentationTimestamp<=n&&this.isFragmentSampleInFile(r)});return{sampleIndex:r===-1?-1:t.presentationTimestamps[r].sampleIndex,correctSampleFound:r!==-1&&n<t.endTimestamp}},n,n,t,!0),o=await a();return!o&&!i&&this.internalTrack.demuxer.reader.fileSize!==null&&(o=await a()),!r||!o?r??o:r.timestamp>o.timestamp?r:o}async getNextKeyPacket(e,t){let n=this.nextEac3Frames.get(e);if(n)return n;let r=this.packetToSampleIndex.get(e);if(r!==void 0){let e=this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack),n=Ln(e,r),i=await this.fetchPacketForSampleIndex(n,t);return i||!this.internalTrack.demuxer.isFragmented?i:this.fetchFirstFragmentedPacket(!0,t)}let i=this.packetToFragmentLocation.get(e);if(i===void 0)throw Error(`Packet was not created from this track.`);return this.performFragmentedLookup(i.fragment,e=>{if(e===i.fragment){let t=e.trackData.get(this.internalTrack.id);for(let e=i.sampleIndex+1;e<t.samples.length;e++)if(t.samples[e].isKeyFrame)return{sampleIndex:e,correctSampleFound:!0}}else{let t=e.trackData.get(this.internalTrack.id);if(t&&t.firstKeyFrameTimestamp!==null){let e=t.samples.findIndex(e=>e.isKeyFrame);return C(e!==-1),{sampleIndex:e,correctSampleFound:!0}}}return{sampleIndex:-1,correctSampleFound:!1}},-1/0,1/0,t)}fetchFirstFragmentedPacket(e,t){return this.performFragmentedLookup(null,t=>{let n=t.trackData.get(this.internalTrack.id)?.samples.findIndex(t=>!e||t.isKeyFrame)??-1;return{sampleIndex:n,correctSampleFound:n!==-1}},-1/0,1/0,t)}async fetchPacketForTimestamp(e,t,n){let r=this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack),i=n(r,e,r.sampleCount),a=await this.fetchPacketForSampleIndex(i,t,e),o=this.internalTrack.demuxer.reader.fileSize;return a||i===-1||o===null?a:(this.inFileSampleCount??=jn(r,o),this.fetchPacketForSampleIndex(n(r,e,this.inFileSampleCount),t,e))}async fetchPacketForSampleIndex(e,t,n=-1/0){if(e===-1)return null;let r=this.internalTrack.demuxer.getSampleTableForTrack(this.internalTrack),i=Mn(r,e);if(!i)return null;let a=this.internalTrack.demuxer.reader.fileSize;if(a!==null&&i.sampleOffset+i.sampleSize>a)return null;let o;if(t.metadataOnly&&this.internalTrack.info?.codec!==`eac3`)o=tn;else{let t=this.internalTrack.demuxer.reader.requestSlice(i.sampleOffset,i.sampleSize);if(I(t)&&(t=await t),!t)return null;if(o=G(t,i.sampleSize),this.internalTrack.encryptionInfo){let t=null;if(this.internalTrack.encryptionAuxInfo){let n=await Un(this.internalTrack.demuxer.reader,this.internalTrack.encryptionInfo,this.internalTrack.encryptionAuxInfo);e<n.length&&(t=n[e])}t??=Wn(this.internalTrack.encryptionInfo),t&&(o=await Gn(this.internalTrack,t,o,null))}}let s=(i.presentationTimestamp-this.internalTrack.timestampOffset)/this.internalTrack.timescale,c=i.duration/this.internalTrack.timescale,l=new nn(o,i.isKeyFrame?`key`:`delta`,s,c,e,i.sampleSize);return this.internalTrack.info?.codec===`eac3`?this.splitEac3Sample(l,t,n,this.packetToSampleIndex,e):(this.packetToSampleIndex.set(l,e),l)}async fetchPacketInFragment(e,t,n,r){if(t===-1)return null;let i=e.trackData.get(this.internalTrack.id).samples[t];if(C(i),!this.isFragmentSampleInFile(i))return null;let a;if(n.metadataOnly&&this.internalTrack.info?.codec!==`eac3`)a=tn;else{let t=this.internalTrack.demuxer.reader.requestSlice(i.byteOffset,i.byteSize);if(I(t)&&(t=await t),!t)return null;if(a=G(t,i.byteSize),this.internalTrack.encryptionInfo){let t=i.encryption??Wn(this.internalTrack.encryptionInfo);t&&(a=await Gn(this.internalTrack,t,a,e))}}let o=(i.presentationTimestamp-this.internalTrack.timestampOffset)/this.internalTrack.timescale,s=i.duration/this.internalTrack.timescale,c=new nn(a,i.isKeyFrame?`key`:`delta`,o,s,e.moofOffset+t,i.byteSize);return this.internalTrack.info?.codec===`eac3`?this.splitEac3Sample(c,n,r,this.packetToFragmentLocation,{fragment:e,sampleIndex:t}):(this.packetToFragmentLocation.set(c,{fragment:e,sampleIndex:t}),c)}isFragmentSampleInFile(e){let t=this.internalTrack.demuxer.reader.fileSize;return t===null||e.byteOffset+e.byteSize<=t}async performFragmentedLookup(e,t,n,r,i,a=!1){let{demuxer:o,fragmentLookupTable:s,fragmentPositionCache:c}=this.internalTrack,l=null,u=-1;if(e){let{sampleIndex:r,correctSampleFound:a}=t(e);if(a)return this.fetchPacketInFragment(e,r,i,n);r!==-1&&(l=e,u=r)}let d=P(s,n,e=>e.timestamp),f=P(c,n,e=>e.startTimestamp),p=1/0;for(;;){for(;d!==-1&&s[d].moofOffset>=p;)d--;for(;f!==-1&&(c[f].moofOffset>=p||a&&!c[f].hasKeyFrame);)f--;let m=Math.max(s[d]?.moofOffset??0,c[f]?.moofOffset??0)||null,h,g=null;e?m===null||e.moofOffset>=m?(h=e.moofOffset+e.moofSize,g=e):h=m:h=m??0;let _=g?g.moofOffset:h;for(;h<p;){if(g){let e=g.trackData.get(this.internalTrack.id);if(e&&e.startTimestamp>r)break;g=null}let e=o.fragmentSummaries.get(h);if(e&&!e.trackIds.has(this.internalTrack.id)){h+=e.moofSize;continue}let a=o.reader.requestSliceRange(h,8,16);if(I(a)&&(a=await a),!a)break;let s=h,c=sn(a);if(!c)break;if(c.name===`moof`){if(g=await o.readFragment(s),!g)break;let{sampleIndex:e,correctSampleFound:r}=t(g);if(r)return this.fetchPacketInFragment(g,e,i,n);e!==-1&&(l=g,u=e)}h=s+c.totalSize}if(m===null||l&&l.moofOffset>=m)break;p=_,e=null}return l?this.fetchPacketInFragment(l,u,i,n):null}splitEac3Sample(e,t,n,r,i){let a=this.internalTrack.info;C(a?.type===`audio`);let o=Qs(e.data)??[{offset:0,size:e.data.byteLength,blockCount:6}],s=(n-this.internalTrack.timestampOffset)/this.internalTrack.timescale,c=null,l=null,u=0;for(let n=0;n<o.length;n++){let d=o[n],f=e.timestamp+256*u/a.sampleRate,p=o.length===1?e.duration:256*d.blockCount/a.sampleRate,m=new nn(t.metadataOnly?tn:e.data.subarray(d.offset,d.offset+d.size),`key`,f,p,8*e.sequenceNumber+n,d.size);r.set(m,i),l&&this.nextEac3Frames.set(l,m),(n===0||f<=s)&&(c=m),l=m,u+=d.blockCount}return C(c),c}},Dn=class extends En{constructor(e){super(e),this.decoderConfigPromise=null}getType(){return`video`}getCodec(){return this.internalTrack.info.codec}getCodedWidth(){return this.internalTrack.info.width}getCodedHeight(){return this.internalTrack.info.height}getSquarePixelWidth(){return this.internalTrack.info.squarePixelWidth}getSquarePixelHeight(){return this.internalTrack.info.squarePixelHeight}getTransformationMatrix(){return[...this.internalTrack.matrix]}async getColorSpace(){let e=await this.getDecoderConfig();return e?{primaries:e.colorSpace?.primaries,transfer:e.colorSpace?.transfer,matrix:e.colorSpace?.matrix,fullRange:e.colorSpace?.fullRange}:this.internalTrack.info.colorSpace}async canBeTransparent(){return this.internalTrack.info.codec===`prores`&&(this.internalTrack.info.proresFormat===`ap4h`||this.internalTrack.info.proresFormat===`ap4x`)}async getDecoderConfig(){return this.internalTrack.info.codec?this.decoderConfigPromise??=(async()=>{if(this.internalTrack.info.codec===`avc`&&!this.internalTrack.info.codecDescription){let e=await this.getFirstPacket({});this.internalTrack.info.avcCodecInfo=e&&os(e.data)}else if(this.internalTrack.info.codec===`hevc`&&!this.internalTrack.info.codecDescription){let e=await this.getFirstPacket({});this.internalTrack.info.hevcCodecInfo=e&&vs(e.data)}else if(this.internalTrack.info.codec===`vp9`&&(!this.internalTrack.info.vp9CodecInfo||!js(this.internalTrack.info.vp9CodecInfo))){let e=await this.getFirstPacket({}),t=e&&As(e.data);t&&(this.internalTrack.info.vp9CodecInfo={...this.internalTrack.info.vp9CodecInfo??t,videoFullRangeFlag:t.videoFullRangeFlag,colourPrimaries:t.colourPrimaries,transferCharacteristics:t.transferCharacteristics,matrixCoefficients:t.matrixCoefficients})}else if(this.internalTrack.info.codec===`av1`&&(!this.internalTrack.info.av1CodecInfo||!Ps(this.internalTrack.info.av1CodecInfo))){let e=await this.getFirstPacket({}),t=e&&Ns(e.data);t&&(this.internalTrack.info.av1CodecInfo=t)}else if(this.internalTrack.info.codec===`prores`&&!this.internalTrack.info.proresCodecInfo){let e=await this.getFirstPacket({});this.internalTrack.info.proresCodecInfo=e&&Fs(e.data)}if(!ve(this.internalTrack.info.colorSpace)){let e=Dc(this.internalTrack.info);this.internalTrack.info.colorSpace.primaries??=e.primaries,this.internalTrack.info.colorSpace.transfer??=e.transfer,this.internalTrack.info.colorSpace.matrix??=e.matrix,this.internalTrack.info.colorSpace.fullRange??=e.fullRange}let e={codec:Ec(this.internalTrack.info),codedWidth:this.internalTrack.info.width,codedHeight:this.internalTrack.info.height,description:this.internalTrack.info.codecDescription??void 0,colorSpace:this.internalTrack.info.colorSpace};return(this.internalTrack.info.width!==this.internalTrack.info.squarePixelWidth||this.internalTrack.info.height!==this.internalTrack.info.squarePixelHeight)&&(e.displayAspectWidth=this.internalTrack.info.squarePixelWidth,e.displayAspectHeight=this.internalTrack.info.squarePixelHeight),e})():null}},On=class extends En{constructor(e){super(e),this.decoderConfigPromise=null}getType(){return`audio`}getCodec(){return this.internalTrack.info.codec}getNumberOfChannels(){return this.internalTrack.info.numberOfChannels}getSampleRate(){return this.internalTrack.info.sampleRate}async getDecoderConfig(){return this.internalTrack.info.codec?this.decoderConfigPromise??=(async()=>{if(this.internalTrack.info.codec===`dts`&&!this.internalTrack.info.dtsFormat){let e=await this.getFirstPacket({});this.internalTrack.info.dtsFormat=e&&fc(e.data)}return{codec:Oc(this.internalTrack.info),numberOfChannels:this.internalTrack.info.numberOfChannels,sampleRate:this.internalTrack.info.sampleRate,description:this.internalTrack.info.codecDescription??void 0}})():null}};const kn=(e,t,n)=>{if(e.sortedCompositionTimeOffsets)return Nn(e,t,!1,n);{let r=P(e.sampleTimingEntries,t,e=>e.startDecodeTimestamp);if(r===-1)return-1;let i=e.sampleTimingEntries[r],a=i.delta===0?i.startIndex+i.count-1:i.startIndex+Math.min(Math.floor((t-i.startDecodeTimestamp)/i.delta),i.count-1);return Math.min(a,n-1)}},An=(e,t,n)=>{if(!e.keySampleIndices)return kn(e,t,n);if(e.sortedCompositionTimeOffsets)return Nn(e,t,!0,n);{let r=kn(e,t,n),i=P(e.keySampleIndices,r,e=>e);return e.keySampleIndices[i]??-1}},jn=(e,t)=>{let n=0,r=e.sampleCount;for(;n<r;){let i=Math.floor((n+r)/2),a=Mn(e,i);C(a),a.sampleOffset+a.sampleSize<=t?n=i+1:r=i}return n},Mn=(e,t)=>{if(t>=e.sampleCount)return null;let n=P(e.sampleTimingEntries,t,e=>e.startIndex),r=e.sampleTimingEntries[n],i=r.startDecodeTimestamp+(t-r.startIndex)*r.delta,a=P(e.sampleCompositionTimeOffsets,t,e=>e.startIndex),o=e.sampleCompositionTimeOffsets[a];o&&t-o.startIndex<o.count&&(i+=o.offset);let s=e.sampleSizes[Math.min(t,e.sampleSizes.length-1)],c=P(e.sampleToChunk,t,e=>e.startSampleIndex),l=e.sampleToChunk[c],u=l.startChunkIndex+Math.floor((t-l.startSampleIndex)/l.samplesPerChunk),d=e.chunkOffsets[u],f=l.startSampleIndex+(u-l.startChunkIndex)*l.samplesPerChunk,p=d;e.sampleSizes.length===1?p+=s*(t-f):p+=e.cumulativeSampleSizes[t]-e.cumulativeSampleSizes[f];let m=r.delta;if(e.sortedCompositionTimeOffsets){let n=Pn(e,t,i);n!==null&&(m=n-i)}return{presentationTimestamp:i,duration:m,sampleOffset:p,sampleSize:s,chunkOffset:d,isKeyFrame:!e.keySampleIndices||Ee(e.keySampleIndices,t,e=>e)!==-1}},Nn=(e,t,n,r)=>{let i=e.sortedCompositionTimeOffsets,a=-1,o=-1/0,s=P(i,t,e=>e.startTimestamp);for(let c=s;c>=0;c--){let s=i[c];if(s.maxLastTimestamp<o)break;let l=Math.min(s.lastTimestamp<=t?s.startIndex+s.count-1:Fn(e,s,(e,n)=>n>t)-1,r-1);if(n){let t=P(e.keySampleIndices,l,e=>e);l=e.keySampleIndices[t]??-1}if(l<s.startIndex)continue;let u=In(e,l)+s.offset;(u>o||u===o&&l>a)&&(a=l,o=u)}return a},Pn=(e,t,n)=>{let r=e.sortedCompositionTimeOffsets,i=P(r,n,e=>e.startTimestamp),a=r[i+1]?.startTimestamp??null;for(let o=i;o>=0;o--){let i=r[o];if(i.maxLastTimestamp<n)break;let s=Fn(e,i,(e,r)=>r>n||r===n&&e>t);if(s===i.startIndex+i.count)continue;let c=In(e,s)+i.offset;(a===null||c<a)&&(a=c)}return a},Fn=(e,t,n)=>{let r=t.startIndex,i=t.startIndex+t.count;for(;r<i;){let a=Math.floor((r+i)/2);n(a,In(e,a)+t.offset)?i=a:r=a+1}return r},In=(e,t)=>{let n=P(e.sampleTimingEntries,t,e=>e.startIndex),r=e.sampleTimingEntries[n];return r.startDecodeTimestamp+(t-r.startIndex)*r.delta},Ln=(e,t)=>{if(!e.keySampleIndices)return t+1;let n=P(e.keySampleIndices,t,e=>e);return e.keySampleIndices[n+1]??-1},Rn=(e,t)=>{e.startTimestamp+=t,e.endTimestamp+=t,e.endDecodeTimestamp+=t;for(let n of e.samples)n.presentationTimestamp+=t;for(let n of e.presentationTimestamps)n.presentationTimestamp+=t},zn=e=>[cn(e),cn(e),ln(e),cn(e),cn(e),ln(e),cn(e),cn(e),ln(e)],Bn=(e,t)=>{let n=e.info;if(n.type!==`video`)return;let{num:r,den:i}=t;r>0&&i>0&&r!==i&&(r>i?(n.squarePixelWidth=Math.round(n.width*r/i),n.squarePixelHeight=n.height):(n.squarePixelWidth=n.width,n.squarePixelHeight=Math.round(n.height*i/r)))},Vn=(e,t)=>{for(;e.length>0&&O(e).startIndex>=t;)e.pop();let n=O(e);n&&(n.count=Math.min(n.count,t-n.startIndex))},Hn=(e,t)=>t?t.encryptionAuxInfo??={defaultSampleInfoSize:0,sampleSizes:null,sampleCount:0,offset:null,resolved:null}:e.encryptionAuxInfo??={defaultSampleInfoSize:0,sampleSizes:null,sampleCount:0,offset:null,resolved:null},Un=async(e,t,n)=>{if(n.resolved)return n.resolved;if(n.offset===null||n.sampleCount===0)throw Error(`Incomplete saiz/saio info; cannot resolve encryption data.`);let r=0;if(n.defaultSampleInfoSize>0)r=n.defaultSampleInfoSize*n.sampleCount;else{C(n.sampleSizes);for(let e=0;e<n.sampleCount;e++)r+=n.sampleSizes[e]}let i=e.requestSlice(n.offset,r);if(I(i)&&(i=await i),!i)throw Error(`Failed to read auxiliary encryption info.`);let a=t.defaultPerSampleIvSize;if(a===null)throw Error(`Invalid file: encrypted track is missing its tenc box.`);let o=[];for(let e=0;e<n.sampleCount;e++){let r=n.defaultSampleInfoSize>0?n.defaultSampleInfoSize:n.sampleSizes[e],s=/* @__PURE__ */ new Uint8Array(16);if(a>0)s.set(G(i,a),0);else if(t.defaultConstantIv)s.set(t.defaultConstantIv,0);else throw Error(`Invalid file: encrypted sample has no IV.`);let c=null;if(r>a){let e=q(i);c=[];for(let t=0;t<e;t++){let e=q(i),t=J(i);c.push({clearLen:e,protectedLen:t})}}o.push({iv:s,subsamples:c})}return n.resolved=o,o},Wn=e=>e.defaultConstantIv?{iv:e.defaultConstantIv,subsamples:null}:null,Gn=async(e,t,n,r)=>{C(e.encryptionInfo);let i=e.encryptionInfo;if(i.defaultKid===null)throw Error(`Invalid file: encrypted track is missing its tenc box.`);let a=i.defaultKid,o,s=e.demuxer.decryptionKeyCache.get(a);if(s)o=await s;else{if(!e.demuxer.input._formatOptions.isobmff?.resolveKeyId)throw Error(`Encrypted media samples encountered. To decrypt them, please provide a callback for InputOptions.formatOptions.isobmff.resolveKeyId.`);let t=(async()=>{let t=e.demuxer.psshBoxes;if(r){t=[...t,...r.psshBoxes].filter(e=>e.keyIds===null||e.keyIds.includes(a));for(let e=0;e<t.length-1;e++)for(let n=e+1;n<t.length;n++)on(t[e],t[n])&&(t.splice(n,1),n--)}let n=await e.demuxer.input._formatOptions.isobmff.resolveKeyId({keyId:a,psshBoxes:t});if(!(typeof n==`string`&&n.length===32&&Se.test(n)||n instanceof Uint8Array&&n.byteLength===16))throw TypeError(`resolveKeyId must return a 32-character hex string or a 16-byte Uint8Array containing the decryption key.`);return n instanceof Uint8Array?n:we(n)})();e.demuxer.decryptionKeyCache.set(a,t),o=await t}return i.scheme===`cenc`||i.scheme===`cens`?Kn(o,i,t,n):qn(o,i,t,n)},Kn=async(e,t,n,r)=>{let i=/* @__PURE__ */ new Uint8Array(16);i.set(n.iv,0);let a=await crypto.subtle.importKey(`raw`,e,{name:`AES-CTR`},!1,[`decrypt`]),o=async e=>{let t=await crypto.subtle.decrypt({name:`AES-CTR`,counter:i,length:64},a,e);return new Uint8Array(t)};if(!n.subsamples)return o(r);C(t.defaultCryptByteBlock!==null&&t.defaultSkipByteBlock!==null);let s=Jn(n.subsamples,t.defaultCryptByteBlock,t.defaultSkipByteBlock,r.length),c=0;for(let e of s)for(let t of e.perSubsample)c+=t.length;let l=new Uint8Array(c),u=0;for(let e of s)for(let t of e.perSubsample)l.set(r.subarray(t.offset,t.offset+t.length),u),u+=t.length;let d=await o(l),f=new Uint8Array(r),p=0;for(let e of s)for(let t of e.perSubsample)f.set(d.subarray(p,p+t.length),t.offset),p+=t.length;return f},qn=(e,t,n,r)=>{let i=new Sn;i.init({key:e,iv:n.iv});let a=t.defaultCryptByteBlock,o=t.defaultSkipByteBlock;if(C(a!==null&&o!==null),!n.subsamples){let e=new Uint8Array(r),t=Math.floor(r.length/16);for(let n=0;n<t;n++){let t=n*16;i.in.set(r.subarray(t,t+16)),i.decrypt(),e.set(i.out,t)}return e}if(a===0&&o===0)throw Error(`cbcs with subsamples requires pattern encryption.`);let s=new Uint8Array(r),c=Jn(n.subsamples,a,o,r.length),l=new DataView(n.iv.buffer,n.iv.byteOffset,16);for(let e of c){i.iv[0]=l.getUint32(0,!1),i.iv[1]=l.getUint32(4,!1),i.iv[2]=l.getUint32(8,!1),i.iv[3]=l.getUint32(12,!1);for(let t of e.perSubsample){let e=t.length/16;for(let n=0;n<e;n++){let e=t.offset+n*16;i.in.set(r.subarray(e,e+16)),i.decrypt(),s.set(i.out,e)}}}return s},Jn=(e,t,n,r)=>{let i=[],a=t!==0||n!==0,o=0;for(let s of e){if(o+s.clearLen+s.protectedLen>r)throw Error(`Invalid encryption info: subsamples exceed the sample size.`);o+=s.clearLen;let e=[];if(!a)s.protectedLen>0&&e.push({offset:o,length:s.protectedLen}),o+=s.protectedLen;else{let r=s.protectedLen,i=o;for(;r>0&&!(r<16*t);){let a=16*t;e.push({offset:i,length:a}),i+=a,r-=a;let o=Math.min(16*n,r);i+=o,r-=o}o+=s.protectedLen}i.push({perSubsample:e})}return i};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var B;(function(e){e[e.EBML=440786851]=`EBML`,e[e.EBMLVersion=17030]=`EBMLVersion`,e[e.EBMLReadVersion=17143]=`EBMLReadVersion`,e[e.EBMLMaxIDLength=17138]=`EBMLMaxIDLength`,e[e.EBMLMaxSizeLength=17139]=`EBMLMaxSizeLength`,e[e.DocType=17026]=`DocType`,e[e.DocTypeVersion=17031]=`DocTypeVersion`,e[e.DocTypeReadVersion=17029]=`DocTypeReadVersion`,e[e.Void=236]=`Void`,e[e.Segment=408125543]=`Segment`,e[e.SeekHead=290298740]=`SeekHead`,e[e.Seek=19899]=`Seek`,e[e.SeekID=21419]=`SeekID`,e[e.SeekPosition=21420]=`SeekPosition`,e[e.Duration=17545]=`Duration`,e[e.Info=357149030]=`Info`,e[e.TimestampScale=2807729]=`TimestampScale`,e[e.DateUTC=17505]=`DateUTC`,e[e.Title=31657]=`Title`,e[e.MuxingApp=19840]=`MuxingApp`,e[e.WritingApp=22337]=`WritingApp`,e[e.Tracks=374648427]=`Tracks`,e[e.TrackEntry=174]=`TrackEntry`,e[e.TrackNumber=215]=`TrackNumber`,e[e.TrackUID=29637]=`TrackUID`,e[e.TrackType=131]=`TrackType`,e[e.FlagEnabled=185]=`FlagEnabled`,e[e.FlagDefault=136]=`FlagDefault`,e[e.FlagForced=21930]=`FlagForced`,e[e.FlagOriginal=21934]=`FlagOriginal`,e[e.FlagHearingImpaired=21931]=`FlagHearingImpaired`,e[e.FlagVisualImpaired=21932]=`FlagVisualImpaired`,e[e.FlagCommentary=21935]=`FlagCommentary`,e[e.FlagLacing=156]=`FlagLacing`,e[e.MaxBlockAdditionID=21998]=`MaxBlockAdditionID`,e[e.Name=21358]=`Name`,e[e.Language=2274716]=`Language`,e[e.LanguageBCP47=2274717]=`LanguageBCP47`,e[e.CodecID=134]=`CodecID`,e[e.CodecPrivate=25506]=`CodecPrivate`,e[e.CodecDelay=22186]=`CodecDelay`,e[e.SeekPreRoll=22203]=`SeekPreRoll`,e[e.DefaultDuration=2352003]=`DefaultDuration`,e[e.Video=224]=`Video`,e[e.PixelWidth=176]=`PixelWidth`,e[e.PixelHeight=186]=`PixelHeight`,e[e.DisplayWidth=21680]=`DisplayWidth`,e[e.DisplayHeight=21690]=`DisplayHeight`,e[e.DisplayUnit=21682]=`DisplayUnit`,e[e.StereoMode=21432]=`StereoMode`,e[e.AlphaMode=21440]=`AlphaMode`,e[e.Audio=225]=`Audio`,e[e.SamplingFrequency=181]=`SamplingFrequency`,e[e.OutputSamplingFrequency=30901]=`OutputSamplingFrequency`,e[e.Channels=159]=`Channels`,e[e.BitDepth=25188]=`BitDepth`,e[e.SimpleBlock=163]=`SimpleBlock`,e[e.BlockGroup=160]=`BlockGroup`,e[e.Block=161]=`Block`,e[e.BlockAdditions=30113]=`BlockAdditions`,e[e.BlockMore=166]=`BlockMore`,e[e.BlockAdditional=165]=`BlockAdditional`,e[e.BlockAddID=238]=`BlockAddID`,e[e.BlockDuration=155]=`BlockDuration`,e[e.ReferenceBlock=251]=`ReferenceBlock`,e[e.Cluster=524531317]=`Cluster`,e[e.Timestamp=231]=`Timestamp`,e[e.Cues=475249515]=`Cues`,e[e.CuePoint=187]=`CuePoint`,e[e.CueTime=179]=`CueTime`,e[e.CueTrackPositions=183]=`CueTrackPositions`,e[e.CueTrack=247]=`CueTrack`,e[e.CueClusterPosition=241]=`CueClusterPosition`,e[e.CueRelativePosition=240]=`CueRelativePosition`,e[e.Colour=21936]=`Colour`,e[e.MatrixCoefficients=21937]=`MatrixCoefficients`,e[e.TransferCharacteristics=21946]=`TransferCharacteristics`,e[e.Primaries=21947]=`Primaries`,e[e.Range=21945]=`Range`,e[e.Projection=30320]=`Projection`,e[e.ProjectionType=30321]=`ProjectionType`,e[e.ProjectionPoseYaw=30323]=`ProjectionPoseYaw`,e[e.ProjectionPosePitch=30324]=`ProjectionPosePitch`,e[e.ProjectionPoseRoll=30325]=`ProjectionPoseRoll`,e[e.Attachments=423732329]=`Attachments`,e[e.AttachedFile=24999]=`AttachedFile`,e[e.FileDescription=18046]=`FileDescription`,e[e.FileName=18030]=`FileName`,e[e.FileMediaType=18016]=`FileMediaType`,e[e.FileData=18012]=`FileData`,e[e.FileUID=18094]=`FileUID`,e[e.Chapters=272869232]=`Chapters`,e[e.Tags=307544935]=`Tags`,e[e.Tag=29555]=`Tag`,e[e.Targets=25536]=`Targets`,e[e.TargetTypeValue=26826]=`TargetTypeValue`,e[e.TargetType=25546]=`TargetType`,e[e.TagTrackUID=25541]=`TagTrackUID`,e[e.TagEditionUID=25545]=`TagEditionUID`,e[e.TagChapterUID=25540]=`TagChapterUID`,e[e.TagAttachmentUID=25542]=`TagAttachmentUID`,e[e.SimpleTag=26568]=`SimpleTag`,e[e.TagName=17827]=`TagName`,e[e.TagLanguage=17530]=`TagLanguage`,e[e.TagString=17543]=`TagString`,e[e.TagBinary=17541]=`TagBinary`,e[e.ContentEncodings=28032]=`ContentEncodings`,e[e.ContentEncoding=25152]=`ContentEncoding`,e[e.ContentEncodingOrder=20529]=`ContentEncodingOrder`,e[e.ContentEncodingScope=20530]=`ContentEncodingScope`,e[e.ContentCompression=20532]=`ContentCompression`,e[e.ContentCompAlgo=16980]=`ContentCompAlgo`,e[e.ContentCompSettings=16981]=`ContentCompSettings`,e[e.ContentEncryption=20533]=`ContentEncryption`})(B||={});const Yn=[B.EBML,B.Segment],Xn=[B.SeekHead,B.Info,B.Cluster,B.Tracks,B.Cues,B.Attachments,B.Chapters,B.Tags],Zn=[...Yn,...Xn],Qn=Date.UTC(2001,0,1),$n=e=>{if(e.remainingLength<1)return null;let t=K(e);if(e.skip(-1),t===0)return null;let n=1,r=128;for(;(t&r)===0;)n++,r>>=1;return e.remainingLength<n?null:n},er=e=>{if(e.remainingLength<1)return null;let t=K(e);if(t===0)return null;let n=1,r=128;for(;(t&r)===0;)n++,r>>=1;if(e.remainingLength<n-1)return null;let i=t&r-1;for(let t=1;t<n;t++)i*=256,i+=K(e);return i},V=(e,t)=>{if(t>8)throw Error(`Bad unsigned int size `+t);let n=0;for(let r=0;r<t;r++)n*=256,n+=K(e);return n},tr=(e,t)=>{if(t>8)throw Error(`Bad unsigned int size `+t);let n=0n;for(let r=0;r<t;r++)n<<=8n,n+=BigInt(K(e));return n},nr=(e,t)=>t===0?0n:BigInt.asIntN(8*t,tr(e,t)),rr=e=>{let t=$n(e);return t===null||e.remainingLength<t?null:V(e,t)},ir=e=>{let t=e.filePos,n=er(e);if(n===null)return null;if(n!==2**(7*(e.filePos-t))-1)return n},ar=e=>{C(e.remainingLength>=2);let t=rr(e);if(t===null)return null;let n=ir(e);return n===null?null:{id:t,size:n}},or=(e,t)=>{let n=G(e,t),r=``;for(let e=0;e<t&&n[e]!==0;e++)r+=String.fromCharCode(n[e]);return r},sr=(e,t)=>{let n=G(e,t),r=0;for(;r<t&&n[r]!==0;)r+=1;return N.decode(n.subarray(0,r))},cr=(e,t)=>{if(t===0)return 0;if(t!==4&&t!==8)throw Error(`Bad float size `+t);return t===4?Go(e):Ko(e)},lr=async(e,t,n,r)=>{let i=new Set(n),a=t;for(;r===null||a<r;){let t=e.requestSliceRange(a,2,16);if(I(t)&&(t=await t),!t)break;let n=ar(t);if(!n)break;if(i.has(n.id))return{pos:a,found:!0};dr(n.size),a=t.filePos+n.size}return{pos:r!==null&&r>a?r:a,found:!1}},ur=async(e,t,n,r)=>{let i=2**16,a=new Set(n),o=t;for(;o<r;){let t=e.requestSliceRange(o,0,Math.min(i,r-o));if(I(t)&&(t=await t),!t||t.length===0)break;let n=Math.max(t.length-8,1);for(let e=0;e<n;e++){t.filePos=o;let e=rr(t);if(e!==null&&a.has(e))return o;o++}}return null},H={avc:`V_MPEG4/ISO/AVC`,hevc:`V_MPEGH/ISO/HEVC`,vp8:`V_VP8`,vp9:`V_VP9`,av1:`V_AV1`,prores:`V_PRORES`,aac:`A_AAC`,mp3:`A_MPEG/L3`,opus:`A_OPUS`,vorbis:`A_VORBIS`,flac:`A_FLAC`,ac3:`A_AC3`,eac3:`A_EAC3`,dts:`A_DTS`,truehd:`A_TRUEHD`,"pcm-u8":`A_PCM/INT/LIT`,"pcm-s16":`A_PCM/INT/LIT`,"pcm-s16be":`A_PCM/INT/BIG`,"pcm-s24":`A_PCM/INT/LIT`,"pcm-s24be":`A_PCM/INT/BIG`,"pcm-s32":`A_PCM/INT/LIT`,"pcm-s32be":`A_PCM/INT/BIG`,"pcm-f32":`A_PCM/FLOAT/IEEE`,"pcm-f64":`A_PCM/FLOAT/IEEE`,webvtt:`S_TEXT/WEBVTT`};function dr(e){if(e===void 0)throw Error(`Undefined element size is used in a place where it is not supported.`)}
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const fr=e=>{let t=(e.hasVideo?`video/`:e.hasAudio?`audio/`:`application/`)+(e.isWebM?`webm`:`x-matroska`);if(e.codecStrings.length>0){let n=[...new Set(e.codecStrings.filter(Boolean))];t+=`; codecs="${n.join(`, `)}"`}return t};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var pr;(function(e){e[e.None=0]=`None`,e[e.Xiph=1]=`Xiph`,e[e.FixedSize=2]=`FixedSize`,e[e.Ebml=3]=`Ebml`})(pr||={});var mr;(function(e){e[e.Block=1]=`Block`,e[e.Private=2]=`Private`,e[e.Next=4]=`Next`})(mr||={});var hr;(function(e){e[e.Zlib=0]=`Zlib`,e[e.Bzlib=1]=`Bzlib`,e[e.lzo1x=2]=`lzo1x`,e[e.HeaderStripping=3]=`HeaderStripping`})(hr||={});const gr=[{id:B.SeekHead,flag:`seekHeadSeen`},{id:B.Info,flag:`infoSeen`},{id:B.Tracks,flag:`tracksSeen`},{id:B.Cues,flag:`cuesSeen`}],_r=10*2**20;var vr=class extends en{constructor(e){super(e),this.readMetadataPromise=null,this.segments=[],this.currentSegment=null,this.currentTrack=null,this.currentCluster=null,this.currentBlock=null,this.currentBlockAdditional=null,this.currentCueTime=null,this.currentDecodingInstruction=null,this.currentProjection=null,this.currentTagTargetIsMovie=!0,this.currentSimpleTagName=null,this.currentAttachedFile=null,this.isWebM=!1,this.claimedSeekTargets=/* @__PURE__ */ new Set,this.elementNestingDepth=0,this.reader=e._reader}async getTrackBackings(){return await this.readMetadata(),this.segments.flatMap(e=>e.tracks.map(e=>e.trackBacking))}async getMimeType(){await this.readMetadata();let e=await this.getTrackBackings(),t=await Promise.all(e.map(e=>e.getDecoderConfig().then(e=>e?.codec??null)));return fr({isWebM:this.isWebM,hasVideo:this.segments.some(e=>e.tracks.some(e=>e.info?.type===`video`)),hasAudio:this.segments.some(e=>e.tracks.some(e=>e.info?.type===`audio`)),codecStrings:t.filter(Boolean)})}async getMetadataTags(){await this.readMetadata();for(let e of this.segments)e.metadataTagsPromise||=this.reader.fileSize===null?Promise.resolve():this.loadSegmentMetadata(e),await e.metadataTagsPromise;let e={};for(let t of this.segments)e={...e,...t.metadataTags};return e}readMetadata(){return this.readMetadataPromise??=(async()=>{let e=0;for(;;){let t=this.reader.requestSliceRange(e,2,16);if(I(t)&&(t=await t),!t)break;let n=ar(t);if(!n)break;let r=n.id,i=n.size,a=t.filePos;if(r===B.EBML){dr(i);let e=this.reader.requestSlice(a,i);if(I(e)&&(e=await e),!e)break;this.readContiguousElements(e)}else if(r===B.Segment){if(await this.readSegment(a,i),i===void 0||this.reader.fileSize===null)break}else if(r===B.Cluster){if(this.reader.fileSize===null)break;i===void 0&&(i=(await lr(this.reader,a,Zn,this.reader.fileSize)).pos-a);let e=O(this.segments);e&&(e.elementEndPos=a+i)}dr(i),e=a+i}if(this.segments.length===0)throw Error(`No Segment element found; the file is invalid or incomplete.`)})()}async readSegment(e,t){this.currentSegment={seekHeadSeen:!1,infoSeen:!1,tracksSeen:!1,cuesSeen:!1,tagsSeen:!1,attachmentsSeen:!1,timestampScale:-1,timestampFactor:-1,duration:-1,seekEntries:[],tracks:[],idToTrack:/* @__PURE__ */ new Map,cuePoints:[],dataStartPos:e,elementEndPos:t===void 0?null:e+t,clusterSeekStartPos:e,lastReadCluster:null,clusterSummaries:/* @__PURE__ */ new Map,metadataTags:{},metadataTagsPromise:null},this.segments.push(this.currentSegment);let n=e,r=/* @__PURE__ */ new Set;for(;this.currentSegment.elementEndPos===null||n<this.currentSegment.elementEndPos;){let t=this.reader.requestSliceRange(n,2,16);if(I(t)&&(t=await t),!t)break;let i=n,a=ar(t);if(!a||!Xn.includes(a.id)&&a.id!==B.Void){let e=await ur(this.reader,i+1,Xn,Math.min(this.currentSegment.elementEndPos??1/0,i+_r));if(e){n=e;continue}break}let{id:o,size:s}=a,c=t.filePos,l=gr.findIndex(e=>e.id===o);if(l!==-1){let t=gr[l].flag;this.currentSegment[t]=!0,o===B.SeekHead&&r.add(i-e),dr(s);let n=this.reader.requestSlice(c,s);I(n)&&(n=await n),n&&this.readContiguousElements(n)}else if(o===B.Tags||o===B.Attachments){o===B.Tags?this.currentSegment.tagsSeen=!0:this.currentSegment.attachmentsSeen=!0,dr(s);let e=this.reader.requestSlice(c,s);I(e)&&(e=await e),e&&this.readContiguousElements(e)}else if(o===B.Cluster){this.currentSegment.clusterSeekStartPos=i;break}if(s===void 0)break;n=c+s}if(this.reader.fileSize!==null)for(let t=0;t<this.currentSegment.seekEntries.length;t++){let n=this.currentSegment.seekEntries[t];if(n.id!==B.SeekHead||r.has(n.segmentPosition)||(r.add(n.segmentPosition),!this.claimSeekTarget(e+n.segmentPosition)))continue;let i=this.reader.requestSliceRange(e+n.segmentPosition,2,16);if(I(i)&&(i=await i),!i)continue;let a=ar(i);if(!a||a.id!==B.SeekHead)continue;let{size:o}=a;dr(o);let s=this.reader.requestSlice(i.filePos,o);I(s)&&(s=await s),s&&this.readContiguousElements(s)}if(this.currentSegment.seekEntries.sort((e,t)=>e.segmentPosition-t.segmentPosition),this.reader.fileSize!==null)for(let t of this.currentSegment.seekEntries){let n=gr.find(e=>e.id===t.id);if(!n||this.currentSegment[n.flag]||!this.claimSeekTarget(e+t.segmentPosition))continue;let r=this.reader.requestSliceRange(e+t.segmentPosition,2,16);if(I(r)&&(r=await r),!r)continue;let i=ar(r);if(!i)continue;let{id:a,size:o}=i;if(a!==n.id)continue;dr(o),this.currentSegment[n.flag]=!0;let s=this.reader.requestSlice(r.filePos,o);I(s)&&(s=await s),s&&this.readContiguousElements(s)}this.currentSegment.timestampScale===-1&&(this.currentSegment.timestampScale=1e6,this.currentSegment.timestampFactor=1e3);for(let e of this.currentSegment.tracks)e.defaultDurationNs!==null&&(e.defaultDuration=this.currentSegment.timestampFactor*e.defaultDurationNs/1e9),e.codecDelay=Math.round(this.currentSegment.timestampFactor*e.codecDelayNs/1e9);for(let e of this.currentSegment.cuePoints){let t=this.currentSegment.idToTrack.get(e.trackId);t&&t.cuePoints.push(e)}for(let e of this.currentSegment.tracks){let t=e.cuePoints;t.sort((e,t)=>e.time-t.time);let n=0;for(let e of t)(n===0||e.time!==t[n-1].time)&&(t[n++]=e);t.length=n}let i=null,a=-1/0;for(let e of this.currentSegment.tracks)e.cuePoints.length>a&&(a=e.cuePoints.length,i=e);for(let e of this.currentSegment.tracks)e.cuePoints.length===0&&(e.cuePoints=i.cuePoints);this.currentSegment=null}async readCluster(e,t){if(t.lastReadCluster?.elementStartPos===e)return t.lastReadCluster;let n=this.reader.requestSliceRange(e,2,16);I(n)&&(n=await n),C(n);let r=e,i=ar(n);C(i);let a=i.id;C(a===B.Cluster);let o=i.size,s=n.filePos;o===void 0&&(o=(await lr(this.reader,s,Zn,t.elementEndPos)).pos-s);let c=this.reader.requestSliceRange(s,0,o);I(c)&&(c=await c);let l={segment:t,elementStartPos:r,elementEndPos:s+o,dataStartPos:s,timestamp:-1,trackData:/* @__PURE__ */ new Map};if(c){this.currentCluster=l;try{l.elementEndPos=this.readContiguousElements(c,Zn)}finally{this.currentCluster=null,this.currentBlock=null}}for(let[,e]of l.trackData){let t=e.track;C(e.blocks.length>0);let n=t.info?.type===`audio`?t.info.codec:null,i=n!==null&&(t.decodingInstructions.length===0||!bc.includes(n));for(let t of e.blocks){if(t.timestamp+=l.timestamp,t.frames=this.getBlockFrames(t),i){t.isKeyFrame=!1;for(let e of t.frames){let r=t.data.subarray(e.offset,e.offset+e.size);e.isKeyFrame=Hs(n,r)===`key`,t.isKeyFrame||=e.isKeyFrame}}e.hasKeyFrame||=t.isKeyFrame}e.presentationTimestamps=e.blocks.map((e,t)=>({timestamp:e.timestamp,blockIndex:t})).sort((e,t)=>e.timestamp-t.timestamp);for(let n=0;n<e.presentationTimestamps.length;n++){let r=e.presentationTimestamps[n],i=e.blocks[r.blockIndex];n<e.presentationTimestamps.length-1?i.duration=e.presentationTimestamps[n+1].timestamp-i.timestamp:i.duration===0&&t.defaultDuration!=null&&(i.duration=Math.round(i.frames.length*t.defaultDuration))}let a=e.blocks[e.presentationTimestamps[0].blockIndex],o=e.blocks[O(e.presentationTimestamps).blockIndex];e.startTimestamp=a.timestamp,e.endTimestamp=o.timestamp+o.duration;let s=P(t.clusterPositionCache,e.startTimestamp,e=>e.startTimestamp),c=t.clusterPositionCache[s],u=t.clusterPositionCache[s+1];(!c||c.elementStartPos<r)&&(!u||u.elementStartPos>r)&&t.clusterPositionCache.splice(s+1,0,{elementStartPos:l.elementStartPos,startTimestamp:e.startTimestamp,hasKeyFrame:e.hasKeyFrame})}return t.lastReadCluster=l,t.clusterSummaries.set(e,{elementEndPos:l.elementEndPos,trackIds:new Set(l.trackData.keys())}),l}getTrackDataInCluster(e,t){let n=e.trackData.get(t);if(!n){let r=e.segment.idToTrack.get(t);if(!r)return null;n={track:r,startTimestamp:0,endTimestamp:0,hasKeyFrame:!1,blocks:[],presentationTimestamps:[],lastBlockDurationResolved:!1},e.trackData.set(t,n)}return n}getBlockFrames(e){if(e.lacing===pr.None)return[{offset:0,size:e.data.byteLength,filePos:e.dataFilePos,isKeyFrame:e.isKeyFrame}];let t=Mo.tempFromBytes(e.data);if(t.length===0)throw Error(`Invalid laced block: no data.`);let n=[],r=K(t)+1;switch(e.lacing){case pr.Xiph:{let e=0;for(let i=0;i<r-1;i++){let r=0;for(;t.bufferPos<t.length;){let i=K(t);if(r+=i,i<255){n.push(r),e+=r;break}}}n.push(t.length-(t.bufferPos+e))}break;case pr.FixedSize:{let e=t.length-1,i=Math.floor(e/r);for(let e=0;e<r;e++)n.push(i)}break;case pr.Ebml:{if(r===1){n.push(t.length-t.bufferPos);break}let e=er(t);if(e===null)throw Error(`Invalid EBML lacing: bad frame size.`);let i=e;n.push(i);let a=i;for(let e=1;e<r-1;e++){let e=t.bufferPos,r=er(t);if(r===null)throw Error(`Invalid EBML lacing: bad frame size.`);let o=r-((1<<(t.bufferPos-e)*7-1)-1);i+=o,n.push(i),a+=i}n.push(t.length-(t.bufferPos+a))}break;default:C(!1)}if(n.length!==r||n.some(e=>e<=0))throw Error(`Invalid block lacing: frame sizes don't match the block.`);let i=[],a=t.bufferPos;for(let t of n)i.push({offset:a,size:t,filePos:e.dataFilePos+a,isKeyFrame:e.isKeyFrame}),a+=t;return i}async loadSegmentMetadata(e){for(let t of e.seekEntries){if((t.id!==B.Tags||e.tagsSeen)&&(t.id!==B.Attachments||e.attachmentsSeen)||!this.claimSeekTarget(e.dataStartPos+t.segmentPosition))continue;let n=this.reader.requestSliceRange(e.dataStartPos+t.segmentPosition,2,16);if(I(n)&&(n=await n),!n)continue;let r=ar(n);if(!r||r.id!==t.id)continue;let{size:i}=r;dr(i);let a=this.reader.requestSlice(n.filePos,i);if(I(a)&&(a=await a),a){C(!this.currentSegment),this.currentSegment=e;try{this.readContiguousElements(a)}finally{this.currentSegment=null}}t.id===B.Tags?e.tagsSeen=!0:t.id===B.Attachments&&(e.attachmentsSeen=!0)}}claimSeekTarget(e){return!this.claimedSeekTargets.has(e)&&(this.claimedSeekTargets.add(e),!0)}readContiguousElements(e,t){if(this.elementNestingDepth===64)throw Error(`Invalid file: elements are nested too deeply.`);this.elementNestingDepth++;try{for(;e.remainingLength>=2;){let n=e.filePos;if(!this.traverseElement(e,t))return n}return e.filePos}finally{this.elementNestingDepth--}}traverseElement(e,t){let n=ar(e);if(!n||t&&t.includes(n.id))return!1;let{id:r,size:i}=n,a=e.filePos;if(dr(i),a+i>e.end)return!1;switch(r){case B.DocType:this.isWebM=or(e,i)===`webm`;break;case B.Seek:{if(!this.currentSegment)break;let t={id:-1,segmentPosition:-1};this.currentSegment.seekEntries.push(t),this.readContiguousElements(e.slice(a,i)),(t.id===-1||t.segmentPosition===-1)&&this.currentSegment.seekEntries.pop()}break;case B.SeekID:{let t=this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length-1];if(!t)break;t.id=V(e,i)}break;case B.SeekPosition:{let t=this.currentSegment?.seekEntries[this.currentSegment.seekEntries.length-1];if(!t)break;t.segmentPosition=V(e,i)}break;case B.TimestampScale:{if(!this.currentSegment)break;let t=i===0?1e6:V(e,i);if(t===0)throw Error(`Invalid TimestampScale element: must not be 0.`);this.currentSegment.timestampScale=t,this.currentSegment.timestampFactor=1e9/t}break;case B.Duration:if(!this.currentSegment)break;this.currentSegment.duration=cr(e,i);break;case B.DateUTC:{if(!this.currentSegment)break;let t=nr(e,i);this.currentSegment.metadataTags.creationTime=new Date(Qn+Number(t/1000000n))}break;case B.Title:if(!this.currentSegment)break;this.currentSegment.metadataTags.title??=sr(e,i);break;case B.TrackEntry:if(!this.currentSegment||(this.currentTrack={id:-1,segment:this.currentSegment,demuxer:this,clusterPositionCache:[],cuePoints:[],disposition:{...Dt,primary:!1},trackBacking:null,codecId:null,codecPrivate:null,defaultDuration:null,defaultDurationNs:null,codecDelay:0,codecDelayNs:0,name:null,languageCode:`eng`,hasLanguageBcp47:!1,decodingInstructions:[],info:null},this.readContiguousElements(e.slice(a,i)),!this.currentTrack))break;if(this.currentTrack.decodingInstructions.some(e=>e.data?.type!==`decompress`||e.scope!==mr.Block||e.data.algorithm!==hr.HeaderStripping)&&(L._warn(`Track #${this.currentTrack.id} has an unsupported content encoding; dropping.`),this.currentTrack=null),this.currentTrack&&this.currentSegment.idToTrack.has(this.currentTrack.id)&&(L._warn(`Track #${this.currentTrack.id} is defined more than once; dropping.`),this.currentTrack=null),this.currentTrack&&this.currentTrack.id!==-1&&this.currentTrack.codecId&&this.currentTrack.info){let e=this.currentTrack.codecId.indexOf(`/`),t=e===-1?this.currentTrack.codecId:this.currentTrack.codecId.slice(0,e);if(this.currentTrack.info.type===`video`&&this.currentTrack.info.width!==-1&&this.currentTrack.info.height!==-1){this.currentTrack.info.squarePixelWidth=this.currentTrack.info.width,this.currentTrack.info.squarePixelHeight=this.currentTrack.info.height;let e=this.currentTrack.info.displayWidth,n=this.currentTrack.info.displayHeight,r=this.currentTrack.info.stereoMode;if(e!==null&&[1,8,9,11].includes(r)&&(e*=2),n!==null&&[2,3,6,7].includes(r)&&(n*=2),this.currentTrack.info.displayUnit===0&&(e??=this.currentTrack.info.width,n??=this.currentTrack.info.height),this.currentTrack.info.displayUnit!==4&&e!==null&&n!==null){let t=e*this.currentTrack.info.height,r=n*this.currentTrack.info.width;t>0&&r>0&&(t>r?this.currentTrack.info.squarePixelWidth=Math.round(this.currentTrack.info.width*t/r):this.currentTrack.info.squarePixelHeight=Math.round(this.currentTrack.info.height*r/t))}if(this.currentTrack.codecId===H.avc)this.currentTrack.info.codec=`avc`,this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate;else if(this.currentTrack.codecId===H.hevc)this.currentTrack.info.codec=`hevc`,this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate;else if(t===H.vp8)this.currentTrack.info.codec=`vp8`;else if(t===H.vp9)this.currentTrack.info.codec=`vp9`;else if(t===H.av1)this.currentTrack.info.codec=`av1`;else if(t===H.prores){let e=this.currentTrack.codecPrivate?N.decode(this.currentTrack.codecPrivate):``;wc.includes(e)&&(this.currentTrack.info.codec=`prores`,this.currentTrack.info.proresFormat=e)}let i=this.currentTrack;this.currentTrack.trackBacking=new xr(i),this.currentSegment.tracks.push(this.currentTrack),this.currentSegment.idToTrack.set(this.currentTrack.id,this.currentTrack)}else if(this.currentTrack.info.type===`audio`){if(this.currentTrack.info.outputSampleRate!==null&&(this.currentTrack.info.sampleRate=this.currentTrack.info.outputSampleRate),t===H.aac){if(this.currentTrack.info.codec=`aac`,this.currentTrack.info.aacCodecInfo={isMpeg2:this.currentTrack.codecId.includes(`MPEG2`),objectType:null},this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate,!this.currentTrack.codecPrivate&&this.currentTrack.codecId!==H.aac){let e=this.currentTrack.codecId.split(`/`)[2]??``,t=[`MAIN`,`LC`,`SSR`,`LTP`].indexOf(e)+1;if(t===0)throw Error(`Unknown Matroska AAC codec ID '${this.currentTrack.codecId}'.`);let n=this.currentTrack.codecId.endsWith(`/SBR`);n&&this.currentTrack.info.outputSampleRate===null&&(this.currentTrack.info.sampleRate*=2),this.currentTrack.info.codecDescription=Pt({objectType:n?5:t,outputSampleRate:this.currentTrack.info.sampleRate,outputNumberOfChannels:this.currentTrack.info.numberOfChannels,programConfigElement:null})}}else this.currentTrack.codecId===H.mp3?this.currentTrack.info.codec=`mp3`:t===H.opus?(this.currentTrack.info.codec=`opus`,this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate,this.currentTrack.info.sampleRate=Ac):t===H.vorbis?(this.currentTrack.info.codec=`vorbis`,this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate):t===H.flac?(this.currentTrack.info.codec=`flac`,this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate):t===H.ac3?(this.currentTrack.info.codec=`ac3`,this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate):t===H.eac3?(this.currentTrack.info.codec=`eac3`,this.currentTrack.info.codecDescription=this.currentTrack.codecPrivate):t===H.dts?(this.currentTrack.info.codec=`dts`,this.currentTrack.codecId===`A_DTS/EXPRESS`?this.currentTrack.info.dtsFormat=`dtse`:this.currentTrack.codecId===`A_DTS/LOSSLESS`&&(this.currentTrack.info.dtsFormat=`dtsl`)):t===H.truehd?this.currentTrack.info.codec=`truehd`:this.currentTrack.codecId===`A_PCM/INT/LIT`?this.currentTrack.info.bitDepth===8?this.currentTrack.info.codec=`pcm-u8`:this.currentTrack.info.bitDepth===16?this.currentTrack.info.codec=`pcm-s16`:this.currentTrack.info.bitDepth===24?this.currentTrack.info.codec=`pcm-s24`:this.currentTrack.info.bitDepth===32&&(this.currentTrack.info.codec=`pcm-s32`):this.currentTrack.codecId===`A_PCM/INT/BIG`?this.currentTrack.info.bitDepth===8?this.currentTrack.info.codec=`pcm-u8`:this.currentTrack.info.bitDepth===16?this.currentTrack.info.codec=`pcm-s16be`:this.currentTrack.info.bitDepth===24?this.currentTrack.info.codec=`pcm-s24be`:this.currentTrack.info.bitDepth===32&&(this.currentTrack.info.codec=`pcm-s32be`):this.currentTrack.codecId===`A_PCM/FLOAT/IEEE`&&(this.currentTrack.info.bitDepth===32?this.currentTrack.info.codec=`pcm-f32`:this.currentTrack.info.bitDepth===64&&(this.currentTrack.info.codec=`pcm-f64`));let e=this.currentTrack;this.currentTrack.trackBacking=new Sr(e),this.currentSegment.tracks.push(this.currentTrack),this.currentSegment.idToTrack.set(this.currentTrack.id,this.currentTrack)}}this.currentTrack=null;break;case B.TrackNumber:if(!this.currentTrack)break;this.currentTrack.id=V(e,i);break;case B.TrackType:{if(!this.currentTrack)break;let t=V(e,i);t===1?this.currentTrack.info={type:`video`,width:-1,height:-1,displayWidth:null,displayHeight:null,displayUnit:0,stereoMode:0,squarePixelWidth:-1,squarePixelHeight:-1,horizontalScale:1,verticalScale:1,rotation:0,codec:null,codecDescription:null,colorSpace:{...ye},alphaMode:!1,proresFormat:null}:t===2&&(this.currentTrack.info={type:`audio`,numberOfChannels:1,sampleRate:8e3,outputSampleRate:null,bitDepth:-1,codec:null,codecDescription:null,aacCodecInfo:null,dtsFormat:null})}break;case B.FlagEnabled:if(!this.currentTrack)break;i===0||V(e,i)||(this.currentTrack=null);break;case B.FlagDefault:if(!this.currentTrack)break;this.currentTrack.disposition.default=i===0||!!V(e,i);break;case B.FlagForced:if(!this.currentTrack)break;this.currentTrack.disposition.forced=!!V(e,i);break;case B.FlagOriginal:if(!this.currentTrack)break;this.currentTrack.disposition.original=!!V(e,i);break;case B.FlagHearingImpaired:if(!this.currentTrack)break;this.currentTrack.disposition.hearingImpaired=!!V(e,i);break;case B.FlagVisualImpaired:if(!this.currentTrack)break;this.currentTrack.disposition.visuallyImpaired=!!V(e,i);break;case B.FlagCommentary:if(!this.currentTrack)break;this.currentTrack.disposition.commentary=!!V(e,i);break;case B.CodecID:if(!this.currentTrack)break;this.currentTrack.codecId=or(e,i);break;case B.CodecPrivate:if(!this.currentTrack)break;this.currentTrack.codecPrivate=G(e,i);break;case B.DefaultDuration:if(!this.currentTrack)break;this.currentTrack.defaultDurationNs=V(e,i);break;case B.CodecDelay:if(!this.currentTrack)break;this.currentTrack.codecDelayNs=V(e,i);break;case B.Name:if(!this.currentTrack)break;this.currentTrack.name=sr(e,i);break;case B.Language:if(!this.currentTrack||this.currentTrack.hasLanguageBcp47)break;this.currentTrack.languageCode=i===0?`eng`:or(e,i),Ge(this.currentTrack.languageCode)||(this.currentTrack.languageCode=`und`);break;case B.LanguageBCP47:{if(!this.currentTrack)break;let t=or(e,i).split(`-`)[0];t?this.currentTrack.languageCode=t:this.currentTrack.languageCode=`und`,this.currentTrack.hasLanguageBcp47=!0}break;case B.Video:if(this.currentTrack?.info?.type!==`video`)break;this.readContiguousElements(e.slice(a,i));break;case B.PixelWidth:if(this.currentTrack?.info?.type!==`video`)break;this.currentTrack.info.width=V(e,i);break;case B.PixelHeight:if(this.currentTrack?.info?.type!==`video`)break;this.currentTrack.info.height=V(e,i);break;case B.DisplayWidth:if(this.currentTrack?.info?.type!==`video`)break;this.currentTrack.info.displayWidth=V(e,i);break;case B.DisplayHeight:if(this.currentTrack?.info?.type!==`video`)break;this.currentTrack.info.displayHeight=V(e,i);break;case B.DisplayUnit:if(this.currentTrack?.info?.type!==`video`)break;this.currentTrack.info.displayUnit=V(e,i);break;case B.StereoMode:if(this.currentTrack?.info?.type!==`video`)break;this.currentTrack.info.stereoMode=V(e,i);break;case B.AlphaMode:if(this.currentTrack?.info?.type!==`video`)break;this.currentTrack.info.alphaMode=V(e,i)===1;break;case B.Colour:if(this.currentTrack?.info?.type!==`video`)break;this.readContiguousElements(e.slice(a,i));break;case B.MatrixCoefficients:{if(this.currentTrack?.info?.type!==`video`)break;let t=i===0?2:V(e,i),n=_e[t];this.currentTrack.info.colorSpace.matrix=n}break;case B.Range:{if(this.currentTrack?.info?.type!==`video`)break;let t=V(e,i);this.currentTrack.info.colorSpace.fullRange=t===1||t===2?t===2:void 0}break;case B.TransferCharacteristics:{if(this.currentTrack?.info?.type!==`video`)break;let t=i===0?2:V(e,i),n=he[t];this.currentTrack.info.colorSpace.transfer=n}break;case B.Primaries:{if(this.currentTrack?.info?.type!==`video`)break;let t=i===0?2:V(e,i),n=pe[t];this.currentTrack.info.colorSpace.primaries=n}break;case B.Projection:{if(this.currentTrack?.info?.type!==`video`)break;let t=this.currentTrack.info,n={type:0,yaw:0,pitch:0,roll:0};if(this.currentProjection=n,this.readContiguousElements(e.slice(a,i)),this.currentProjection=null,n.type!==0)break;let r=e=>{try{return Math.round(Math.cos(E(e)*w))}catch{return 1}};t.horizontalScale=r(n.yaw),t.verticalScale=r(n.pitch);try{t.rotation=E(-n.roll)}catch{}}break;case B.ProjectionType:if(!this.currentProjection)break;this.currentProjection.type=V(e,i);break;case B.ProjectionPoseYaw:if(!this.currentProjection)break;this.currentProjection.yaw=cr(e,i);break;case B.ProjectionPosePitch:if(!this.currentProjection)break;this.currentProjection.pitch=cr(e,i);break;case B.ProjectionPoseRoll:if(!this.currentProjection)break;this.currentProjection.roll=cr(e,i);break;case B.Audio:if(this.currentTrack?.info?.type!==`audio`)break;this.readContiguousElements(e.slice(a,i));break;case B.SamplingFrequency:{if(this.currentTrack?.info?.type!==`audio`)break;let t=i===0?8e3:cr(e,i);if(!(t>0)||!Number.isFinite(t))throw Error(`Invalid SamplingFrequency element: must be a positive, finite number.`);this.currentTrack.info.sampleRate=t}break;case B.OutputSamplingFrequency:{if(this.currentTrack?.info?.type!==`audio`)break;let t=cr(e,i);if(!(t>0)||!Number.isFinite(t))throw Error(`Invalid OutputSamplingFrequency element: must be a positive, finite number.`);this.currentTrack.info.outputSampleRate=t}break;case B.Channels:{if(this.currentTrack?.info?.type!==`audio`)break;let t=i===0?1:V(e,i);if(t===0)throw Error(`Invalid Channels element: must not be 0.`);this.currentTrack.info.numberOfChannels=t}break;case B.BitDepth:if(this.currentTrack?.info?.type!==`audio`)break;this.currentTrack.info.bitDepth=V(e,i);break;case B.CuePoint:if(!this.currentSegment)break;this.readContiguousElements(e.slice(a,i)),this.currentCueTime=null;break;case B.CueTime:this.currentCueTime=V(e,i);break;case B.CueTrackPositions:{if(this.currentCueTime===null||!this.currentSegment)break;let t={time:this.currentCueTime,trackId:-1,clusterPosition:-1};this.currentSegment.cuePoints.push(t),this.readContiguousElements(e.slice(a,i)),(t.trackId===-1||t.clusterPosition===-1)&&this.currentSegment.cuePoints.pop()}break;case B.CueTrack:{let t=this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length-1];if(!t)break;t.trackId=V(e,i)}break;case B.CueClusterPosition:{let t=this.currentSegment?.cuePoints[this.currentSegment.cuePoints.length-1];if(!t)break;C(this.currentSegment),t.clusterPosition=this.currentSegment.dataStartPos+V(e,i)}break;case B.Timestamp:if(!this.currentCluster)break;this.currentCluster.timestamp=V(e,i);break;case B.SimpleBlock:{if(!this.currentCluster)break;let t=e.slice(a,i),n=er(t);if(n===null||t.remainingLength<3)break;let r=this.getTrackDataInCluster(this.currentCluster,n);if(!r)break;let o=Io(t),s=K(t),c=s>>1&3,l=!!(s&128),u=t.filePos,d=G(t,t.remainingLength);r.blocks.push({timestamp:o,duration:0,isKeyFrame:l,data:d,dataFilePos:u,lacing:c,frames:[],processed:!1,mainAdditional:null})}break;case B.BlockGroup:if(!this.currentCluster)break;this.readContiguousElements(e.slice(a,i)),this.currentBlock=null;break;case B.Block:{if(!this.currentCluster)break;let t=e.slice(a,i),n=er(t);if(n===null||t.remainingLength<3)break;let r=this.getTrackDataInCluster(this.currentCluster,n);if(!r)break;let o=Io(t),s=K(t)>>1&3,c=t.filePos,l=G(t,t.remainingLength);this.currentBlock={timestamp:o,duration:0,isKeyFrame:!0,data:l,dataFilePos:c,lacing:s,frames:[],processed:!1,mainAdditional:null},r.blocks.push(this.currentBlock)}break;case B.BlockAdditions:this.readContiguousElements(e.slice(a,i));break;case B.BlockMore:{let t=this.currentBlock;if(!t)break;let n={addId:1,data:null};this.currentBlockAdditional=n,this.readContiguousElements(e.slice(a,i)),n.data&&n.addId===1&&(t.mainAdditional=n.data),this.currentBlockAdditional=null}break;case B.BlockAdditional:if(!this.currentBlockAdditional)break;this.currentBlockAdditional.data=G(e,i);break;case B.BlockAddID:if(!this.currentBlockAdditional)break;this.currentBlockAdditional.addId=i===0?1:V(e,i);break;case B.BlockDuration:if(!this.currentBlock)break;this.currentBlock.duration=V(e,i);break;case B.ReferenceBlock:if(!this.currentBlock)break;this.currentBlock.isKeyFrame=!1;break;case B.Tag:this.currentTagTargetIsMovie=!0,this.readContiguousElements(e.slice(a,i));break;case B.Targets:this.readContiguousElements(e.slice(a,i));break;case B.TargetTypeValue:(i===0?50:V(e,i))!==50&&(this.currentTagTargetIsMovie=!1);break;case B.TagTrackUID:case B.TagEditionUID:case B.TagChapterUID:case B.TagAttachmentUID:this.currentTagTargetIsMovie=!1;break;case B.SimpleTag:if(!this.currentTagTargetIsMovie)break;this.currentSimpleTagName=null,this.readContiguousElements(e.slice(a,i));break;case B.TagName:this.currentSimpleTagName=sr(e,i);break;case B.TagString:{if(!this.currentSimpleTagName)break;let t=sr(e,i);this.processTagValue(this.currentSimpleTagName,t)}break;case B.TagBinary:{if(!this.currentSimpleTagName)break;let t=G(e,i);this.processTagValue(this.currentSimpleTagName,t)}break;case B.AttachedFile:{if(!this.currentSegment||this.currentAttachedFile)break;this.currentAttachedFile={fileUid:null,fileName:null,fileMediaType:null,fileData:null,fileDescription:null},this.readContiguousElements(e.slice(a,i));let t=this.currentSegment.metadataTags;if(this.currentAttachedFile.fileUid&&this.currentAttachedFile.fileData&&(t.raw??={},t.raw[this.currentAttachedFile.fileUid.toString()]=new Et(this.currentAttachedFile.fileData,this.currentAttachedFile.fileMediaType??void 0,this.currentAttachedFile.fileName??void 0,this.currentAttachedFile.fileDescription??void 0)),this.currentAttachedFile.fileMediaType?.startsWith(`image/`)&&this.currentAttachedFile.fileData){let e=this.currentAttachedFile.fileName,n=`unknown`;if(e){let t=e.toLowerCase();t.startsWith(`cover.`)?n=`coverFront`:t.startsWith(`back.`)&&(n=`coverBack`)}t.images??=[],t.images.push({data:this.currentAttachedFile.fileData,mimeType:this.currentAttachedFile.fileMediaType,kind:n,name:this.currentAttachedFile.fileName??void 0,description:this.currentAttachedFile.fileDescription??void 0})}this.currentAttachedFile=null}break;case B.FileUID:if(!this.currentAttachedFile)break;this.currentAttachedFile.fileUid=tr(e,i);break;case B.FileName:if(!this.currentAttachedFile)break;this.currentAttachedFile.fileName=sr(e,i);break;case B.FileMediaType:if(!this.currentAttachedFile)break;this.currentAttachedFile.fileMediaType=or(e,i);break;case B.FileData:if(!this.currentAttachedFile)break;this.currentAttachedFile.fileData=G(e,i);break;case B.FileDescription:if(!this.currentAttachedFile)break;this.currentAttachedFile.fileDescription=sr(e,i);break;case B.ContentEncodings:{let t=this.currentTrack;if(!t)break;this.readContiguousElements(e.slice(a,i)),t.decodingInstructions.sort((e,t)=>t.order-e.order)}break;case B.ContentEncoding:{let t=this.currentTrack;if(!t)break;let n={order:0,scope:mr.Block,data:null};this.currentDecodingInstruction=n,this.readContiguousElements(e.slice(a,i)),n.data&&t.decodingInstructions.push(n),this.currentDecodingInstruction=null}break;case B.ContentEncodingOrder:if(!this.currentDecodingInstruction)break;this.currentDecodingInstruction.order=V(e,i);break;case B.ContentEncodingScope:if(!this.currentDecodingInstruction)break;this.currentDecodingInstruction.scope=i===0?mr.Block:V(e,i);break;case B.ContentCompression:if(!this.currentDecodingInstruction)break;this.currentDecodingInstruction.data={type:`decompress`,algorithm:hr.Zlib,settings:null},this.readContiguousElements(e.slice(a,i));break;case B.ContentCompAlgo:if(this.currentDecodingInstruction?.data?.type!==`decompress`)break;this.currentDecodingInstruction.data.algorithm=V(e,i);break;case B.ContentCompSettings:if(this.currentDecodingInstruction?.data?.type!==`decompress`)break;this.currentDecodingInstruction.data.settings=G(e,i);break;case B.ContentEncryption:if(!this.currentDecodingInstruction)break;this.currentDecodingInstruction.data={type:`decrypt`}}return e.filePos=a+i,!0}decodeBlockData(e,t){C(e.decodingInstructions.length>0);let n=t;for(let t of e.decodingInstructions)if(C(t.data),t.data.type===`decompress`)switch(t.data.algorithm){case hr.HeaderStripping:if(t.data.settings&&t.data.settings.length>0){let e=t.data.settings,r=new Uint8Array(e.length+n.length);r.set(e,0),r.set(n,e.length),n=r}}return n}processTagValue(e,t){if(!this.currentSegment?.metadataTags)return;let n=this.currentSegment.metadataTags;if(n.raw??={},n.raw[e]??=t,typeof t==`string`)switch(e.toLowerCase()){case`title`:n.title??=t;break;case`description`:n.description??=t;break;case`artist`:n.artist??=t;break;case`album`:n.album??=t;break;case`album_artist`:n.albumArtist??=t;break;case`genre`:n.genre??=t;break;case`bpm`:{let e=Number.parseInt(t,10);Number.isInteger(e)&&e>0&&(n.beatsPerMinute??=e)}break;case`comment`:n.comment??=t;break;case`lyrics`:n.lyrics??=t;break;case`date`:{let e=Ct(t);e&&(n.date??=e)}break;case`track_number`:case`part_number`:{let e=t.split(`/`),r=Number.parseInt(e[0],10),i=e[1]&&Number.parseInt(e[1],10);Number.isInteger(r)&&r>0&&(n.trackNumber??=r),i&&Number.isInteger(i)&&i>0&&(n.tracksTotal??=i)}break;case`disc_number`:case`disc`:{let e=t.split(`/`),r=Number.parseInt(e[0],10),i=e[1]&&Number.parseInt(e[1],10);Number.isInteger(r)&&r>0&&(n.discNumber??=r),i&&Number.isInteger(i)&&i>0&&(n.discsTotal??=i)}}}getDurationFromMetadata(e){if(e.duration<=0)return null;let t=Math.min(...e.tracks.map(e=>e.codecDelay));return(e.duration-t)/e.timestampFactor}},yr=class{constructor(e){this.internalTrack=e,this.packetToClusterLocation=/* @__PURE__ */ new WeakMap}getNumber(){let e=this.internalTrack.demuxer,t=this.internalTrack.trackBacking.getType(),n=0;for(let r of e.segments)for(let e of r.tracks)if(e.trackBacking.getType()===t&&n++,e===this.internalTrack)return n;C(!1)}getCodec(){throw Error(`Not implemented on base class.`)}getInternalCodecId(){return this.internalTrack.codecId}getName(){return this.internalTrack.name}getLanguageCode(){return this.internalTrack.languageCode}getTimeResolution(){return this.internalTrack.segment.timestampFactor}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getDisposition(){return this.internalTrack.disposition}getPairingMask(){return 1n}getBitrate(){return null}getAverageBitrate(){return null}async getDurationFromMetadata(){return this.internalTrack.demuxer.getDurationFromMetadata(this.internalTrack.segment)}async getLiveRefreshInterval(){return null}async getFirstPacket(e){return this.doPacketLookup(null,e=>e.trackData.get(this.internalTrack.id)?{blockIndex:0,correctBlockFound:!0}:{blockIndex:-1,correctBlockFound:!1},-1/0,1/0,()=>0,e)}intoTimescale(e){return Re(e*this.internalTrack.segment.timestampFactor)+this.internalTrack.codecDelay}async getPacket(e,t){let n=this.intoTimescale(e);return this.doPacketLookup(null,e=>{let t=e.trackData.get(this.internalTrack.id);if(!t)return{blockIndex:-1,correctBlockFound:!1};let r=P(t.presentationTimestamps,n,e=>e.timestamp);return{blockIndex:r===-1?-1:t.presentationTimestamps[r].blockIndex,correctBlockFound:r!==-1&&n<t.endTimestamp}},n,n,e=>{let t=e.frames.length-1;for(;t>0&&br(e,t)>n;)t--;return t},t)}async getNextPacket(e,t){let n=this.packetToClusterLocation.get(e);if(n===void 0)throw Error(`Packet was not created from this track.`);let{cluster:r,blockIndex:i,frameIndex:a}=n,o=r.trackData.get(this.internalTrack.id).blocks[i];return a+1<o.frames.length?this.fetchPacketInCluster(r,i,()=>a+1,t):this.doPacketLookup(n.cluster,e=>{if(e===n.cluster){let t=e.trackData.get(this.internalTrack.id);if(n.blockIndex+1<t.blocks.length)return{blockIndex:n.blockIndex+1,correctBlockFound:!0}}else if(e.trackData.get(this.internalTrack.id))return{blockIndex:0,correctBlockFound:!0};return{blockIndex:-1,correctBlockFound:!1}},-1/0,1/0,()=>0,t)}async getKeyPacket(e,t){let n=this.intoTimescale(e);return this.doPacketLookup(null,e=>{let t=e.trackData.get(this.internalTrack.id);if(!t)return{blockIndex:-1,correctBlockFound:!1};let r=Ae(t.presentationTimestamps,e=>t.blocks[e.blockIndex].isKeyFrame&&e.timestamp<=n);return{blockIndex:r===-1?-1:t.presentationTimestamps[r].blockIndex,correctBlockFound:r!==-1&&n<t.endTimestamp}},n,n,e=>{for(let t=e.frames.length-1;t>0;t--)if(e.frames[t].isKeyFrame&&br(e,t)<=n)return t;return e.frames.findIndex(e=>e.isKeyFrame)},t,!0)}async getNextKeyPacket(e,t){let n=this.packetToClusterLocation.get(e);if(n===void 0)throw Error(`Packet was not created from this track.`);let{cluster:r,blockIndex:i,frameIndex:a}=n,o=r.trackData.get(this.internalTrack.id).blocks[i].frames.findIndex((e,t)=>t>a&&e.isKeyFrame);return o===-1?this.doPacketLookup(n.cluster,e=>{if(e===n.cluster){let t=e.trackData.get(this.internalTrack.id);for(let e=n.blockIndex+1;e<t.blocks.length;e++)if(t.blocks[e].isKeyFrame)return{blockIndex:e,correctBlockFound:!0}}else{let t=e.trackData.get(this.internalTrack.id);if(t&&t.hasKeyFrame){let e=t.blocks.findIndex(e=>e.isKeyFrame);return C(e!==-1),{blockIndex:e,correctBlockFound:!0}}}return{blockIndex:-1,correctBlockFound:!1}},-1/0,1/0,e=>e.frames.findIndex(e=>e.isKeyFrame),t):this.fetchPacketInCluster(r,i,()=>o,t)}async doPacketLookup(e,t,n,r,i,a,o=!1){let s=await this.performClusterLookup(e,t,n,r,o);return s&&this.fetchPacketInCluster(s.cluster,s.blockIndex,i,a)}async fetchPacketInCluster(e,t,n,r){let i=e.trackData.get(this.internalTrack.id),a=i.blocks[t];C(a);let{demuxer:o,decodingInstructions:s,info:c}=this.internalTrack,l=c?.codec===`prores`;if(!a.processed&&(s.length>0||l)){let e=a.frames.map(e=>{let t=a.data.subarray(e.offset,e.offset+e.size);if(s.length>0&&(t=o.decodeBlockData(this.internalTrack,t)),l&&!(t.length>=8&&t[4]===105&&t[5]===99&&t[6]===112&&t[7]===102)){let e=new Uint8Array(t.length+8);M(e).setUint32(0,e.length,!1),e[4]=105,e[5]=99,e[6]=112,e[7]=102,e.set(t,8),t=e}return t}),t=0;for(let n=0;n<e.length;n++)a.frames[n].offset=t,a.frames[n].size=e[n].byteLength,t+=e[n].byteLength;if(e.length===1)a.data=e[0];else{a.data=new Uint8Array(t);for(let t=0;t<e.length;t++)a.data.set(e[t],a.frames[t].offset)}}if(a.processed=!0,!i.lastBlockDurationResolved&&a.duration===0&&t===O(i.presentationTimestamps).blockIndex){let t=await this.performClusterLookup(e,t=>t!==e&&t.trackData.has(this.internalTrack.id)?{blockIndex:0,correctBlockFound:!0}:{blockIndex:-1,correctBlockFound:!1},-1/0,1/0);if(t){let e=t.cluster.trackData.get(this.internalTrack.id).startTimestamp;e>a.timestamp&&(a.duration=e-a.timestamp,i.endTimestamp=e)}else if(c?.type===`audio`&&c.codec){let e={codec:Oc(c),numberOfChannels:c.numberOfChannels,sampleRate:c.sampleRate,description:c.codecDescription??void 0};try{let t=0,n=null;for(let r of a.frames){let i=a.data.subarray(r.offset,r.offset+r.size);t+=Us(c.codec,e,i,n),n=i}a.duration=Math.round(this.internalTrack.segment.timestampFactor*t),i.endTimestamp=a.timestamp+a.duration}catch{}}i.lastBlockDurationResolved=!0}let u=n(a),d=a.frames[u];C(d);let f=a.data.subarray(d.offset,d.offset+d.size),p=r.metadataOnly?tn:f,{codecDelay:m,segment:h}=this.internalTrack,g=br(a,u),_=(g-m)/h.timestampFactor,v=(br(a,u+1)-g)/h.timestampFactor,y={};a.mainAdditional&&c?.type===`video`&&c.alphaMode&&(y.alpha=r.metadataOnly?tn:a.mainAdditional,y.alphaByteLength=a.mainAdditional.byteLength);let b=new nn(p,d.isKeyFrame?`key`:`delta`,_,v,d.filePos,f.byteLength,y);return this.packetToClusterLocation.set(b,{cluster:e,blockIndex:t,frameIndex:u}),b}async performClusterLookup(e,t,n,r,i=!1){let{demuxer:a,segment:o,cuePoints:s,clusterPositionCache:c}=this.internalTrack,l=null,u=-1;if(e){let{blockIndex:n,correctBlockFound:r}=t(e);if(r)return{cluster:e,blockIndex:n};n!==-1&&(l=e,u=n)}let d=P(s,n,e=>e.time),f=P(c,n,e=>e.startTimestamp),p=1/0;for(;;){for(;d!==-1&&s[d].clusterPosition>=p;)d--;for(;f!==-1&&(c[f].elementStartPos>=p||i&&!c[f].hasKeyFrame);)f--;let n=Math.max(s[d]?.clusterPosition??0,c[f]?.elementStartPos??0)||null,m,h=null;e?n===null||e.elementStartPos>=n?(m=e.elementEndPos,h=e):m=n:m=n??o.clusterSeekStartPos;let g=h?h.elementStartPos:m;for(;(o.elementEndPos===null||m<=o.elementEndPos-2)&&m<p;){if(h){let e=h.trackData.get(this.internalTrack.id);if(e&&e.startTimestamp>r)break;h=null}let e=o.clusterSummaries.get(m);if(e&&!e.trackIds.has(this.internalTrack.id)){m=e.elementEndPos;continue}let n=a.reader.requestSliceRange(m,2,16);if(I(n)&&(n=await n),!n)break;let i=m,s=ar(n);if(o.elementEndPos===null&&s&&Yn.includes(s.id)){o.elementEndPos=i;break}if(!s||!Xn.includes(s.id)&&s.id!==B.Void){let e=await ur(a.reader,i+1,Xn,Math.min(o.elementEndPos??1/0,i+_r));if(e){m=e;continue}break}let c=s.id,d=s.size,f=n.filePos;if(c===B.Cluster){h=await a.readCluster(i,o),d=h.elementEndPos-f;let{blockIndex:e,correctBlockFound:n}=t(h);if(n)return{cluster:h,blockIndex:e};e!==-1&&(l=h,u=e)}d===void 0&&(C(c!==B.Cluster),d=(await lr(a.reader,f,Zn,o.elementEndPos)).pos-f),m=f+d}if(n===null||l&&l.elementStartPos>=n)break;p=g,e=null}return l?{cluster:l,blockIndex:u}:null}};const br=(e,t)=>e.timestamp+Math.floor(e.duration*t/e.frames.length);var xr=class extends yr{constructor(e){super(e),this.decoderConfigPromise=null}getType(){return`video`}getCodec(){return this.internalTrack.info.codec}getCodedWidth(){return this.internalTrack.info.width}getCodedHeight(){return this.internalTrack.info.height}getSquarePixelWidth(){return this.internalTrack.info.squarePixelWidth}getSquarePixelHeight(){return this.internalTrack.info.squarePixelHeight}getTransformationMatrix(){let e=this.internalTrack.info,t=oe(ae(e.horizontalScale,e.verticalScale),re(e.rotation));return ee(t,e.width,e.height)}async getColorSpace(){let e=await this.getDecoderConfig();return e?{primaries:e.colorSpace?.primaries,transfer:e.colorSpace?.transfer,matrix:e.colorSpace?.matrix,fullRange:e.colorSpace?.fullRange}:this.internalTrack.info.colorSpace}async canBeTransparent(){return this.internalTrack.info.alphaMode||this.internalTrack.info.codec===`prores`&&(this.internalTrack.info.proresFormat===`ap4h`||this.internalTrack.info.proresFormat===`ap4x`)}async getDecoderConfig(){return this.internalTrack.info.codec?this.decoderConfigPromise??=(async()=>{let e=this.internalTrack.codecPrivate,t=this.internalTrack.info.codec===`av1`&&e?Ns(e.subarray(4)):null,n=null;(this.internalTrack.info.codec===`vp9`||this.internalTrack.info.codec===`av1`&&!t||this.internalTrack.info.codec===`prores`||this.internalTrack.info.codec===`avc`&&!this.internalTrack.info.codecDescription||this.internalTrack.info.codec===`hevc`&&!this.internalTrack.info.codecDescription)&&(n=await this.getFirstPacket({})),this.internalTrack.info.codec===`av1`&&n&&(t=Ns(n.data));let r={width:this.internalTrack.info.width,height:this.internalTrack.info.height,codec:this.internalTrack.info.codec,codecDescription:this.internalTrack.info.codecDescription,colorSpace:this.internalTrack.info.colorSpace,avcType:1,avcCodecInfo:this.internalTrack.info.codec===`avc`&&n?os(n.data):null,hevcType:`hev1`,hevcCodecInfo:this.internalTrack.info.codec===`hevc`&&n?vs(n.data):null,vp9CodecInfo:this.internalTrack.info.codec===`vp9`&&n?As(n.data):null,av1CodecInfo:t,proresCodecInfo:this.internalTrack.info.codec===`prores`&&n?Fs(n.data):null,proresFormat:this.internalTrack.info.proresFormat};if(!ve(this.internalTrack.info.colorSpace)){let e=Dc(r);this.internalTrack.info.colorSpace.primaries??=e.primaries,this.internalTrack.info.colorSpace.transfer??=e.transfer,this.internalTrack.info.colorSpace.matrix??=e.matrix,this.internalTrack.info.colorSpace.fullRange??=e.fullRange}let i={codec:Ec(r),codedWidth:this.internalTrack.info.width,codedHeight:this.internalTrack.info.height,description:this.internalTrack.info.codecDescription??void 0,colorSpace:this.internalTrack.info.colorSpace};return(this.internalTrack.info.width!==this.internalTrack.info.squarePixelWidth||this.internalTrack.info.height!==this.internalTrack.info.squarePixelHeight)&&(i.displayAspectWidth=this.internalTrack.info.squarePixelWidth,i.displayAspectHeight=this.internalTrack.info.squarePixelHeight),i})():null}},Sr=class extends yr{constructor(e){super(e),this.decoderConfigPromise=null}getType(){return`audio`}getCodec(){return this.internalTrack.info.codec}getNumberOfChannels(){return this.internalTrack.info.numberOfChannels}getSampleRate(){return this.internalTrack.info.sampleRate}async getDecoderConfig(){return this.internalTrack.info.codec?this.decoderConfigPromise??=(async()=>{if(this.internalTrack.info.codec===`dts`&&!this.internalTrack.info.dtsFormat){let e=await this.getFirstPacket({});this.internalTrack.info.dtsFormat=e&&fc(e.data)}return{codec:Oc({codec:this.internalTrack.info.codec,codecDescription:this.internalTrack.info.codecDescription,aacCodecInfo:this.internalTrack.info.aacCodecInfo,dtsFormat:this.internalTrack.info.dtsFormat}),numberOfChannels:this.internalTrack.info.numberOfChannels,sampleRate:this.internalTrack.info.sampleRate,description:this.internalTrack.info.codecDescription??void 0}})():null}},Cr
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;(function(e){e[e.Unsynchronisation=128]=`Unsynchronisation`,e[e.ExtendedHeader=64]=`ExtendedHeader`,e[e.ExperimentalIndicator=32]=`ExperimentalIndicator`,e[e.Footer=16]=`Footer`})(Cr||={});var wr;(function(e){e[e.ISO_8859_1=0]=`ISO_8859_1`,e[e.UTF_16_WITH_BOM=1]=`UTF_16_WITH_BOM`,e[e.UTF_16_BE_NO_BOM=2]=`UTF_16_BE_NO_BOM`,e[e.UTF_8=3]=`UTF_8`})(wr||={});const Tr=/* @__PURE__ */ `Blues.Classic rock.Country.Dance.Disco.Funk.Grunge.Hip-hop.Jazz.Metal.New age.Oldies.Other.Pop.Rhythm and blues.Rap.Reggae.Rock.Techno.Industrial.Alternative.Ska.Death metal.Pranks.Soundtrack.Euro-techno.Ambient.Trip-hop.Vocal.Jazz & funk.Fusion.Trance.Classical.Instrumental.Acid.House.Game.Sound clip.Gospel.Noise.Alternative rock.Bass.Soul.Punk.Space.Meditative.Instrumental pop.Instrumental rock.Ethnic.Gothic.Darkwave.Techno-industrial.Electronic.Pop-folk.Eurodance.Dream.Southern rock.Comedy.Cult.Gangsta.Top 40.Christian rap.Pop/funk.Jungle music.Native US.Cabaret.New wave.Psychedelic.Rave.Showtunes.Trailer.Lo-fi.Tribal.Acid punk.Acid jazz.Polka.Retro.Musical.Rock 'n' roll.Hard rock.Folk.Folk rock.National folk.Swing.Fast fusion.Bebop.Latin.Revival.Celtic.Bluegrass.Avantgarde.Gothic rock.Progressive rock.Psychedelic rock.Symphonic rock.Slow rock.Big band.Chorus.Easy listening.Acoustic.Humour.Speech.Chanson.Opera.Chamber music.Sonata.Symphony.Booty bass.Primus.Porn groove.Satire.Slow jam.Club.Tango.Samba.Folklore.Ballad.Power ballad.Rhythmic Soul.Freestyle.Duet.Punk rock.Drum solo.A cappella.Euro-house.Dance hall.Goa music.Drum & bass.Club-house.Hardcore techno.Terror.Indie.Britpop.Negerpunk.Polsk punk.Beat.Christian gangsta rap.Heavy metal.Black metal.Crossover.Contemporary Christian.Christian rock.Merengue.Salsa.Thrash metal.Anime.Jpop.Synthpop.Christmas.Art rock.Baroque.Bhangra.Big beat.Breakbeat.Chillout.Downtempo.Dub.EBM.Eclectic.Electro.Electroclash.Emo.Experimental.Garage.Global.IDM.Illbient.Industro-Goth.Jam Band.Krautrock.Leftfield.Lounge.Math rock.New romantic.Nu-breakz.Post-punk.Post-rock.Psytrance.Shoegaze.Space rock.Trop rock.World music.Neoclassical.Audiobook.Audio theatre.Neue Deutsche Welle.Podcast.Indie rock.G-Funk.Dubstep.Garage rock.Psybient`.split(`.`),Er=(e,t)=>{let n=e.filePos;t.raw??={},t.raw.TAG??=G(e,125),e.filePos=n;let r=Dr(e,30);r&&(t.title??=r);let i=Dr(e,30);i&&(t.artist??=i);let a=Dr(e,30);a&&(t.album??=a);let o=Dr(e,4),s=Number.parseInt(o,10);Number.isInteger(s)&&s>0&&(t.date??=xt(s));let c=G(e,30),l;if(c[28]===0&&c[29]!==0){let n=c[29];n>0&&(t.trackNumber??=n),e.skip(-30),l=Dr(e,28),e.skip(2)}else e.skip(-30),l=Dr(e,30);l&&(t.comment??=l);let u=K(e);u<Tr.length&&(t.genre??=Tr[u])},Dr=(e,t)=>{let n=G(e,t),r=it(n.indexOf(0),n.length),i=n.subarray(0,r),a=``;for(let e=0;e<i.length;e++)a+=String.fromCharCode(i[e]);return a.trimEnd()},Or=async(e,t)=>{let n=t;for(;;){let t=e.requestSlice(n,10);if(I(t)&&(t=await t),!t)return n;let r=kr(t);if(!r)return n;n=t.filePos+r.size}},kr=e=>{let t=e.filePos,n=Y(e,3),r=K(e),i=K(e),a=K(e),o=J(e);if(n!==`ID3`||r===255||i===255||o&2155905152)return e.filePos=t,null;let s=Yt(o);return r===4&&a&Cr.Footer&&(s+=10),{majorVersion:r,revision:i,flags:a,size:s}},Ar=(e,t,n)=>{if(![2,3,4].includes(t.majorVersion)){L._warn(`Unsupported ID3v2 major version: ${t.majorVersion}`);return}if(t.majorVersion===2&&t.flags&Cr.ExtendedHeader){L._warn(`Skipping compressed ID3v2.2 tag`);return}let r=t.majorVersion===4&&t.flags&Cr.Footer?t.size-10:t.size,i=new jr(t,G(e,r));if(t.flags&Cr.Unsynchronisation&&t.majorVersion<=3&&i.ununsynchronizeAll(),t.flags&Cr.ExtendedHeader){if(i.bytes.length<4)return;let e=i.readU32();t.majorVersion===3?i.pos+=e:i.pos+=Yt(e)-4}let a=null,o=null;for(;i.pos<=i.bytes.length-i.frameHeaderSize();){let e=i.readId3V2Frame();if(!e)break;let r=Math.min(i.pos+e.size,i.bytes.length),s=r,c=!1,l=!1,u=!1,d=!1,f=!1;if(t.majorVersion===3?(c=!!(e.flags&64),l=!!(e.flags&128),d=!!(e.flags&32)):t.majorVersion===4&&(d=!!(e.flags&64),c=!!(e.flags&4),l=!!(e.flags&8),u=!!(e.flags&2)||!!(t.flags&Cr.Unsynchronisation),f=!!(e.flags&1)),c){L._warn(`Skipping encrypted ID3v2 frame ${e.id}`),i.pos=r;continue}if(l){L._warn(`Skipping compressed ID3v2 frame ${e.id}`),i.pos=r;continue}d&&(i.pos+=1),f&&(i.pos+=4),u&&(s=i.ununsynchronizeRegion(i.pos,s));let p=i.pos,m=t=>{if(s-i.pos<t)throw Error(`Invalid ID3v2 ${e.id} frame: too short.`)};if(n.raw??={},e.id===`TXXX`||e.id===`TXX`){let t=n.raw[e.id]??={};m(1);let r=i.readId3V2TextEncoding(),a=i.readId3V2Text(r,s),o=i.readId3V2Text(r,s);t[a]??=o}else if(e.id[0]===`T`)n.raw[e.id]??=i.readId3V2EncodingAndText(s);else{let t=i.readBytes(s-i.pos),r=n.raw[e.id];r instanceof Uint8Array?n.raw[e.id]=[r,t]:Array.isArray(r)?r.push(t):n.raw[e.id]??=t}switch(i.pos=p,e.id){case`TIT2`:case`TT2`:n.title??=i.readId3V2EncodingAndText(s);break;case`TIT3`:case`TT3`:n.description??=i.readId3V2EncodingAndText(s);break;case`TPE1`:case`TP1`:n.artist??=i.readId3V2EncodingAndText(s);break;case`TALB`:case`TAL`:n.album??=i.readId3V2EncodingAndText(s);break;case`TPE2`:case`TP2`:n.albumArtist??=i.readId3V2EncodingAndText(s);break;case`TRCK`:case`TRK`:{let e=i.readId3V2EncodingAndText(s).split(`/`),t=Number.parseInt(e[0],10),r=e[1]&&Number.parseInt(e[1],10);Number.isInteger(t)&&t>0&&(n.trackNumber??=t),r&&Number.isInteger(r)&&r>0&&(n.tracksTotal??=r)}break;case`TPOS`:case`TPA`:{let e=i.readId3V2EncodingAndText(s).split(`/`),t=Number.parseInt(e[0],10),r=e[1]&&Number.parseInt(e[1],10);Number.isInteger(t)&&t>0&&(n.discNumber??=t),r&&Number.isInteger(r)&&r>0&&(n.discsTotal??=r)}break;case`TCON`:case`TCO`:{let e=i.readId3V2EncodingAndText(s),t=/^\((\d+)\)/.exec(e);if(t){let e=Number.parseInt(t[1]);if(Tr[e]!==void 0){n.genre??=Tr[e];break}}if(t=/^\d+$/.exec(e),t){let e=Number.parseInt(t[0]);if(Tr[e]!==void 0){n.genre??=Tr[e];break}}n.genre??=e}break;case`TDRC`:{let e=Ct(i.readId3V2EncodingAndText(s));e&&(n.date??=e)}break;case`TYER`:case`TYE`:{let e=i.readId3V2EncodingAndText(s),t=Number.parseInt(e,10);Number.isInteger(t)&&(a??=t)}break;case`TDAT`:case`TDA`:o??=i.readId3V2EncodingAndText(s);break;case`TBPM`:case`TBP`:{let e=i.readId3V2EncodingAndText(s),t=Number.parseInt(e,10);Number.isInteger(t)&&t>0&&(n.beatsPerMinute??=t)}break;case`USLT`:case`ULT`:{m(4);let e=i.readId3V2TextEncoding();i.pos+=3,i.readId3V2Text(e,s),n.lyrics??=i.readId3V2Text(e,s)}break;case`COMM`:case`COM`:{m(4);let e=i.readId3V2TextEncoding();i.pos+=3,i.readId3V2Text(e,s)===``&&(n.comment??=i.readId3V2Text(e,s))}break;case`APIC`:case`PIC`:{m(1);let e=i.readId3V2TextEncoding(),r;if(t.majorVersion===2){m(3);let e=i.readAscii(3);r=e===`PNG`?`image/png`:e===`JPG`?`image/jpeg`:`image/*`}else r=i.readId3V2Text(wr.ISO_8859_1,s);m(1);let a=i.readU8(),o=i.readId3V2Text(e,s).trimEnd(),c=s-i.pos;if(c>=0){let e=i.readBytes(c);n.images||=[],n.images.push({data:e,mimeType:r,kind:a===3?`coverFront`:a===4?`coverBack`:`unknown`,description:o})}}break;default:i.pos+=e.size}i.pos=r}if(a!==null){let e=xt(a),t=/^(0[1-9]|[12]\d|3[01])(0[1-9]|1[0-2])$/.exec(o??``);if(t){let n=Number(t[1]),r=xt(a,Number(t[2])-1,n);r.getUTCDate()===n&&(e=r)}Number.isNaN(e.getTime())||(n.date??=e)}};var jr=class{constructor(e,t){this.header=e,this.bytes=t,this.pos=0,this.ownsBytes=!1,this.view=new DataView(t.buffer,t.byteOffset,t.byteLength)}frameHeaderSize(){return this.header.majorVersion===2?6:10}ununsynchronizeAll(){let e=new Uint8Array(this.bytes.length),t=0;for(let n=0;n<this.bytes.length;n++){let r=this.bytes[n];e[t++]=r,r===255&&n!==this.bytes.length-1&&this.bytes[n+1]===0&&n++}this.bytes=e.subarray(0,t),this.view=M(this.bytes)}ununsynchronizeRegion(e,t){this.ownsBytes||=(this.bytes=this.bytes.slice(),this.view=M(this.bytes),!0);let n=e;for(let r=e;r<t;r++){let e=this.bytes[r];this.bytes[n++]=e,e===255&&r!==t-1&&this.bytes[r+1]===0&&r++}return n}readBytes(e){let t=this.bytes.subarray(this.pos,this.pos+e);return this.pos+=e,t}readU8(){let e=this.view.getUint8(this.pos);return this.pos+=1,e}readU16(){let e=this.view.getUint16(this.pos,!1);return this.pos+=2,e}readU24(){let e=this.view.getUint16(this.pos,!1),t=this.view.getUint8(this.pos+2);return this.pos+=3,e*256+t}readU32(){let e=this.view.getUint32(this.pos,!1);return this.pos+=4,e}readAscii(e){let t=``;for(let n=0;n<e;n++)t+=String.fromCharCode(this.view.getUint8(this.pos+n));return this.pos+=e,t}readId3V2Frame(){if(this.header.majorVersion===2){let e=this.readAscii(3);return e===`\0\0\0`?null:{id:e,size:this.readU24(),flags:0}}{let e=this.readAscii(4);if(e===`\0\0\0\0`)return null;let t=this.readU32(),n=!(t&2155905152),r=this.header.majorVersion===4&&n?Yt(t):t,i=this.readU16(),a=this.pos,o=e=>{let t=a+e;if(t>this.bytes.length)return!1;if(t<=this.bytes.length-this.frameHeaderSize()){this.pos=t;let e=this.readAscii(4);if(e!==`\0\0\0\0`&&!/[0-9A-Z]{4}/.test(e))return!1}return!0};if(n&&!o(r)){let e=this.header.majorVersion===4?t:Yt(t);o(e)&&(r=e)}return this.pos=a,{id:e,size:r,flags:i}}}readId3V2TextEncoding(){let e=this.readU8();if(e>3)throw Error(`Unsupported text encoding: ${e}`);return e}readId3V2Text(e,t){let n=this.pos,r=this.readBytes(t-this.pos);switch(e){case wr.ISO_8859_1:{let e=``;for(let t=0;t<r.length;t++){let i=r[t];if(i===0){this.pos=n+t+1;break}e+=String.fromCharCode(i)}return e}case wr.UTF_16_WITH_BOM:if(r[0]===255&&r[1]===254){let e=new le(`utf-16le`),t=it(r.findIndex((e,t)=>e===0&&r[t+1]===0&&t%2==0),r.length);return this.pos=n+Math.min(t+2,r.length),e.decode(r.subarray(2,t))}if(r[0]===254&&r[1]===255){let e=new le(`utf-16be`),t=it(r.findIndex((e,t)=>e===0&&r[t+1]===0&&t%2==0),r.length);return this.pos=n+Math.min(t+2,r.length),e.decode(r.subarray(2,t))}if(r[0]===0&&r[1]===0)return this.pos=n+2,``;{let e=it(r.findIndex(e=>e===0),r.length);return this.pos=n+Math.min(e+1,r.length),N.decode(r.subarray(0,e))}case wr.UTF_16_BE_NO_BOM:{let e=new le(`utf-16be`),t=it(r.findIndex((e,t)=>e===0&&r[t+1]===0&&t%2==0),r.length);return this.pos=n+Math.min(t+2,r.length),e.decode(r.subarray(0,t))}case wr.UTF_8:{let e=it(r.findIndex(e=>e===0),r.length);return this.pos=n+Math.min(e+1,r.length),N.decode(r.subarray(0,e))}}}readId3V2EncodingAndText(e){if(this.pos>=e)return``;let t=this.readId3V2TextEncoding();return this.readId3V2Text(t,e)}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const Mr=async(e,t,n,r)=>{let i=t;for(;;){let a=await Nr(e,i,t+n,r);if(!a)return null;let{header:o}=a,s=qt(o.mpegVersionId,o.channel),c=e.requestSlice(a.startPos+s,4);if(I(c)&&(c=await c),c){let e=J(c);if(e===1483304551||e===1231971951)return a}let l=a.startPos+o.totalSize;if(l===e.fileSize)return a;if(l+128===e.fileSize){let t=e.requestSlice(l,3);if(I(t)&&(t=await t),t&&Y(t,3)===`TAG`)return a}let u=await Nr(e,l,l+4);if(u&&u.header.channel===o.channel&&u.header.sampleRate===o.sampleRate)return a;i=a.startPos+1}},Nr=async(e,t,n,r=null)=>{let i=2**16,a=t;for(;n===null||a<n;){let t=n===null?i:Math.min(i,n-a),o=e.requestSliceRange(a,4,t);if(I(o)&&(o=await o),!o||o.length<4)break;for(;o.remainingLength>=4;){let t=o.filePos,n=J(o),i=e.fileSize===null?null:e.fileSize-a,s=Jt(n,i);if(s.header&&(!r||s.header.sampleRate===r.sampleRate&&s.header.mpegVersionId===r.mpegVersionId&&s.header.layer===r.layer&&Zt(s.header.channel)===Zt(r.channel)))return{header:s.header,startPos:a};o.filePos=t+s.bytesAdvanced,a=o.filePos}}return null}
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;var Pr=class extends en{constructor(e){super(e),this.metadataPromise=null,this.firstFrameHeader=null,this.firstFrameHeaderPos=null,this.xingFrameHeader=null,this.xingFrameHeaderPos=null,this.loadedSamples=[],this.metadataTags=null,this.xingData=null,this.trackBackings=[],this.readingMutex=new xe,this.lastSampleLoaded=!1,this.lastLoadedPos=0,this.nextTimestampInSamples=0,this.primingDelay=0,this.reader=e._reader}async readMetadata(){return this.metadataPromise??=(async()=>{for(;!this.firstFrameHeader&&!this.lastSampleLoaded;)await this.advanceReader();if(!this.firstFrameHeader&&this.xingFrameHeader&&(this.firstFrameHeader=this.xingFrameHeader,this.firstFrameHeaderPos=this.xingFrameHeaderPos),!this.firstFrameHeader)throw Error(`No valid MP3 frame found.`);this.trackBackings=[new Fr(this)]})()}async advanceReader(){let e;if(this.lastLoadedPos===0){let t=await Or(this.reader,0);e=await Mr(this.reader,t,4096,null)}else if(e=await Nr(this.reader,this.lastLoadedPos,this.lastLoadedPos+2,this.firstFrameHeader),!e){if(this.firstFrameHeader){let e=this.reader.requestSlice(this.lastLoadedPos,5);if(I(e)&&(e=await e),e)for(let t=0;t<2;t++){e.filePos=this.lastLoadedPos+t;let{header:n}=Jt(J(e),null);if(n&&n.sampleRate!==this.firstFrameHeader.sampleRate){L._warn(`The sample rate changes mid-stream (from ${this.firstFrameHeader.sampleRate} Hz to ${n.sampleRate} Hz), which isn't properly supported or handled by Mediabunny.`),this.lastSampleLoaded=!0;return}}}let t=await Or(this.reader,this.lastLoadedPos+1);e=await Mr(this.reader,t,2**16,this.firstFrameHeader)}if(!e){this.lastSampleLoaded=!0;return}let t=e.header;this.lastLoadedPos=e.startPos+t.totalSize-1;let n=qt(t.mpegVersionId,t.channel),r=this.reader.requestSlice(e.startPos+n,4);if(I(r)&&(r=await r),r){let i=J(r);if(i===1483304551||i===1231971951){if(this.xingFrameHeader||(this.xingFrameHeader=t,this.xingFrameHeaderPos=e.startPos),!this.xingData){let r=this.reader.requestSlice(e.startPos+n+4,8);if(I(r)&&(r=await r),r){let a=G(r,8),o=M(a),s=o.getUint32(0,!1);this.xingData={isVbr:i===1483304551,frameCount:s&Xt.FrameCount?o.getUint32(4,!1):null};let c=e.startPos+n+8+(s&Xt.FrameCount?4:0)+(s&Xt.FileSize?4:0)+(s&Xt.Toc?100:0)+(s&Xt.Quality?4:0);if(!this.firstFrameHeader&&c+24<=e.startPos+t.totalSize){let e=this.reader.requestSlice(c,24);if(I(e)&&(e=await e),e){let t=G(e,24),n=String.fromCharCode(...t.subarray(0,4));(n===`LAME`||n===`Lavf`||n===`Lavc`)&&(this.primingDelay=(t[21]<<4|t[22]>>4)+529,this.nextTimestampInSamples=-this.primingDelay)}}}}return}}let i=t.layer===1?this.reader.requestSlice(e.startPos+4+32,18):null;if(I(i)&&(i=await i),i){let n=J(i),r=q(i);if(n===1447187017&&r===1){if(this.xingFrameHeader||(this.xingFrameHeader=t,this.xingFrameHeaderPos=e.startPos),!this.xingData){i.skip(8);let e=J(i);this.xingData={isVbr:!0,frameCount:e}}return}}this.firstFrameHeader||(this.firstFrameHeader=t,this.firstFrameHeaderPos=e.startPos);let a=t.audioSamplesInFrame/this.firstFrameHeader.sampleRate,o={timestamp:this.nextTimestampInSamples/this.firstFrameHeader.sampleRate,duration:a,dataStart:e.startPos,dataSize:t.totalSize};this.loadedSamples.push(o),this.nextTimestampInSamples+=t.audioSamplesInFrame}async getMimeType(){return`audio/mpeg`}async getTrackBackings(){return await this.readMetadata(),this.trackBackings}async getMetadataTags(){let e=await this.readingMutex.acquire();try{if(await this.readMetadata(),this.metadataTags)return this.metadataTags;this.metadataTags={};let e=0,t=!1;for(;;){let n=this.reader.requestSlice(e,10);if(I(n)&&(n=await n),!n)break;let r=kr(n);if(!r)break;t=!0;let i=this.reader.requestSlice(n.filePos,r.size);if(I(i)&&(i=await i),!i)break;Ar(i,r,this.metadataTags),e=n.filePos+r.size}if(!t&&this.reader.fileSize!==null&&this.reader.fileSize>=128){let e=this.reader.requestSlice(this.reader.fileSize-128,128);I(e)&&(e=await e),C(e),Y(e,3)===`TAG`&&Er(e,this.metadataTags)}return this.metadataTags}finally{e()}}},Fr=class{constructor(e){this.demuxer=e}getType(){return`audio`}getNumber(){return 1}getTimeResolution(){return C(this.demuxer.firstFrameHeader),this.demuxer.firstFrameHeader.sampleRate}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getPairingMask(){return 1n}getBitrate(){return null}getAverageBitrate(){return null}async getDurationFromMetadata(){let e=this.demuxer;if(C(e.firstFrameHeader!==null),C(e.firstFrameHeaderPos!==null),e.xingData&&e.xingData.frameCount!==null)return(e.xingData.frameCount*e.firstFrameHeader.audioSamplesInFrame-e.primingDelay)/e.firstFrameHeader.sampleRate;if(!e.xingData?.isVbr&&e.reader.fileSize!==null){let t=e.reader.fileSize;if(t-e.firstFrameHeaderPos>=128){let n=e.reader.requestSlice(t-128,3);I(n)&&(n=await n),C(n),Y(n,3)===`TAG`&&(t-=128)}if(t-e.firstFrameHeaderPos>=32){let n=e.reader.requestSlice(t-32,32);if(I(n)&&(n=await n),C(n),Y(n,8)===`APETAGEX`){n.skip(4);let r=Ro(n);n.skip(4);let i=!!(Ro(n)&1<<31);if(t-=r+(i?32:0),t<e.firstFrameHeaderPos)throw Error(`Invalid APE tag size.`)}}let n=Kt(e.firstFrameHeader.lowSamplingFrequency,e.firstFrameHeader.layer,e.firstFrameHeader.bitrate,e.firstFrameHeader.sampleRate),r=(t-e.firstFrameHeaderPos)/n;return(Math.round(r)*e.firstFrameHeader.audioSamplesInFrame-e.primingDelay)/e.firstFrameHeader.sampleRate}return null}async getLiveRefreshInterval(){return null}getName(){return null}getLanguageCode(){return`und`}getCodec(){return`mp3`}getInternalCodecId(){return null}getNumberOfChannels(){return C(this.demuxer.firstFrameHeader),Zt(this.demuxer.firstFrameHeader.channel)}getSampleRate(){return C(this.demuxer.firstFrameHeader),this.demuxer.firstFrameHeader.sampleRate}getDisposition(){return{...Dt}}async getDecoderConfig(){return C(this.demuxer.firstFrameHeader),{codec:`mp3`,numberOfChannels:Zt(this.demuxer.firstFrameHeader.channel),sampleRate:this.demuxer.firstFrameHeader.sampleRate}}async getPacketAtIndex(e,t){if(e===-1)return null;let n=this.demuxer.loadedSamples[e];if(!n)return null;let r=this.demuxer.reader.fileSize;if(r!==null&&n.dataStart+n.dataSize>r)return null;let i;if(t.metadataOnly)i=tn;else{let e=this.demuxer.reader.requestSlice(n.dataStart,n.dataSize);if(I(e)&&(e=await e),!e)return null;i=G(e,n.dataSize)}return new nn(i,`key`,n.timestamp,n.duration,e,n.dataSize)}getFirstPacket(e){return this.getPacketAtIndex(0,e)}async getNextPacket(e,t){let n=await this.demuxer.readingMutex.acquire();try{let n=Ee(this.demuxer.loadedSamples,e.timestamp,e=>e.timestamp);if(n===-1)throw Error(`Packet was not created from this track.`);let r=n+1;for(;r>=this.demuxer.loadedSamples.length&&!this.demuxer.lastSampleLoaded;)await this.demuxer.advanceReader();return this.getPacketAtIndex(r,t)}finally{n()}}async getPacket(e,t){let n=await this.demuxer.readingMutex.acquire();try{let n=this.getSampleRate(),r=Re(e*n)/n;for(;;){let e=P(this.demuxer.loadedSamples,r,e=>e.timestamp);if(e===-1&&this.demuxer.loadedSamples.length>0)return null;if(this.demuxer.lastSampleLoaded||e>=0&&e+1<this.demuxer.loadedSamples.length)return this.getPacketAtIndex(e,t);await this.demuxer.advanceReader()}}finally{n()}}getKeyPacket(e,t){return this.getPacket(e,t)}getNextKeyPacket(e,t){return this.getNextPacket(e,t)}}
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;const Ir=/* @__PURE__ */ new Uint32Array(256);for(let e=0;e<256;e++){let t=e<<24;for(let e=0;e<8;e++)t=t&2147483648?t<<1^79764919:t<<1;Ir[e]=t>>>0|0}const Lr=(e,t,n)=>{let r=0,i=null;if(e.length>0){if(t.codec===`vorbis`){C(t.vorbisInfo);let a=t.vorbisInfo.modeBlockflags.length,o=(1<<He(a-1))-1<<1,s=(e[0]&o)>>1;if(s>=t.vorbisInfo.modeBlockflags.length)throw Error(`Invalid mode number.`);let c=n??t.vorbisInfo.blocksizes[0],l=t.vorbisInfo.modeBlockflags[s];if(i=t.vorbisInfo.blocksizes[l],l===1){let n=(o|1)+1,r=e[0]&n?1:0;c=t.vorbisInfo.blocksizes[r]}r=c+i>>2}else t.codec===`opus`&&(r=Rs(e).durationInSamples)}return{durationInSamples:r,vorbisBlockSize:i}},Rr=e=>{let t=`audio/ogg`;if(e.codecStrings.length>0){let n=[...new Set(e.codecStrings)];t+=`; codecs="${n.join(`, `)}"`}return t},zr=e=>{
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
let t=e.filePos;if(Ro(e)!==1399285583)return null;e.skip(1);let n=K(e),r=Wo(e),i=Ro(e),a=Ro(e),o=Ro(e),s=K(e);if(s===0||e.remainingLength<s)return null;let c=new Uint8Array(s);for(let t=0;t<s;t++)c[t]=K(e);let l=27+s,u=c.reduce((e,t)=>e+t,0);return{headerStartPos:t,totalSize:l+u,dataStartPos:t+l,dataSize:u,headerType:n,granulePosition:r,serialNumber:i,sequenceNumber:a,checksum:o,lacingValues:c}},Br=(e,t,n)=>{for(;e.filePos<t-3;){let t=Ro(e),r=t&255,i=t>>>8&255,a=t>>>16&255,o=t>>>24&255;if(r===79||i===79||a===79||o===79){if(e.skip(-4),t===1399285583){if(n===void 0||e.filePos+18>e.end)return!0;e.skip(14);let t=Ro(e);if(e.skip(-18),t===n)return!0}e.skip(1)}}return!1}
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;var Vr=class extends en{constructor(e){super(e),this.metadataPromise=null,this.bitstreams=[],this.trackBackings=[],this.metadataTags={},this.reader=e._reader}async readMetadata(){return this.metadataPromise??=(async()=>{let e=0;for(;;){let t=this.reader.requestSliceRange(e,27,282);if(I(t)&&(t=await t),!t)break;let n=zr(t);if(!n||!(n.headerType&2))break;if(this.bitstreams.length===64)throw Error(`Too many (> 64) logical bitstreams.`);this.bitstreams.push({serialNumber:n.serialNumber,bosPage:n,description:null,numberOfChannels:-1,sampleRate:-1,codecInfo:{codec:null,vorbisInfo:null,opusInfo:null},lastMetadataPacket:null}),e=n.headerStartPos+n.totalSize}for(let e of this.bitstreams){let t=await this.readPacket(e.bosPage,0);t&&(t.data.byteLength>=30&&t.data[0]===1&&t.data[1]===118&&t.data[2]===111&&t.data[3]===114&&t.data[4]===98&&t.data[5]===105&&t.data[6]===115?await this.readVorbisMetadata(t,e):t.data.byteLength>=19&&t.data[0]===79&&t.data[1]===112&&t.data[2]===117&&t.data[3]===115&&t.data[4]===72&&t.data[5]===101&&t.data[6]===97&&t.data[7]===100&&await this.readOpusMetadata(t,e),e.codecInfo.codec!==null&&this.trackBackings.push(new Hr(e,this)))}})()}async readVorbisMetadata(e,t){let n=await this.findNextPacketStart(e);if(!n)return;let r=await this.readPacket(n.startPage,n.startSegmentIndex);if(!r||(n=await this.findNextPacketStart(r),!n))return;let i=await this.readPacket(n.startPage,n.startSegmentIndex);if(!i||r.data[0]!==3||i.data[0]!==5)return;let a=M(e.data),o=a.getUint8(11),s=a.getUint32(12,!0);if(o===0||s===0)throw Error(`Invalid Vorbis identification header: channel count and sample rate must not be 0.`);let c=[],l=e=>{for(;c.push(Math.min(255,e)),!(e<255);)e-=255};l(e.data.length),l(r.data.length);let u=new Uint8Array(1+c.length+e.data.length+r.data.length+i.data.length);u[0]=2,u.set(c,1),u.set(e.data,1+c.length),u.set(r.data,1+c.length+e.data.length),u.set(i.data,1+c.length+e.data.length+r.data.length),t.codecInfo.codec=`vorbis`,t.description=u,t.lastMetadataPacket=i,t.numberOfChannels=o,t.sampleRate=s;let d=a.getUint8(28);t.codecInfo.vorbisInfo={blocksizes:[1<<(d&15),1<<(d>>4)],modeBlockflags:zs(i.data).modeBlockflags},Gs(r.data.subarray(7),this.metadataTags)}async readOpusMetadata(e,t){let n=await this.findNextPacketStart(e);if(!n)return;let r=await this.readPacket(n.startPage,n.startSegmentIndex);if(!r)return;t.codecInfo.codec=`opus`,t.description=e.data,t.lastMetadataPacket=r;let i=Is(e.data);t.numberOfChannels=i.outputChannelCount,t.sampleRate=Ac,t.codecInfo.opusInfo={preSkip:i.preSkip},Gs(r.data.subarray(8),this.metadataTags)}async readPacket(e,t){C(t<e.lacingValues.length);let n=0;for(let r=0;r<t;r++)n+=e.lacingValues[r];let r=e,i=n,a=t,o=[];outer:for(;;){let t=this.reader.requestSlice(r.dataStartPos,r.dataSize);if(I(t)&&(t=await t),!t)return null;let s=G(t,r.dataSize);for(;;){if(a===r.lacingValues.length){o.push(s.subarray(n,i));break}let e=r.lacingValues[a];if(i+=e,e<255){o.push(s.subarray(n,i));break outer}a++}let c=r.headerStartPos+r.totalSize;for(;;){let t=this.reader.requestSliceRange(c,27,282);if(I(t)&&(t=await t),!t)return null;let n=zr(t);if(!n)return null;if(r=n,r.serialNumber===e.serialNumber)break;c=r.headerStartPos+r.totalSize}n=0,i=0,a=0}let s=o.reduce((e,t)=>e+t.length,0);if(s===0)throw Error(`Invalid Ogg stream: empty packets are only allowed at the very end of a stream.`);let c=new Uint8Array(s),l=0;for(let e=0;e<o.length;e++){let t=o[e];c.set(t,l),l+=t.length}return{data:c,endPage:r,endSegmentIndex:a}}async findNextPacketStart(e){let t=e.endPage,n=e.endSegmentIndex+1;if(n===t.lacingValues.length){if(t.headerType&4)return null;let e=t.headerStartPos+t.totalSize;for(;;){let r=this.reader.requestSliceRange(e,27,282);if(I(r)&&(r=await r),!r)return null;let i=zr(r);if(!i)return null;if(i.serialNumber===t.serialNumber){t=i,n=0;break}e=i.headerStartPos+i.totalSize}}return t.headerType&4&&n===t.lacingValues.length-1&&t.lacingValues[n]===0?null:{startPage:t,startSegmentIndex:n}}async getMimeType(){await this.readMetadata();let e=await Promise.all(this.trackBackings.map(e=>e.getDecoderConfig().then(e=>e?.codec??null)));return Rr({codecStrings:e.filter(Boolean)})}async getTrackBackings(){return await this.readMetadata(),this.trackBackings}async getMetadataTags(){return await this.readMetadata(),this.metadataTags}},Hr=class{constructor(e,t){this.bitstream=e,this.demuxer=t,this.encodedPacketToMetadata=/* @__PURE__ */ new WeakMap,this.sequentialScanCache=[],this.sequentialScanMutex=new xe,this.firstTimestampInSamplesPromise=null;let n=e.codecInfo.codec;C(n),n===`vorbis`?this.internalSampleRate=e.sampleRate:n===`opus`?this.internalSampleRate=Ac:(Ne(n),C(!1))}getType(){return`audio`}getNumber(){let e=this.demuxer.trackBackings.findIndex(e=>e.bitstream===this.bitstream);return C(e!==-1),e+1}getNumberOfChannels(){return this.bitstream.numberOfChannels}getSampleRate(){return this.bitstream.sampleRate}getTimeResolution(){return this.bitstream.sampleRate}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getPairingMask(){return 1n}getBitrate(){return null}getAverageBitrate(){return null}async getDurationFromMetadata(){return null}async getLiveRefreshInterval(){return null}getCodec(){return this.bitstream.codecInfo.codec}getInternalCodecId(){return null}async getDecoderConfig(){return C(this.bitstream.codecInfo.codec),{codec:this.bitstream.codecInfo.codec,numberOfChannels:this.bitstream.numberOfChannels,sampleRate:this.bitstream.sampleRate,description:this.bitstream.description??void 0}}getName(){return null}getLanguageCode(){return`und`}getDisposition(){return{...Dt,primary:!1}}granulePositionToTimestampInSamples(e){let t=this.bitstream.codecInfo.codec;if(C(t),t===`vorbis`)return e;if(t===`opus`)return C(this.bitstream.codecInfo.opusInfo),e-this.bitstream.codecInfo.opusInfo.preSkip;Ne(t),C(!1)}createEncodedPacketFromOggPacket(e,t,n){if(!e)return null;let{durationInSamples:r,vorbisBlockSize:i}=Lr(e.data,this.bitstream.codecInfo,t.vorbisLastBlocksize),a=new nn(n.metadataOnly?tn:e.data,`key`,t.timestampInSamples/this.internalSampleRate,r/this.internalSampleRate,e.endPage.headerStartPos+e.endSegmentIndex,e.data.byteLength);return this.encodedPacketToMetadata.set(a,{packet:e,timestampInSamples:t.timestampInSamples,durationInSamples:r,vorbisLastBlockSize:t.vorbisLastBlocksize,vorbisBlockSize:i}),a}getFirstTimestampInSamples(){return this.firstTimestampInSamplesPromise??=(async()=>{let e=this.granulePositionToTimestampInSamples(0);C(this.bitstream.lastMetadataPacket);let t=await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);if(!t)return e;let n=null,r=0,i=null,a=null;for(;t;){let e=await this.demuxer.readPacket(t.startPage,t.startSegmentIndex);if(!e||(n??=e.endPage,e.endPage.headerStartPos!==n.headerStartPos))break;let{durationInSamples:o,vorbisBlockSize:s}=Lr(e.data,this.bitstream.codecInfo,a);r+=o,i??=o,a=s,t=await this.demuxer.findNextPacketStart(e)}if(!n)return e;C(i!==null);let o=n.granulePosition-r;if(n.granulePosition!==-1&&!(n.headerType&4))return e+o;let s=this.bitstream.codecInfo.codec;C(s);let c;return s===`vorbis`?c=-i:s===`opus`?c=0:(Ne(s),C(!1)),e+Math.max(o,c)})()}async getFirstPacket(e){C(this.bitstream.lastMetadataPacket);let t=await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);if(!t)return null;let n=await this.getFirstTimestampInSamples(),r=await this.demuxer.readPacket(t.startPage,t.startSegmentIndex);return this.createEncodedPacketFromOggPacket(r,{timestampInSamples:n,vorbisLastBlocksize:null},e)}async getNextPacket(e,t){let n=this.encodedPacketToMetadata.get(e);if(!n)throw Error(`Packet was not created from this track.`);let r=await this.demuxer.findNextPacketStart(n.packet);if(!r)return null;let i=n.timestampInSamples+n.durationInSamples,a=await this.demuxer.readPacket(r.startPage,r.startSegmentIndex);return this.createEncodedPacketFromOggPacket(a,{timestampInSamples:i,vorbisLastBlocksize:n.vorbisBlockSize},t)}async getPacket(e,t){if(this.demuxer.reader.fileSize===null)return this.getPacketSequential(e,t);let n=Re(e*this.internalSampleRate),r=await this.getFirstTimestampInSamples();if(n===r)return this.getFirstPacket(t);if(n<r)return null;C(this.bitstream.lastMetadataPacket);let i=await this.demuxer.findNextPacketStart(this.bitstream.lastMetadataPacket);if(!i)return null;let a=i.startPage,o=this.demuxer.reader.fileSize,s=[a];outer:for(;a.headerStartPos+a.totalSize<o;){let e=a.headerStartPos,t=Math.floor((e+o)/2),r=t;for(;;){let e=Math.min(r+65307,o-27),i=this.demuxer.reader.requestSlice(r,Math.max(e-r,0));if(I(i)&&(i=await i),!i||!Br(i,e,this.bitstream.serialNumber)){if(o<=t+27)break outer;o=t+27;continue outer}let c=i.filePos,l=this.demuxer.reader.requestSliceRange(c,27,282);I(l)&&(l=await l);let u=l&&zr(l);if(!u||u.serialNumber!==this.bitstream.serialNumber)r=c+4;else if(u.granulePosition===-1)r=u.headerStartPos+u.totalSize;else{this.granulePositionToTimestampInSamples(u.granulePosition)>n||u.headerStartPos+u.totalSize>this.demuxer.reader.fileSize?o=u.headerStartPos:(a=u,s.push(u));continue outer}}}let c=i.startPage;for(let e of s){if(e.granulePosition===a.granulePosition)break;(!c||e.headerStartPos>c.headerStartPos)&&(c=e)}let l=c,u=[l];for(;l.serialNumber!==this.bitstream.serialNumber||l.granulePosition!==a.granulePosition;){let e=l.headerStartPos+l.totalSize,t=this.demuxer.reader.requestSliceRange(e,27,282);I(t)&&(t=await t);let n=t&&zr(t);if(!n){l=a,u.push(a);break}l=n,l.serialNumber===this.bitstream.serialNumber&&u.push(l)}let d=null,f,p,m=l,h=0;if(l.headerStartPos===i.startPage.headerStartPos)f=r,p=!0,d=0;else{C(l.granulePosition!==-1),f=0,p=!1;for(let e=l.lacingValues.length-1;e>=0;e--)if(l.lacingValues[e]<255){d=e+1;break}if(d===null)throw Error(`Invalid page with granule position: no packets end on this page.`);h=d-1;let e={data:tn,endPage:m,endSegmentIndex:h},t=await this.demuxer.findNextPacketStart(e);if(t){let e=Wr(u,l,d);C(e);let n=Ur(u,e.page,e.segmentIndex);n?(l=n.page,d=n.segmentIndex):(l=t.startPage,d=t.startSegmentIndex,f=this.granulePositionToTimestampInSamples(m.granulePosition),p=!0)}else for(;;){let e=Wr(u,l,d);if(!e)break;let t=Ur(u,e.page,e.segmentIndex);if(!t)break;if(l=t.page,d=t.segmentIndex,e.page.headerStartPos!==m.headerStartPos){m=e.page,h=e.segmentIndex;break}}}let g=null,_=null;for(;l!==null;){C(d!==null);let e=await this.demuxer.readPacket(l,d);if(!e)break;if(!(l.headerStartPos===i.startPage.headerStartPos&&d<i.startSegmentIndex)){let r=this.createEncodedPacketFromOggPacket(e,{timestampInSamples:f,vorbisLastBlocksize:_?.vorbisBlockSize??null},t);C(r);let i=this.encodedPacketToMetadata.get(r);if(C(i),!p&&e.endPage.headerStartPos===m.headerStartPos&&e.endSegmentIndex===h?(f=this.granulePositionToTimestampInSamples(m.granulePosition),p=!0,r=this.createEncodedPacketFromOggPacket(e,{timestampInSamples:f-i.durationInSamples,vorbisLastBlocksize:_?.vorbisBlockSize??null},t),C(r),i=this.encodedPacketToMetadata.get(r),C(i)):f+=i.durationInSamples,g=r,_=i,p&&(f>n||i.timestampInSamples===n))break}let r=await this.demuxer.findNextPacketStart(e);if(!r)break;l=r.startPage,d=r.startSegmentIndex}return g}async getPacketSequential(e,t){let n=await this.sequentialScanMutex.acquire();try{let n=Re(e*this.internalSampleRate);e=n/this.internalSampleRate;let r=P(this.sequentialScanCache,n,e=>e.timestampInSamples),i;if(r!==-1){let e=this.sequentialScanCache[r];i=this.createEncodedPacketFromOggPacket(e.packet,{timestampInSamples:e.timestampInSamples,vorbisLastBlocksize:e.vorbisLastBlockSize},t)}else if(i=await this.getFirstPacket(t),i&&i.timestamp>e)return null;let a=0;for(;i&&i.timestamp<e;){let n=await this.getNextPacket(i,t);if(!n||n.timestamp>e)break;if(i=n,a++,a===100){a=0;let e=this.encodedPacketToMetadata.get(i);C(e),this.sequentialScanCache.length>0&&C(O(this.sequentialScanCache).timestampInSamples<=e.timestampInSamples),this.sequentialScanCache.push(e)}}return i}finally{n()}}getKeyPacket(e,t){return this.getPacket(e,t)}getNextKeyPacket(e,t){return this.getNextPacket(e,t)}};const Ur=(e,t,n)=>{let r=t,i=n;outer:for(;;){for(i--;i>=0;i--)if(r.lacingValues[i]<255){i++;break outer}if(C(i===-1),!(r.headerType&1)){i=0;break}let t=ke(e,e=>e.headerStartPos<r.headerStartPos);if(!t)return null;r=t,i=r.lacingValues.length}if(C(i!==-1),i===r.lacingValues.length){let t=e[e.indexOf(r)+1];C(t),r=t,i=0}return{page:r,segmentIndex:i}},Wr=(e,t,n)=>{if(n>0)return{page:t,segmentIndex:n-1};let r=ke(e,e=>e.headerStartPos<t.headerStartPos);return r?{page:r,segmentIndex:r.lacingValues.length-1}:null};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var Gr;(function(e){e[e.PCM=1]=`PCM`,e[e.IEEE_FLOAT=3]=`IEEE_FLOAT`,e[e.ALAW=6]=`ALAW`,e[e.MULAW=7]=`MULAW`,e[e.EXTENSIBLE=65534]=`EXTENSIBLE`})(Gr||={});var Kr=class extends en{constructor(e){super(e),this.metadataPromise=null,this.dataStart=-1,this.dataSize=-1,this.dataSizeCapped=!1,this.dataSizeIsPlaceholder=!1,this.audioInfo=null,this.trackBackings=[],this.metadataTags={},this.reader=e._reader}async readMetadata(){return this.metadataPromise??=(async()=>{let e=this.reader.requestSlice(0,12);I(e)&&(e=await e),C(e);let t=Y(e,4),n=t!==`RIFX`,r=t===`RF64`,i=Lo(e,n),a=!r&&i===0,o=r||a||i===4294967295?this.reader.fileSize:Math.min(i+8,this.reader.fileSize??1/0);if(Y(e,4)!==`WAVE`)throw Error(`Invalid WAVE file - wrong format`);let s=0,c=null,l=e.filePos;for(;o===null||l<o;){let e=this.reader.requestSlice(l,8);if(I(e)&&(e=await e),!e)break;let t=Y(e,4),i=Lo(e,n),u=e.filePos;if(r&&s===0&&t!==`ds64`)throw Error(`Invalid RF64 file: First chunk must be "ds64".`);if(t===`fmt `)await this.parseFmtChunk(u,i,n);else if(t===`data`){if(c??=i,(a&&c===0||!r&&c===4294967295)&&(c=2**53-1,i=c),this.dataSizeIsPlaceholder=c===2**53-1,r&&(i=c),this.dataStart=e.filePos,this.dataSize=Math.max(Math.min(c,(o??1/0)-this.dataStart),0),this.reader.fileSize===null)break}else if(t===`ds64`){let e=this.reader.requestSlice(u,i);if(I(e)&&(e=await e),!e)break;if(i<16)throw Error(`Invalid RF64 file: "ds64" chunk is too small.`);let t=Math.min(Vo(e,n),2**53-1);c=Math.min(Vo(e,n),2**53-1),a=t===0,o=a?this.reader.fileSize:Math.min(t+8,this.reader.fileSize??1/0)}else t===`LIST`?await this.parseListChunk(u,i,n):(t===`ID3 `||t===`id3 `)&&await this.parseId3Chunk(u,i);l=u+i+(i&1),s++}if(!this.audioInfo)throw Error(`Invalid WAVE file - missing "fmt " chunk`);if(this.dataStart===-1)throw Error(`Invalid WAVE file - missing "data" chunk`);let u=this.audioInfo.blockSizeInBytes;this.dataSize=Math.floor(this.dataSize/u)*u,this.maybeCapDataSize(),this.trackBackings.push(new Jr(this))})()}async parseFmtChunk(e,t,n){let r=this.reader.requestSlice(e,t);if(I(r)&&(r=await r),!r)return;if(t<14)throw Error(`Invalid WAVE file - "fmt " chunk is too small`);let i=Po(r,n),a=Po(r,n),o=Lo(r,n);if(r.skip(6),a===0||o===0)throw Error(`Invalid WAVE file - channel count and sample rate must be positive`);let s;if(s=t<16?8:Po(r,n),t>=18&&i!==357){let e=Po(r,n),a=t-18;if(Math.min(a,e)>=22&&i===Gr.EXTENSIBLE){r.skip(6);let e=G(r,16);i=e[0]|e[1]<<8}}if((i===Gr.MULAW||i===Gr.ALAW)&&(s=8),i!==Gr.PCM&&i!==Gr.IEEE_FLOAT&&i!==Gr.ALAW&&i!==Gr.MULAW)throw Error(`Unsupported WAVE codec (format tag ${i}). Only integer/float PCM, A-law, and μ-law are supported.`);if(i===Gr.PCM&&![8,16,24,32].includes(s))throw Error(`Unsupported WAVE PCM bit depth (${s}). Only 8, 16, 24, and 32 bits are supported.`);if(i===Gr.IEEE_FLOAT&&![32,64].includes(s))throw Error(`Unsupported WAVE float bit depth (${s}). Only 32 and 64 bits are supported.`);let c=Math.ceil(s/8);this.audioInfo={format:i,numberOfChannels:a,sampleRate:o,sampleSizeInBytes:c,blockSizeInBytes:a*c}}async parseListChunk(e,t,n){if(t<4)return;let r=this.reader.requestSlice(e,t);if(I(r)&&(r=await r),!r)return;let i=Y(r,4);if(i!==`INFO`&&i!==`INF0`)return;let a=r.filePos;for(;a<=e+t-8;){r.filePos=a;let e=Y(r,4),t=Lo(r,n);if(t>r.remainingLength)break;let i=G(r,t),o=i.indexOf(0),s=i.subarray(0,o===-1?i.length:o),c;try{c=ue.decode(s)}catch{c=``;for(let e of s)c+=String.fromCharCode(e)}switch(this.metadataTags.raw??={},this.metadataTags.raw[e]=c,e){case`INAM`:case`TITL`:this.metadataTags.title??=c;break;case`TIT3`:this.metadataTags.description??=c;break;case`IART`:this.metadataTags.artist??=c;break;case`IPRD`:this.metadataTags.album??=c;break;case`IPRT`:case`ITRK`:case`TRCK`:{let e=c.split(`/`),t=Number.parseInt(e[0],10),n=e[1]&&Number.parseInt(e[1],10);Number.isInteger(t)&&t>0&&(this.metadataTags.trackNumber??=t),n&&Number.isInteger(n)&&n>0&&(this.metadataTags.tracksTotal??=n)}break;case`ICRD`:{let e=Ct(c);e&&(this.metadataTags.date??=e)}break;case`YEAR`:{let e=Number.parseInt(c,10),t=xt(e);e>0&&!Number.isNaN(t.getTime())&&(this.metadataTags.date??=t)}break;case`IGNR`:case`GENR`:this.metadataTags.genre??=c;break;case`ICMT`:case`CMNT`:case`COMM`:this.metadataTags.comment??=c}a+=8+t+(t&1)}}async parseId3Chunk(e,t){if(t<10)return;let n=this.reader.requestSlice(e,t);if(I(n)&&(n=await n),!n)return;let r=kr(n);if(r){let i=t-10;if(r.size=Math.min(r.size,i),r.size>0){let t=n.slice(e+10,r.size);Ar(t,r,this.metadataTags)}}}getCodec(){if(C(this.audioInfo),this.audioInfo.format===Gr.MULAW)return`ulaw`;if(this.audioInfo.format===Gr.ALAW)return`alaw`;if(this.audioInfo.format===Gr.PCM){if(this.audioInfo.sampleSizeInBytes===1)return`pcm-u8`;if(this.audioInfo.sampleSizeInBytes===2)return`pcm-s16`;if(this.audioInfo.sampleSizeInBytes===3)return`pcm-s24`;if(this.audioInfo.sampleSizeInBytes===4)return`pcm-s32`}if(this.audioInfo.format===Gr.IEEE_FLOAT){if(this.audioInfo.sampleSizeInBytes===4)return`pcm-f32`;if(this.audioInfo.sampleSizeInBytes===8)return`pcm-f64`}C(!1)}maybeCapDataSize(){if(C(this.audioInfo),this.dataSizeCapped)return;let e=this.reader.fileSize;e!==null&&(this.dataSize=Math.min(this.dataSize,Ve(e-this.dataStart,this.audioInfo.blockSizeInBytes)),this.dataSizeCapped=!0)}async getMimeType(){return`audio/wav`}async getTrackBackings(){return await this.readMetadata(),this.trackBackings}async getMetadataTags(){return await this.readMetadata(),this.metadataTags}};const qr=2048;var Jr=class{constructor(e){this.demuxer=e}getType(){return`audio`}getNumber(){return 1}getCodec(){return this.demuxer.getCodec()}getInternalCodecId(){return C(this.demuxer.audioInfo),this.demuxer.audioInfo.format}async getDecoderConfig(){let e=this.demuxer.getCodec();return e?(C(this.demuxer.audioInfo),{codec:e,numberOfChannels:this.demuxer.audioInfo.numberOfChannels,sampleRate:this.demuxer.audioInfo.sampleRate}):null}getNumberOfChannels(){return C(this.demuxer.audioInfo),this.demuxer.audioInfo.numberOfChannels}getSampleRate(){return C(this.demuxer.audioInfo),this.demuxer.audioInfo.sampleRate}getTimeResolution(){return C(this.demuxer.audioInfo),this.demuxer.audioInfo.sampleRate}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getPairingMask(){return 1n}getBitrate(){return null}getAverageBitrate(){return null}async getDurationFromMetadata(){return C(this.demuxer.dataSize!==-1),this.demuxer.maybeCapDataSize(),this.demuxer.dataSizeIsPlaceholder&&!this.demuxer.dataSizeCapped?null:this.demuxer.dataSize/this.demuxer.audioInfo.blockSizeInBytes/this.demuxer.audioInfo.sampleRate}async getLiveRefreshInterval(){return null}getName(){return null}getLanguageCode(){return`und`}getDisposition(){return{...Dt}}async getPacketAtIndex(e,t){C(e>=0),C(this.demuxer.audioInfo);let n=this.demuxer.audioInfo.blockSizeInBytes;this.demuxer.maybeCapDataSize();let r=this.demuxer.reader.fileSize,i=e*qr*n;if(i>=this.demuxer.dataSize)return null;let a=Math.min(qr*n,this.demuxer.dataSize-i);if(r===null){let n=this.demuxer.reader.requestSlice(this.demuxer.dataStart+i,a);if(I(n)&&(n=await n),!n)return C(this.demuxer.reader.fileSize!==null),this.getPacketAtIndex(e,t)}let o;if(t.metadataOnly)o=tn;else{let e=this.demuxer.reader.requestSlice(this.demuxer.dataStart+i,a);I(e)&&(e=await e),C(e),o=G(e,a)}let s=e*qr/this.demuxer.audioInfo.sampleRate,c=a/n/this.demuxer.audioInfo.sampleRate;return new nn(o,`key`,s,c,e,a)}getFirstPacket(e){return this.getPacketAtIndex(0,e)}async getPacket(e,t){C(this.demuxer.audioInfo);let n=Math.floor(Math.min(Re(e*this.demuxer.audioInfo.sampleRate)/qr,(this.demuxer.dataSize-1)/(qr*this.demuxer.audioInfo.blockSizeInBytes)));return n<0?null:await this.getPacketAtIndex(n,t)||this.getPacket(e,t)}getNextPacket(e,t){C(this.demuxer.audioInfo);let n=Math.round(e.timestamp*this.demuxer.audioInfo.sampleRate/qr);return this.getPacketAtIndex(n+1,t)}getKeyPacket(e,t){return this.getPacket(e,t)}getNextKeyPacket(e,t){return this.getNextPacket(e,t)}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const Yr=1024;var Xr=class extends en{constructor(e){super(e),this.metadataPromise=null,this.firstFrameHeader=null,this.numberOfChannels=null,this.loadedSamples=[],this.metadataTags=null,this.trackBackings=[],this.readingMutex=new xe,this.lastSampleLoaded=!1,this.lastLoadedPos=0,this.nextTimestampInSamples=0,this.reader=e._reader}async readMetadata(){return this.metadataPromise??=(async()=>{for(;!this.firstFrameHeader&&!this.lastSampleLoaded;)await this.advanceReader();let e=this.firstFrameHeader;if(C(e),e.channelConfiguration===0){let t=e.crcCheck===null?7:9,n=this.reader.requestSlice(e.startPos+t,e.frameLength-t);if(I(n)&&(n=await n),!n)throw Error(`Invalid ADTS file: the first frame is cut off.`);let r=Bt(G(n,e.frameLength-t));if(!r)throw Error(`Invalid ADTS file: frames with channel configuration 0 must begin with a program config element.`);this.numberOfChannels=Ht(r.programConfigElement)}else this.numberOfChannels=kt[e.channelConfiguration];this.trackBackings=[new Zr(this)]})()}async advanceReader(){let e;if(this.lastLoadedPos===0){let t=await Or(this.reader,0);e=await Jo(this.reader,t,4096,null)}else{let t=this.reader.requestSliceRange(this.lastLoadedPos,7,9);if(I(t)&&(t=await t),e=t&&Yo(t),!e){C(this.firstFrameHeader);let t=await Or(this.reader,this.lastLoadedPos);e=await Jo(this.reader,t,2**16,this.firstFrameHeader)}}if(!e){this.lastSampleLoaded=!0;return}let t=this.reader.requestSlice(e.startPos+e.frameLength-1,1);if(I(t)&&(t=await t),!t){this.lastSampleLoaded=!0;return}this.firstFrameHeader??=e;let n=Ot[this.firstFrameHeader.samplingFrequencyIndex];if(C(n!==void 0),e.samplingFrequencyIndex!==this.firstFrameHeader.samplingFrequencyIndex){L._warn(`The sample rate changes mid-stream (from ${n} Hz to ${Ot[e.samplingFrequencyIndex]} Hz), which isn't properly supported or handled by Mediabunny.`),this.lastSampleLoaded=!0;return}let r={timestamp:this.nextTimestampInSamples/n,duration:Yr/n,dataStart:e.startPos,dataSize:e.frameLength};this.loadedSamples.push(r),this.nextTimestampInSamples+=Yr,this.lastLoadedPos=e.startPos+e.frameLength}async getMimeType(){return`audio/aac`}async getTrackBackings(){return await this.readMetadata(),this.trackBackings}async getMetadataTags(){let e=await this.readingMutex.acquire();try{if(await this.readMetadata(),this.metadataTags)return this.metadataTags;this.metadataTags={};let e=0;for(;;){let t=this.reader.requestSlice(e,10);if(I(t)&&(t=await t),!t)break;let n=kr(t);if(!n)break;let r=this.reader.requestSlice(t.filePos,n.size);if(I(r)&&(r=await r),!r)break;Ar(r,n,this.metadataTags),e=t.filePos+n.size}return this.metadataTags}finally{e()}}},Zr=class{constructor(e){this.demuxer=e}getType(){return`audio`}getNumber(){return 1}getTimeResolution(){return this.getSampleRate()}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getPairingMask(){return 1n}getBitrate(){return null}getAverageBitrate(){return null}async getDurationFromMetadata(){return null}async getLiveRefreshInterval(){return null}getName(){return null}getLanguageCode(){return`und`}getCodec(){return`aac`}getInternalCodecId(){return C(this.demuxer.firstFrameHeader),this.demuxer.firstFrameHeader.objectType}getNumberOfChannels(){return C(this.demuxer.numberOfChannels!==null),this.demuxer.numberOfChannels}getSampleRate(){C(this.demuxer.firstFrameHeader);let e=Ot[this.demuxer.firstFrameHeader.samplingFrequencyIndex];return C(e!==void 0),e}getDisposition(){return{...Dt}}async getDecoderConfig(){return C(this.demuxer.firstFrameHeader),{codec:`mp4a.40.${this.demuxer.firstFrameHeader.objectType}`,numberOfChannels:this.getNumberOfChannels(),sampleRate:this.getSampleRate()}}async getPacketAtIndex(e,t){if(e===-1)return null;let n=this.demuxer.loadedSamples[e];if(!n)return null;let r=this.demuxer.reader.fileSize;if(r!==null&&n.dataStart+n.dataSize>r)return null;let i;if(t.metadataOnly)i=tn;else{let e=this.demuxer.reader.requestSlice(n.dataStart,n.dataSize);if(I(e)&&(e=await e),!e)return null;i=G(e,n.dataSize)}return new nn(i,`key`,n.timestamp,n.duration,e,n.dataSize)}getFirstPacket(e){return this.getPacketAtIndex(0,e)}async getNextPacket(e,t){let n=await this.demuxer.readingMutex.acquire();try{let n=Ee(this.demuxer.loadedSamples,e.timestamp,e=>e.timestamp);if(n===-1)throw Error(`Packet was not created from this track.`);let r=n+1;for(;r>=this.demuxer.loadedSamples.length&&!this.demuxer.lastSampleLoaded;)await this.demuxer.advanceReader();return this.getPacketAtIndex(r,t)}finally{n()}}async getPacket(e,t){let n=await this.demuxer.readingMutex.acquire();try{let n=this.getSampleRate(),r=Re(e*n)/n;for(;;){let e=P(this.demuxer.loadedSamples,r,e=>e.timestamp);if(e===-1&&this.demuxer.loadedSamples.length>0)return null;if(this.demuxer.lastSampleLoaded||e>=0&&e+1<this.demuxer.loadedSamples.length)return this.getPacketAtIndex(e,t);await this.demuxer.advanceReader()}}finally{n()}}getKeyPacket(e,t){return this.getPacket(e,t)}getNextKeyPacket(e,t){return this.getNextPacket(e,t)}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const Qr=e=>e===0?null:e===1?192:e>=2&&e<=5?144*2**e:e===6?`uncommon-u8`:e===7?`uncommon-u16`:e>=8&&e<=15?2**e:null,$r=(e,t)=>{switch(e){case 0:return t;case 1:return 88200;case 2:return 176400;case 3:return 192e3;case 4:return 8e3;case 5:return 16e3;case 6:return 22050;case 7:return 24e3;case 8:return 32e3;case 9:return 44100;case 10:return 48e3;case 11:return 96e3;case 12:return`uncommon-u8`;case 13:return`uncommon-u16`;case 14:return`uncommon-u16-10`;default:return null}},ei=e=>{let t=0,n=new R(G(e,1));for(;n.readBits(1)===1;)t++;if(t===0)return n.readBits(7);let r=[],i=t-1,a=new R(G(e,i)),o=8-t-1;for(let e=0;e<o;e++)r.unshift(n.readBits(1));for(let e=0;e<i;e++)for(let e=0;e<8;e++){let t=a.readBits(1);e<2||r.unshift(t)}return r.reduce((e,t,n)=>e+t*2**n,0)},ti=(e,t)=>{if(t===`uncommon-u16`)return q(e)+1;if(t===`uncommon-u8`)return K(e)+1;if(typeof t==`number`)return t;Ne(t),C(!1)},ni=(e,t)=>t===`uncommon-u16`?q(e):t===`uncommon-u16-10`?q(e)*10:t===`uncommon-u8`?1e3*K(e):typeof t==`number`?t:null,ri=e=>{let t=0;for(let n of e){t^=n;for(let e=0;e<8;e++)t&128?t=t<<1^7:t<<=1,t&=255}return t};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var ii=class extends en{constructor(e){super(e),this.loadedSamples=[],this.metadataPromise=null,this.trackBacking=null,this.metadataTags={},this.audioInfo=null,this.lastLoadedPos=null,this.blockingBit=null,this.readingMutex=new xe,this.lastSampleLoaded=!1,this.reader=e._reader}async getMetadataTags(){return await this.readMetadata(),this.metadataTags}async getTrackBackings(){return await this.readMetadata(),C(this.trackBacking),[this.trackBacking]}async getMimeType(){return`audio/flac`}async readMetadata(){return this.metadataPromise??=(async()=>{let e=0;for(;;){let t=this.reader.requestSlice(e,10);if(I(t)&&(t=await t),!t)break;let n=kr(t);if(!n)break;let r=this.reader.requestSlice(t.filePos,n.size);I(r)&&(r=await r),C(r),Ar(r,n,this.metadataTags),e=t.filePos+n.size}for(e+=4;this.reader.fileSize===null||e<this.reader.fileSize;){let t=this.reader.requestSlice(e,4);if(I(t)&&(t=await t),e+=4,t===null)throw Error(`Metadata block at position ${e} is too small! Corrupted file.`);C(t);let n=K(t),r=Fo(t),i=!!(n&128);switch(n&127){case Ws.STREAMINFO:{if(r<34)throw Error(`StreamInfo block at position ${e} is too small! Corrupted file.`);let t=this.reader.requestSlice(e,r);if(I(t)&&(t=await t),t===null)throw Error(`StreamInfo block at position ${e} is too small! Corrupted file.`);let n=G(t,34),i=new R(n),a=i.readBits(16),o=i.readBits(16),s=i.readBits(24),c=i.readBits(24),l=i.readBits(20);if(l===0)throw Error(`Invalid StreamInfo block: sample rate is 0. Corrupted file.`);let u=i.readBits(3)+1;i.readBits(5);let d=i.readBits(36);i.skipBits(128);let f=/* @__PURE__ */ new Uint8Array(42);f.set(new Uint8Array([102,76,97,67]),0),f.set(new Uint8Array([128,0,0,34]),4),f.set(n,8),this.audioInfo={numberOfChannels:u,sampleRate:l,totalSamples:d,minimumBlockSize:a,maximumBlockSize:o,minimumFrameSize:s,maximumFrameSize:c,description:f},this.trackBacking=new ai(this);break}case Ws.VORBIS_COMMENT:{let t=this.reader.requestSlice(e,r);if(I(t)&&(t=await t),!t)throw Error(`Vorbis comment block at position ${e} exceeds the file. Corrupted file.`);Gs(G(t,r),this.metadataTags);break}case Ws.PICTURE:{let t=this.reader.requestSlice(e,r);if(I(t)&&(t=await t),!t)throw Error(`Picture block at position ${e} exceeds the file. Corrupted file.`);try{let e=J(t),n=J(t),r=N.decode(G(t,n)),i=J(t),a=N.decode(G(t,i));t.skip(16);let o=J(t),s=G(t,o);this.metadataTags.images??=[],this.metadataTags.images.push({data:s,mimeType:r,kind:e===3?`coverFront`:e===4?`coverBack`:`unknown`,description:a})}catch{}break}}if(e+=r,i)break}if(this.lastLoadedPos=e,!this.audioInfo)throw Error(`Missing STREAMINFO metadata block! Corrupted FLAC file.`)})()}async readNextFlacFrame(e){C(this.audioInfo);let t=this.audioInfo.maximumBlockSize*this.audioInfo.numberOfChannels*4+16+2,n=this.audioInfo.minimumFrameSize||10,r=(this.audioInfo.maximumFrameSize||t)+16,i=await this.reader.requestSliceRange(e,6,r);if(!i)return null;let a=this.readFlacFrameHeader(i);if(!a)return null;for(i.filePos=e+n;;){if(i.filePos>i.end-6)return{num:a.num,blockSize:a.blockSize,sampleRate:a.sampleRate,size:i.end-e,isLastFrame:!0};if(K(i)===255){let t=i.filePos;if(K(i)!==(this.blockingBit===1?249:248)){i.filePos=t;continue}i.skip(-2);let n=i.filePos-e,r=this.readFlacFrameHeader(i);if(!r){i.filePos=t;continue}if(this.blockingBit===0){if(r.num-a.num!==1){i.filePos=t;continue}}else if(r.num-a.num!==a.blockSize){i.filePos=t;continue}return{num:a.num,blockSize:a.blockSize,sampleRate:a.sampleRate,size:n,isLastFrame:!1}}}}readFlacFrameHeader(e){let t=e.filePos,n=new R(G(e,4));if(n.readBits(15)!==32764)return null;let r=n.readBits(1);if(this.blockingBit!==null&&r!==this.blockingBit)return null;let i=Qr(n.readBits(4));if(!i)return null;C(this.audioInfo);let a=$r(n.readBits(4),this.audioInfo.sampleRate);if(!a||(n.readBits(4),n.readBits(3),n.readBits(1)!==0))return null;let o=K(e);if(e.skip(-1),t+(4+Math.max(Math.clz32(~o<<24),1)+(i===`uncommon-u16`?2:+(i===`uncommon-u8`))+(a===`uncommon-u8`?1:typeof a==`number`?0:2)+1)>e.end)return null;let s=ei(e),c=ti(e,i),l=ni(e,a);if(l===null||l!==this.audioInfo.sampleRate)return null;let u=e.filePos-t,d=K(e);return e.skip(-u),e.skip(-1),d===ri(G(e,u))?(this.blockingBit=r,{num:s,blockSize:c,sampleRate:l}):null}async advanceReader(){await this.readMetadata(),C(this.lastLoadedPos!==null),C(this.audioInfo);let e=this.lastLoadedPos,t=await this.readNextFlacFrame(e);if(!t){this.lastSampleLoaded=!0;return}let n=this.loadedSamples[this.loadedSamples.length-1],r={blockOffset:n?n.blockOffset+n.blockSize:0,blockSize:t.blockSize,byteOffset:e,byteSize:t.size};this.lastLoadedPos+=t.size,this.loadedSamples.push(r),t.isLastFrame&&(this.lastSampleLoaded=!0)}},ai=class{constructor(e){this.demuxer=e}getType(){return`audio`}getNumber(){return 1}getCodec(){return`flac`}getInternalCodecId(){return null}getNumberOfChannels(){return C(this.demuxer.audioInfo),this.demuxer.audioInfo.numberOfChannels}getSampleRate(){return C(this.demuxer.audioInfo),this.demuxer.audioInfo.sampleRate}getName(){return null}getLanguageCode(){return`und`}getTimeResolution(){return C(this.demuxer.audioInfo),this.demuxer.audioInfo.sampleRate}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getPairingMask(){return 1n}getBitrate(){return null}getAverageBitrate(){return null}async getDurationFromMetadata(){return C(this.demuxer.audioInfo),this.demuxer.audioInfo.totalSamples===0?null:this.demuxer.audioInfo.totalSamples/this.demuxer.audioInfo.sampleRate}async getLiveRefreshInterval(){return null}getDisposition(){return{...Dt}}async getDecoderConfig(){return C(this.demuxer.audioInfo),{codec:`flac`,numberOfChannels:this.demuxer.audioInfo.numberOfChannels,sampleRate:this.demuxer.audioInfo.sampleRate,description:this.demuxer.audioInfo.description}}async getPacket(e,t){if(C(this.demuxer.audioInfo),e<0)return null;let n=await this.demuxer.readingMutex.acquire();try{let n=Re(e*this.demuxer.audioInfo.sampleRate);for(;;){let e=P(this.demuxer.loadedSamples,n,e=>e.blockOffset);if(e===-1){if(this.demuxer.lastSampleLoaded)return null;await this.demuxer.advanceReader();continue}let r=this.demuxer.loadedSamples[e];if(r.blockOffset+r.blockSize<=n){if(this.demuxer.lastSampleLoaded)return this.getPacketAtIndex(this.demuxer.loadedSamples.length-1,t);await this.demuxer.advanceReader()}else return this.getPacketAtIndex(e,t)}}finally{n()}}async getNextPacket(e,t){let n=await this.demuxer.readingMutex.acquire();try{let n=e.sequenceNumber+1;if(this.demuxer.lastSampleLoaded&&n>=this.demuxer.loadedSamples.length)return null;for(;n>=this.demuxer.loadedSamples.length&&!this.demuxer.lastSampleLoaded;)await this.demuxer.advanceReader();return this.getPacketAtIndex(n,t)}finally{n()}}getKeyPacket(e,t){return this.getPacket(e,t)}getNextKeyPacket(e,t){return this.getNextPacket(e,t)}async getPacketAtIndex(e,t){let n=this.demuxer.loadedSamples[e];if(!n)return null;let r;if(t.metadataOnly)r=tn;else{let e=this.demuxer.reader.requestSlice(n.byteOffset,n.byteSize);if(I(e)&&(e=await e),!e)return null;r=G(e,n.byteSize)}C(this.demuxer.audioInfo);let i=n.blockOffset/this.demuxer.audioInfo.sampleRate,a=n.blockSize/this.demuxer.audioInfo.sampleRate;return new nn(r,`key`,i,a,e,n.byteSize)}async getFirstPacket(e){let t=await this.demuxer.readingMutex.acquire();try{for(;this.demuxer.loadedSamples.length===0&&!this.demuxer.lastSampleLoaded;)await this.demuxer.advanceReader();return this.getPacketAtIndex(0,e)}finally{t()}}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const oi=9e4,si=2**33,ci=[{stride:188,prefixSize:0},{stride:204,prefixSize:0},{stride:192,prefixSize:4}],li=Math.max(...ci.map(e=>e.stride)),ui=li+1,di=3*li,fi=e=>{for(let{stride:t,prefixSize:n}of ci)if(e[n]===71&&e[n+t]===71)return{packetOffset:n,packetStride:t,dataStartPos:0};for(let t=1;t<li;t++)for(let{stride:n,prefixSize:r}of ci)if(e[t]===71&&e[t+n]===71&&e[t+2*n]===71)return{packetOffset:t,packetStride:n,dataStartPos:Math.max(t-r,0)};return null},pi=e=>{let t=`video/MP2T`,n=[...new Set(e.filter(Boolean))];return n.length>0&&(t+=`; codecs="${n.join(`, `)}"`),t},mi=e=>{let t=60*oi;return{reference:e>=si-t?e-t-si:e-t}},hi=(e,t)=>t.reference+Le(e-t.reference,si),gi=`PES packet is missing PTS where it was expected. PES packets without PTS are not currently supported. If you think this file should be supported, please report it.`,_i=/* @__PURE__ */ new Set([133,134,162]),vi=/* @__PURE__ */ new Set
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;var yi=class e extends en{constructor(e){super(e),this.metadataPromise=null,this.elementaryStreams=[],this.trackBackingEntries=[],this.packetOffset=0,this.packetStride=-1,this.sectionEndPositions=[],this.seekChunkSize=5242880,this.minReferencePointByteDistance=-1,this.timestampWrapInfo=null,this.reader=e._reader}async readMetadata(){return this.metadataPromise??=(async()=>{let t=this.reader.requestSliceRange(0,ui,di);I(t)&&(t=await t),C(t);let n=fi(G(t,t.length));C(n),this.packetOffset=n.packetOffset,this.packetStride=n.packetStride,this.minReferencePointByteDistance=256*this.packetStride;let r=this.packetOffset,i=null,a=!1,o=!1,s=null;for(;;){let t=await this.readPacketHeader(r);if(!t)break;if(t.payloadUnitStartIndicator===0||o&&!this.elementaryStreams.some(e=>e.pid===t.pid&&!e.initialized)){r+=this.packetStride;continue}let n=this.elementaryStreams.some(e=>e.pid===t.pid),c=await this.readSection(r,!n,!o);if(!c)break;let l=!1;if(!o&&c.pid!==0&&(i===null||c.pid===i)&&(c.payload[0]!==0||c.payload[1]!==0||c.payload[2]!==1)){let e=new R(c.payload),t=e.readAlignedByte();e.skipBits(8*t),l=e.readBits(8)===2}if(c.pid===0&&!a){let e=new R(c.payload),t=e.readAlignedByte();e.skipBits(8*t),e.skipBits(14);let n=e.readBits(10),r=e.pos+8*n;e.skipBits(40);let o=!1;for(;r-e.pos>32;){let t=e.readBits(16);e.skipBits(3);let n=e.readBits(13);t!==0&&(i===null?i=n:o=!0)}if(o&&L._warn(`MPEG-TS file contains multiple programs; only the first one is exposed.`),i===null)throw Error(`Program Association Table must link to a Program Map Table.`);a=!0}else if(l){let e=new R(c.payload),t=e.readAlignedByte();e.skipBits(8*t),e.skipBits(12);let n=e.readBits(12),r=e.pos+8*n;e.skipBits(43),e.readBits(13),e.skipBits(6);let i=e.readBits(10),a=e.pos+8*i,s=!1;for(;e.pos<a;){let t=e.readBits(8),n=e.readBits(8),r=e.pos+8*n;if(t===5&&n>=4){let t=e.readBits(32);s||=t===1212435798||t===1212436562}e.pos=r}for(e.pos=a;r-e.pos>32;){let t=e.readBits(8);e.skipBits(3);let n=e.readBits(13);e.skipBits(6);let r=e.readBits(10),i=e.pos+8*r,a=!1,o=!1,c=!1;for(;e.pos<i;){let t=e.readBits(8),n=e.readBits(8),r=e.pos+8*n;if(t===106)a=!0;else if(t===122||t===204)o=!0;else if(t===123)c=!0;else if(t===5&&n>=4){let t=e.readBits(32);c||=(t&4294967040)==1146376960}e.pos=r}let l=null,u=s&&_i.has(t)?130:t;switch(u){case 27:case 36:l={type:`video`,codec:t===27?`avc`:`hevc`,decoderConfig:null,avcCodecInfo:null,hevcCodecInfo:null,colorSpace:{primaries:null,transfer:null,matrix:null,fullRange:null},width:-1,height:-1,squarePixelWidth:-1,squarePixelHeight:-1,reorderSize:-1};break;case 3:case 4:case 15:case 129:case 135:case 130:case 138:{let e;e=u===3||u===4?`mp3`:u===15?`aac`:u===129?`ac3`:u===135?`eac3`:`dts`,l={type:`audio`,codec:e,decoderConfig:null,aacCodecInfo:null,dtsFormat:null,numberOfChannels:-1,sampleRate:-1}}break;case 6:o?l={type:`audio`,codec:`eac3`,decoderConfig:null,aacCodecInfo:null,dtsFormat:null,numberOfChannels:-1,sampleRate:-1}:a?l={type:`audio`,codec:`ac3`,decoderConfig:null,aacCodecInfo:null,dtsFormat:null,numberOfChannels:-1,sampleRate:-1}:c&&(l={type:`audio`,codec:`dts`,decoderConfig:null,aacCodecInfo:null,dtsFormat:null,numberOfChannels:-1,sampleRate:-1});break;default:vi.has(t)||(L._warn(`Note: MPEG-TS streams with stream_type 0x${t.toString(16)} are not currently supported.`),vi.add(t))}l&&this.elementaryStreams.push({demuxer:this,pid:n,streamType:t,initialized:!1,firstSection:null,canBeTrustedWithKeyPackets:!1,info:l,referencePesPackets:[]})}o=!0}else{let t=this.elementaryStreams.find(e=>e.pid===c.pid);outer:if(t&&!t.initialized){if(!bi(this,c,!0))throw Error(`Couldn't read first PES packet for Elementary Stream with PID ${t.pid}`);t.firstSection=c,t.canBeTrustedWithKeyPackets=c.randomAccessIndicator===1;let n=new Ti(t,c.startPos);if(t.info.type===`video`){let r=0;for(;;){if(r===1&&this.input._initInput){if(!s){if(s=await this.input._initInput._getDemuxer(),s.constructor!==e)throw Error(`Init input must match the input's format.`);await s.readMetadata()}let n=s.elementaryStreams.find(e=>e.pid===c.pid&&e.info.codec===t.info.codec&&e.initialized);if(n){t.info=n.info,t.initialized=!0;break outer}}r++;let i=n;if(i.suppliedPacket=null,await n.markNextPacket(),t.info.codec===`avc`){if(!n.suppliedPacket)throw Error(`Invalid AVC video stream; could not extract AVCDecoderConfigurationRecord from any packet.`);if(t.info.avcCodecInfo=os(n.suppliedPacket.data),!t.info.avcCodecInfo)continue;let e=t.info.avcCodecInfo.sequenceParameterSets[0];C(e);let r=ds(e);t.info.width=r.displayWidth,t.info.height=r.displayHeight;let i=r.pixelAspectRatio.num,a=r.pixelAspectRatio.den;t.info.squarePixelWidth=t.info.width,t.info.squarePixelHeight=t.info.height,i>0&&a>0&&(i>a?t.info.squarePixelWidth=Math.round(t.info.width*i/a):t.info.squarePixelHeight=Math.round(t.info.height*a/i)),t.info.colorSpace={primaries:pe[r.colourPrimaries],transfer:he[r.transferCharacteristics],matrix:_e[r.matrixCoefficients],fullRange:!!r.fullRangeFlag},t.info.reorderSize=r.maxDecFrameBuffering;break}if(t.info.codec===`hevc`){if(!n.suppliedPacket)throw Error(`Invalid HEVC video stream; could not extract HVCDecoderConfigurationRecord from first packet.`);if(t.info.hevcCodecInfo=vs(n.suppliedPacket.data),!t.info.hevcCodecInfo)continue;let e=t.info.hevcCodecInfo.arrays.find(e=>e.nalUnitType===Z.SPS_NUT).nalUnits[0];C(e);let r=_s(e);t.info.width=r.displayWidth,t.info.height=r.displayHeight;let i=r.pixelAspectRatio.num,a=r.pixelAspectRatio.den;t.info.squarePixelWidth=t.info.width,t.info.squarePixelHeight=t.info.height,i>0&&a>0&&(i>a?t.info.squarePixelWidth=Math.round(t.info.width*i/a):t.info.squarePixelHeight=Math.round(t.info.height*a/i)),t.info.colorSpace={primaries:pe[r.colourPrimaries],transfer:he[r.transferCharacteristics],matrix:_e[r.matrixCoefficients],fullRange:!!r.fullRangeFlag},t.info.reorderSize=r.maxDecFrameBuffering;break}throw Error(`Unhandled.`)}t.info.decoderConfig={codec:Ec({width:t.info.width,height:t.info.height,codec:t.info.codec,codecDescription:null,colorSpace:t.info.colorSpace,avcType:1,avcCodecInfo:t.info.avcCodecInfo,hevcType:`hev1`,hevcCodecInfo:t.info.hevcCodecInfo,vp9CodecInfo:null,av1CodecInfo:null,proresFormat:null}),codedWidth:t.info.width,codedHeight:t.info.height,colorSpace:t.info.colorSpace},(t.info.width!==t.info.squarePixelWidth||t.info.height!==t.info.squarePixelHeight)&&(t.info.decoderConfig.displayAspectWidth=t.info.squarePixelWidth,t.info.decoderConfig.displayAspectHeight=t.info.squarePixelHeight),t.initialized=!0}else{if(await n.markNextPacket(),!n.suppliedPacket)throw Error(`Couldn't parse first media packet for Elementary Stream with PID ${t.pid}`);if(t.info.codec===`aac`){let e=Mo.tempFromBytes(n.suppliedPacket.data),r=Yo(e);if(!r)throw Error(`Invalid AAC audio stream; could not read ADTS frame header from first packet.`);if(t.info.aacCodecInfo={isMpeg2:!1,objectType:r.objectType},r.channelConfiguration===0){let e=r.crcCheck===null?7:9,i=Bt(n.suppliedPacket.data.subarray(e,r.frameLength));if(!i)throw Error(`Invalid AAC audio stream; ADTS frames with channel configuration 0 must begin with a program config element.`);t.info.numberOfChannels=Ht(i.programConfigElement)}else t.info.numberOfChannels=kt[r.channelConfiguration];t.info.sampleRate=Ot[r.samplingFrequencyIndex]}else if(t.info.codec===`mp3`){let e=J(Mo.tempFromBytes(n.suppliedPacket.data)),r=Jt(e,n.suppliedPacket.data.byteLength);if(!r.header)throw Error(`Invalid MP3 audio stream; could not read frame header from first packet.`);t.info.numberOfChannels=Zt(r.header.channel),t.info.sampleRate=r.header.sampleRate}else if(t.info.codec===`ac3`){let e=qs(n.suppliedPacket.data);if(!e)throw Error(`Invalid AC-3 audio stream; could not read sync frame from first packet.`);if(e.fscod===3)throw Error(`Invalid AC-3 audio stream; reserved sample rate code found in first packet.`);t.info.numberOfChannels=Ks[e.acmod]+e.lfeon,t.info.sampleRate=Qt[e.fscod]}else if(t.info.codec===`eac3`){let e=Zs(n.suppliedPacket.data);if(!e)throw Error(`Invalid E-AC-3 audio stream; could not read sync frame from first packet.`);let r=ec(e);if(r===null)throw Error(`Invalid E-AC-3 audio stream; reserved sample rate code found in first packet.`);t.info.numberOfChannels=tc(e),t.info.sampleRate=r}else if(t.info.codec===`dts`){let e=dc(n.suppliedPacket.data);if(!e)throw Error(`Invalid DTS audio stream; could not read frame header from first packet.`);t.info.numberOfChannels=e.numberOfChannels,t.info.sampleRate=e.sampleRate,e.core&&(t.info.dtsFormat=e.hasExtensions?`dtsh`:`dtsc`)}else throw Error(`Unhandled.`);t.info.decoderConfig={codec:Oc({codec:t.info.codec,codecDescription:null,aacCodecInfo:t.info.aacCodecInfo,dtsFormat:t.info.dtsFormat}),numberOfChannels:t.info.numberOfChannels,sampleRate:t.info.sampleRate},t.initialized=!0}}}if(o&&this.elementaryStreams.every(e=>e.initialized))break;l?r=this.packetOffset:r+=this.packetStride}if(!o)throw Error(a?`No Program Map Table found in the file.`:`No Program Association Table found in the file.`);for(let e of this.elementaryStreams)e.initialized&&(e.info.type===`video`?this.trackBackingEntries.push(new Si(e)):this.trackBackingEntries.push(new Ci(e)))})()}async getTrackBackings(){return await this.readMetadata(),this.trackBackingEntries}async getMetadataTags(){return{}}async getMimeType(){await this.readMetadata();let e=await Promise.all(this.trackBackingEntries.map(e=>e.getDecoderConfig().then(e=>e?.codec??null)));return pi(e)}async readSection(e,t,n=!1){let r=e,i=e,a=[],o=0,s=null,c=!0,l=0;for(;;){let e=await this.readPacket(i);if(i+=this.packetStride,!e)break;if(!s)C(e.payloadUnitStartIndicator===1),s=e;else{if(e.pid!==s.pid){if(n){c=!1;break}continue}if(e.payloadUnitStartIndicator===1)break}let u=!!(e.adaptationFieldControl&2),d=!!(e.adaptationFieldControl&1),f=0;if(u&&(f=1+e.body[0],e===s&&f>1&&(l=e.body[1]>>6&1)),d&&(f===0?(a.push(e.body),o+=e.body.byteLength):(a.push(e.body.subarray(f)),o+=e.body.byteLength-f)),r=i,!t&&o>=64||Ee(this.sectionEndPositions,r,e=>e)!==-1){c=!1;break}}if(c){let e=P(this.sectionEndPositions,r,e=>e);this.sectionEndPositions.splice(e+1,0,r)}if(!s)return null;let u;if(a.length===1)u=a[0];else{let e=a.reduce((e,t)=>e+t.length,0);u=new Uint8Array(e);let t=0;for(let e of a)u.set(e,t),t+=e.length}return{startPos:e,pid:s.pid,payload:u,randomAccessIndicator:l}}async readPacketHeader(e){let t=this.reader.requestSlice(e,4);if(I(t)&&(t=await t),!t)return null;if(K(t)!==71)throw Error(`Invalid TS packet sync byte; the file is likely corrupted.`);let n=q(t);n>>15;let r=n>>14&1;n>>13&1;let i=n&8191,a=K(t);a>>6;let o=a>>4&3;return a&15,{payloadUnitStartIndicator:r,pid:i,adaptationFieldControl:o}}async readPacket(e){let t=this.reader.requestSlice(e,188);if(I(t)&&(t=await t),!t)return null;let n=G(t,188);if(n[0]!==71)throw Error(`Invalid TS packet sync byte; the file is likely corrupted.`);let r=(n[1]<<8)+n[2];r>>15;let i=r>>14&1;r>>13&1;let a=r&8191,o=n[3];o>>6;let s=o>>4&3;return o&15,{payloadUnitStartIndicator:i,pid:a,adaptationFieldControl:s,body:n.subarray(4)}}normalizeTimestamp(e){return this.timestampWrapInfo??=mi(e),hi(e,this.timestampWrapInfo)}};const bi=(e,t,n)=>{if(t.payload.byteLength<3)return null;let r=new R(t.payload);if(r.readBits(24)!==1)return null;let i=r.readBits(8);if(r.skipBits(16),i===188||i===190||i===191||i===240||i===241||i===255||i===242||i===248)return null;r.skipBits(8);let a=r.readBits(2);r.skipBits(14);let o=null;if(a===2||a===3)o=0,r.skipBits(4),o+=r.readBits(3)*(1<<30),r.skipBits(1),o+=r.readBits(15)*32768,r.skipBits(1),o+=r.readBits(15),o=e.normalizeTimestamp(o);else if(n)throw Error(gi);return{sectionStartPos:t.startPos,pts:o,randomAccessIndicator:t.randomAccessIndicator}};var xi=class e{constructor(e){this.elementaryStream=e,this.packetBuffers=/* @__PURE__ */ new WeakMap,this.packetSectionStarts=/* @__PURE__ */ new WeakMap}getNumber(){let t=this.elementaryStream.demuxer,n=this.elementaryStream.info.type,r=0;for(let i of t.trackBackingEntries)if(i.getType()===n&&r++,C(i instanceof e),i.elementaryStream===this.elementaryStream)break;return r}getCodec(){throw Error(`Not implemented on base class.`)}getInternalCodecId(){return this.elementaryStream.streamType}getName(){return null}getLanguageCode(){return`und`}getDisposition(){return{...Dt,primary:!1}}getTimeResolution(){return oi}isRelativeToUnixEpoch(){return!1}getUnixTimeForTimestamp(){return null}getPairingMask(){return 1n}getBitrate(){return null}getAverageBitrate(){return null}async getDurationFromMetadata(){return null}async getLiveRefreshInterval(){return null}createEncodedPacket(e,t,n){let r;return r=this.allPacketsAreKeyPackets()||e.randomAccessIndicator===1?`key`:`delta`,new nn(n.metadataOnly?tn:e.data,r,e.pts/oi,Math.max(t/oi,0),e.sequenceNumber,e.data.byteLength)}async getFirstPacket(e){let t=this.elementaryStream.firstSection;C(t);let n=new Ti(this.elementaryStream,t.startPos),r=new Ei(this,n),i=await r.readNext();if(!i)return null;let a=this.createEncodedPacket(i.packet,i.duration,e);return this.packetBuffers.set(a,r),this.packetSectionStarts.set(a,i.packet.sectionStartPos),a}async getNextPacket(e,t){let n=this.packetBuffers.get(e);if(n){this.packetBuffers.delete(e);let r=await n.readNext();if(!r)return null;let i=this.createEncodedPacket(r.packet,r.duration,t);return this.packetBuffers.set(i,n),this.packetSectionStarts.set(i,r.packet.sectionStartPos),i}let r=this.packetSectionStarts.get(e);if(r===void 0)throw Error(`Packet was not created from this track.`);let i=this.elementaryStream.demuxer,a=r,o=this.getReorderSize(),s=r-i.packetStride;for(;o>0&&s>=i.packetOffset;){let e=await i.readPacketHeader(s);if(C(e),e.pid===this.elementaryStream.pid&&e.payloadUnitStartIndicator===1){let e=await i.readSection(s,!1);C(e);let t=bi(i,e,!1);t&&t.pts!==null&&(a=s,o--)}s-=i.packetStride}let c=new Ti(this.elementaryStream,a);n=new Ei(this,c);let l=e.sequenceNumber;for(;;){let e=await n.readNext();if(!e)return null;if(e.packet.sequenceNumber>l){let r=this.createEncodedPacket(e.packet,e.duration,t);return this.packetBuffers.set(r,n),this.packetSectionStarts.set(r,e.packet.sectionStartPos),r}}}async getNextKeyPacket(e,t){let n=e;for(;;){if(n=await this.getNextPacket(n,t),!n)return null;if(n.type===`key`)return n}}getPacket(e,t){return this.doPacketLookup(e,!1,t)}getKeyPacket(e,t){return this.doPacketLookup(e,!0,t)}async doPacketLookup(e,t,n){let r=Re(e*oi),i=this.elementaryStream.demuxer,{reader:a,seekChunkSize:o}=i,s=this.elementaryStream.pid,c=async(e,t)=>{let n=e;for(;n<t;){let e=await i.readPacketHeader(n);if(!e)return null;if(e.pid===s&&e.payloadUnitStartIndicator===1){let e=await i.readSection(n,!1);if(!e)return null;let t=bi(i,e,!1);if(t&&t.pts!==null)return t}n+=i.packetStride}return null},l=this.elementaryStream.firstSection;C(l);let u=bi(i,l,!0);C(u);let d,f=this.elementaryStream.referencePesPackets,p=P(f,r,e=>e.pts),m=p===-1?null:f[p];if(m&&r-m.pts<45e3)d=m.sectionStartPos;else{let e=0;if(a.fileSize!==null&&r>=u.pts){let t=Math.ceil(a.fileSize/o);if(t>1){let n=0,a=t-1;for(e=n;n<=a;){let t=Math.floor((n+a)/2),s=Ve(t*o,i.packetStride)+u.sectionStartPos,l=await c(s,s+o);l&&l.pts<=r?(e=t,n=t+1):a=t-1}}}d=Ve(e*o,i.packetStride)+u.sectionStartPos}let h=await c(d,a.fileSize??1/0);h||=u;let g=this.getReorderSize(),_=async(e,t)=>{let i=new Ti(this.elementaryStream,e),a=new Ei(this,i);for(;!((O(a.presentationOrderPackets)?.pts??-1/0)>=r||!await a.readNextPacket()););let o=Ae(a.presentationOrderPackets,t);if(o===-1)return null;let s=a.presentationOrderPackets[o];a.decodeOrderPackets.splice(0,a.decodeOrderPackets.indexOf(s));let c=await a.readNext();C(c);let l=this.createEncodedPacket(c.packet,c.duration,n);return this.packetBuffers.set(l,a),this.packetSectionStarts.set(l,c.packet.sectionStartPos),l};if(!t||this.allPacketsAreKeyPackets()){outer:for(;;){let e=h.sectionStartPos+i.packetStride;for(;;){let t=await i.readPacketHeader(e);if(!t)break outer;if(t.pid===s&&t.payloadUnitStartIndicator===1){let t=await i.readSection(e,!1);if(t){let e=bi(i,t,!1);if(e&&e.pts!==null){if(e.pts>r)break outer;h=e,wi(this.elementaryStream,h);break}}}e+=i.packetStride}}outer:for(let e=0;e<g+1;e++){let e=h.sectionStartPos-i.packetStride;for(;e>=u.sectionStartPos;){let t=await i.readPacketHeader(e);if(!t)break outer;if(t.pid===s&&t.payloadUnitStartIndicator===1){let t=await i.readSection(e,!1);if(t){let e=bi(i,t,!1);if(e&&e.pts!==null){h=e;break}}}e-=i.packetStride}if(e<u.sectionStartPos)break}return _(h.sectionStartPos,e=>e.pts<=r)}{let e=d,t=null;for(;;){let n=null,l=e<=u.sectionStartPos,d;d=l?u:await c(e,t??a.fileSize??1/0);let f=!1,p=0,m=null;outer:for(;d&&!(t!==null&&d.sectionStartPos>=t);){if(d.pts<=r){let e;if(this.elementaryStream.canBeTrustedWithKeyPackets)e=d.randomAccessIndicator===1;else{for(m??=new Ti(this.elementaryStream,d.sectionStartPos);(!m.suppliedPacket||m.suppliedPacket.sectionStartPos<d.sectionStartPos)&&(m.suppliedPacket=null,await m.markNextPacket(),m.suppliedPacket););e=m.suppliedPacket?.sectionStartPos===d.sectionStartPos&&m.suppliedPacket.randomAccessIndicator===1}e&&(n=d)}if(d.pts>r&&(f=!0),f&&(p++,p>g))break;let e=d.sectionStartPos+i.packetStride;for(;;){let t=await i.readPacketHeader(e);if(!t)break outer;if(t.pid===s&&t.payloadUnitStartIndicator===1){let t=await i.readSection(e,!1);if(t){let e=bi(i,t,!1);if(e&&e.pts!==null){d=e,wi(this.elementaryStream,d);break}}}e+=i.packetStride}}if(n){let e=n;if(p===0)outer:for(let t=0;t<g+1;t++){let t=e.sectionStartPos-i.packetStride;for(;t>=u.sectionStartPos;){let n=await i.readPacketHeader(t);if(!n)break outer;if(n.pid===s&&n.payloadUnitStartIndicator===1){let n=await i.readSection(t,!1);if(n){let t=bi(i,n,!1);if(t&&t.pts!==null){e=t;break}}}t-=i.packetStride}if(t<u.sectionStartPos)break}let t=await _(e.sectionStartPos,e=>e.pts<=r&&e.randomAccessIndicator===1);if(t)return t}if(l)return null;t=e,e=Math.max(Ve(e-u.sectionStartPos-o,i.packetStride)+u.sectionStartPos,u.sectionStartPos)}}}},Si=class extends xi{getType(){return`video`}getCodec(){return this.elementaryStream.info.codec}getCodedWidth(){return this.elementaryStream.info.width}getCodedHeight(){return this.elementaryStream.info.height}getSquarePixelWidth(){return this.elementaryStream.info.squarePixelWidth}getSquarePixelHeight(){return this.elementaryStream.info.squarePixelHeight}getTransformationMatrix(){return[...D]}async getColorSpace(){return this.elementaryStream.info.colorSpace}async canBeTransparent(){return!1}async getDecoderConfig(){return C(this.elementaryStream.info.decoderConfig),this.elementaryStream.info.decoderConfig}allPacketsAreKeyPackets(){return!1}getReorderSize(){return this.elementaryStream.info.reorderSize}},Ci=class extends xi{getType(){return`audio`}getCodec(){return this.elementaryStream.info.codec}getNumberOfChannels(){return this.elementaryStream.info.numberOfChannels}getSampleRate(){return this.elementaryStream.info.sampleRate}async getDecoderConfig(){return C(this.elementaryStream.info.decoderConfig),this.elementaryStream.info.decoderConfig}allPacketsAreKeyPackets(){return!0}getReorderSize(){return 0}};const wi=(e,t)=>{let n=e.referencePesPackets,r=P(n,t.sectionStartPos,e=>e.sectionStartPos),i=e.demuxer.minReferencePointByteDistance;if(r>=0){let e=n[r];if(t.pts<=e.pts||t.sectionStartPos-e.sectionStartPos<i)return!1}if(r<n.length-1){let e=n[r+1];if(e.pts<t.pts||e.sectionStartPos-t.sectionStartPos<i)return!1}return n.splice(r+1,0,{sectionStartPos:t.sectionStartPos,pts:t.pts,randomAccessIndicator:t.randomAccessIndicator}),!0};var Ti=class{constructor(e,t){this.reachedEnd=!1,this.isInPesPacket=!1,this.pesHeaderBytesLeft=0,this.pesDataBytesLeft=0,this.currentPos=0,this.endPos=0,this.scratch=new Uint8Array(2**16),this.scratchStartPos=0,this.pesPackets=[],this.pesPacketDataStartPositions=[],this.lastSuppliedPesPacket=null,this.nextPts=null,this.suppliedPacket=null,this.elementaryStream=e,this.pid=e.pid,this.demuxer=e.demuxer,this.nextTsPacketPos=t}ensureBuffered(e){let t=this.endPos-this.currentPos;return t>=e?e:this.bufferData(e-t).then(()=>Math.min(this.endPos-this.currentPos,e))}async bufferData(e){let t=this.endPos+e;for(;this.endPos<t&&!this.reachedEnd;){let e=this.nextTsPacketPos,t=await this.demuxer.readPacket(e);if(!t){this.reachedEnd=!0;break}if(this.nextTsPacketPos+=this.demuxer.packetStride,t.pid!==this.pid)continue;if(t.payloadUnitStartIndicator===1){this.isInPesPacket=!1;let t=await this.demuxer.readSection(e,!1);C(t);let n=bi(this.demuxer,t,!1);if(!n)continue;let r=new R(t.payload);r.skipBits(32);let i=r.readBits(16);r.skipBits(16);let a=r.readBits(8);this.pesHeaderBytesLeft=r.pos/8+a,this.pesDataBytesLeft=i>0?Math.max(6+i-this.pesHeaderBytesLeft,0):1/0,this.isInPesPacket=!0,this.pesPackets.push(n),this.pesPacketDataStartPositions.push(this.endPos)}if(!this.isInPesPacket||!(t.adaptationFieldControl&1))continue;let n=t.body,r=t.adaptationFieldControl&2?1+n[0]:0,i=Math.min(this.pesHeaderBytesLeft,Math.max(n.byteLength-r,0));this.pesHeaderBytesLeft-=i,r+=i;let a=Math.min(n.byteLength,r+this.pesDataBytesLeft);if(a<=r)continue;let o=a-r;this.pesDataBytesLeft-=o;let s=this.endPos-this.scratchStartPos;if(s+o>this.scratch.byteLength){let e=new Uint8Array(2*this.scratch.byteLength);e.set(this.scratch.subarray(0,s)),this.scratch=e}this.scratch.set(n.subarray(r,a),s),this.endPos+=o}}readBytes(e){let t=this.currentPos-this.scratchStartPos;return this.currentPos+=e,this.scratch.subarray(t,t+e)}readU8(){return this.scratch[this.currentPos++-this.scratchStartPos]}seekTo(e){C(e>=this.scratchStartPos),this.currentPos=e}skip(e){this.seekTo(this.currentPos+e)}async markNextPacket(){C(!this.suppliedPacket);let e=this.elementaryStream;if(e.info.type===`video`){let t=e.info.codec,n=1024;if(t!==`avc`&&t!==`hevc`)throw Error(`Unhandled.`);let r=t===`avc`?1:2,i=null,a=!1,o=0;for(;;){let e=this.ensureBuffered(n);if(I(e)&&(e=await e),e===0)break;let s=this.currentPos,c=this.readBytes(e),l=c.byteLength,u=0;for(;u<l;){let e=c.indexOf(0,u);if(e===-1||e>=l)break;u=e;let n=s+u;if(u+3>=l){this.seekTo(n);break}let d=c[u+1],f=c[u+2],p=c[u+3],m=0;if(d===0&&f===0&&p===1?m=4:d===0&&f===1&&(m=3),m===0){u++;continue}let h=n;i??=h;let g=u+m,_=g+r;if(_+1>l){this.seekTo(n);break}let v=c[g],y,b,x,S;if(t===`avc`)y=$o(v),b=y===X.NON_IDR_SLICE||y===X.SLICE_DPA||y===X.IDR,x=y===X.SEI||y===X.SPS||y===X.PPS||y===X.AUD,S=y===X.AUD;else{if(y=gs(v),((v&1)<<5|c[g+1]>>3)>0){u+=m;continue}b=y<=Z.RASL_R||y>=Z.BLA_W_LP&&y<=21,x=y>=Z.VPS_NUT&&y<=35||y===Z.PREFIX_SEI_NUT||y>=41&&y<=44||y>=48&&y<=55,S=y===Z.AUD_NUT}let C=!1;if(b){let e;if(t===`avc`){let t=new R(c.subarray(_)),r;try{r=k(t)}catch{r=null}if(r===null||t.getBitsLeft()<0){this.seekTo(n);break}e=!a||r<=o,o=r}else e=c[_]>>7==1;e&&(a?C=!0:a=!0)}else x&&a?C=!0:S&&(i=h);if(C){let e=h-i;return this.seekTo(i),this.supplyPacket(e,0)}u+=m}if(e<n)break}if(a){C(i!==null);let e=this.endPos-i;return this.seekTo(i),this.supplyPacket(e,0)}}else{let t=e.info.codec;for(;;){let n=this.ensureBuffered(128);I(n)&&(n=await n);let r=this.currentPos;for(;this.currentPos-r<n;){let n=this.readU8();if(t===`aac`){if(n!==255)continue;this.skip(-1);let t=this.currentPos,r=this.ensureBuffered(9);if(I(r)&&(r=await r),r<9)return;let i=this.readBytes(9),a=Yo(Mo.tempFromBytes(i));if(a){this.seekTo(t);let n=this.ensureBuffered(a.frameLength);return I(n)&&(n=await n),this.supplyPacket(n,Yr*oi/e.info.sampleRate)}this.seekTo(t+1)}else if(t===`mp3`){if(n!==255)continue;this.skip(-1);let t=this.currentPos,r=this.ensureBuffered(4);if(I(r)&&(r=await r),r<4)return;let i=this.readBytes(4),a=M(i).getUint32(0),o=Jt(a,null);if(o.header){this.seekTo(t);let n=this.ensureBuffered(o.header.totalSize);I(n)&&(n=await n);let r=o.header.audioSamplesInFrame*oi/e.info.sampleRate;return this.supplyPacket(n,r)}this.seekTo(t+1)}else if(t===`ac3`){if(n!==11)continue;this.skip(-1);let t=this.currentPos,r=this.ensureBuffered(5);if(I(r)&&(r=await r),r<5)return;let i=this.readBytes(5);if(i[0]!==11||i[1]!==119){this.seekTo(t+1);continue}let a=i[4]>>6,o=i[4]&63;if(a===3||o>37){this.seekTo(t+1);continue}let s=Js[3*o+a];C(s!==void 0),this.seekTo(t),r=this.ensureBuffered(s),I(r)&&(r=await r);let c=Ys*oi/e.info.sampleRate;return this.supplyPacket(r,c)}else if(t===`eac3`){if(n!==11)continue;this.skip(-1);let t=this.currentPos,r=this.ensureBuffered(5);if(I(r)&&(r=await r),r<5)return;let i=this.readBytes(5);if(i[0]!==11||i[1]!==119){this.seekTo(t+1);continue}let a=(((i[2]&7)<<8|i[3])+1)*2,o=i[4]>>6==3?3:i[4]>>4&3,s=Xs[o];for(;;){this.seekTo(t);let e=a+4,n=this.ensureBuffered(e);if(I(n)&&(n=await n),n<e)break;this.seekTo(t+a);let r=this.readBytes(4);if(r[0]!==11||r[1]!==119||r[2]>>6!=1)break;a+=2*(((r[2]&7)<<8|r[3])+1)}this.seekTo(t),r=this.ensureBuffered(a),I(r)&&(r=await r);let c=s*256*oi/e.info.sampleRate;return this.supplyPacket(r,c)}else if(t===`dts`){if(n!==127&&n!==100)continue;this.skip(-1);let t=this.currentPos,r=this.ensureBuffered(18);if(I(r)&&(r=await r),r<18)return;let i=this.readBytes(18),a=pc(i),o=a?null:mc(i);if(!a&&!o){this.seekTo(t+1);continue}if(o&&!o.asset){this.seekTo(t);let e=Math.min(o.frameSize,nc),n=this.ensureBuffered(e);I(n)&&(n=await n),o=mc(this.readBytes(n))??o}let s=a?a.frameSize:o.frameSize;if(a){let e=Math.ceil(a.frameSize/4)*4;for(;;){this.seekTo(t);let n=e+10,r=this.ensureBuffered(n);if(I(r)&&(r=await r),r<n)break;this.seekTo(t+e);let i=mc(this.readBytes(10));if(!i)break;e+=i.frameSize,s=e}}let c=a?.sampleCount??o.asset?.sampleCount;if(c===void 0){this.seekTo(t+1);continue}this.seekTo(t),r=this.ensureBuffered(s),I(r)&&(r=await r);let l=c*oi/e.info.sampleRate;return this.supplyPacket(r,l)}else throw Error(`Unhandled.`)}if(n<128)break}}}supplyPacket(e,t){let n=Ae(this.pesPacketDataStartPositions,e=>e<=this.currentPos);C(n!==-1);let r=this.pesPackets[n],i=this.pesPacketDataStartPositions[n],a;if(this.lastSuppliedPesPacket===r)C(this.nextPts!==null),a=this.nextPts;else{if(r.pts===null)throw Error(gi);a=r.pts,wi(this.elementaryStream,r)}this.lastSuppliedPesPacket=r,this.nextPts=a+t;let o=r.sectionStartPos,s=o+(this.currentPos-i),c=this.readBytes(e).slice(),l=r.randomAccessIndicator;if(l===0&&!this.elementaryStream.canBeTrustedWithKeyPackets){if(this.elementaryStream.info.type===`audio`)l=1;else if(this.elementaryStream.info.decoderConfig){let e=Bs(this.elementaryStream.info.codec,this.elementaryStream.info.decoderConfig,c)===`key`;l=Number(e)}}let u=Math.round(a);this.suppliedPacket={pts:u,intrinsicDuration:Math.round(a+t)-u,data:c,sequenceNumber:s,sectionStartPos:o,randomAccessIndicator:l};let d=this.currentPos-this.scratchStartPos;this.scratch.copyWithin(0,d,this.endPos-this.scratchStartPos),this.scratchStartPos=this.currentPos;let f=Ae(this.pesPacketDataStartPositions,e=>e<=this.currentPos);this.pesPackets.splice(0,f),this.pesPacketDataStartPositions.splice(0,f)}},Ei=class{constructor(e,t){this.decodeOrderPackets=[],this.reorderBuffer=[],this.presentationOrderPackets=[],this.reachedEnd=!1,this.lastDuration=0,this.backing=e,this.context=t,this.reorderSize=e.getReorderSize(),C(this.reorderSize>=0)}async readNext(){if(this.decodeOrderPackets.length===0&&!await this.readNextPacket())return null;await this.ensureCurrentPacketHasNext();let e=this.decodeOrderPackets[0],t=this.presentationOrderPackets.indexOf(e),n;for(t!==-1&&t<this.presentationOrderPackets.length-1?(n=this.presentationOrderPackets[t+1].pts-e.pts,this.lastDuration=n):n=e.intrinsicDuration>0?e.intrinsicDuration:t>0?e.pts-this.presentationOrderPackets[t-1].pts:this.lastDuration,this.decodeOrderPackets.shift();this.presentationOrderPackets.length>0;){let e=this.presentationOrderPackets[0];if(this.decodeOrderPackets.includes(e))break;this.presentationOrderPackets.shift()}return{packet:e,duration:n}}async readNextPacket(){if(this.reachedEnd)return!1;let e;return this.context.suppliedPacket||await this.context.markNextPacket(),e=this.context.suppliedPacket,this.context.suppliedPacket=null,e?(this.decodeOrderPackets.push(e),this.processPacketThroughReorderBuffer(e),!0):(this.reachedEnd=!0,this.flushReorderBuffer(),!1)}async ensureCurrentPacketHasNext(){let e=this.decodeOrderPackets[0];for(C(e);;){let t=this.presentationOrderPackets.indexOf(e);if(t!==-1&&t<=this.presentationOrderPackets.length-2||this.decodeOrderPackets.length>4*(this.reorderSize+1)||!await this.readNextPacket())break}}processPacketThroughReorderBuffer(e){if(this.reorderBuffer.push(e),this.reorderBuffer.length>this.reorderSize){let e=0;for(let t=1;t<this.reorderBuffer.length;t++)this.reorderBuffer[t].pts<this.reorderBuffer[e].pts&&(e=t);let t=this.reorderBuffer[e];this.presentationOrderPackets.push(t),this.reorderBuffer.splice(e,1)}}flushReorderBuffer(){this.reorderBuffer.sort((e,t)=>e.pts-t.pts),this.presentationOrderPackets.push(...this.reorderBuffer),this.reorderBuffer.length=0}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const Di=`application/vnd.apple.mpegurl`,Oi=e=>e.length===0||e.startsWith(`#`)&&!e.startsWith(`#EXT`);var ki=class{constructor(e,t){this._attributes={};let n=``,r=``,i=!1,a=!1,o=!1,s=()=>{if(!n)return;let e=n.trim().toLowerCase();Object.prototype.hasOwnProperty.call(this._attributes,e)&&L._warn(`Duplicate AttributeName "${e}"; using last value`);let a=o||r.startsWith(`0x`)||r.startsWith(`0X`);this._attributes[e]=a&&t?t.substitute(r):r,n=``,r=``,i=!1,o=!1};for(let t=0;t<e.length;t++){let c=e[t];c===`"`?(i&&!a&&r.length===0&&(o=!0),a=!a):c===`=`&&!i&&!a?i=!0:c===`,`&&!a?s():i?r+=c:n+=c}if(a)throw Error(`Invalid M3U8 file; unterminated quoted-string AttributeValue.`);s()}get(e){return this._attributes[e.toLowerCase()]??null}getAsNumber(e){let t=this.get(e);if(t===null)return null;let n=Number(t);return Number.isFinite(n)?n:null}merge(e){Object.assign(this._attributes,e._attributes)}};const Ai=/^[A-Za-z0-9_-]+$/,ji=/\{\$([A-Za-z0-9_-]+)\}/g,Mi=2**26;var Ni=class{constructor(e,t){this.playlistPath=e,this.importedVariables=t,this.variables=/* @__PURE__ */ new Map,this.totalSubstitutedLength=0}define(e){let t=new ki(e,this),n=t.get(`name`),r=t.get(`import`),i=t.get(`queryparam`);if([n,r,i].filter(e=>e!==null).length!==1)throw Error(`Invalid #EXT-X-DEFINE tag; exactly one of NAME, IMPORT, or QUERYPARAM must be present.`);if(n!==null){let e=t.get(`value`);if(e===null)throw Error(`Invalid #EXT-X-DEFINE tag; NAME requires VALUE.`);this.set(n,e)}else if(r!==null){let e=this.importedVariables?.get(r);if(e===void 0)throw Error(`Invalid #EXT-X-DEFINE tag; cannot import undefined variable "${r}".`);this.set(r,e)}else if(i!==null){let e=dt(this.playlistPath,i);if(e===null)throw Error(`Invalid #EXT-X-DEFINE tag; query parameter "${i}" is missing.`);this.set(i,e)}}substitute(e){return e.replaceAll(ji,(e,t)=>{let n=this.variables.get(t);if(n===void 0)throw Error(`Invalid M3U8 file; variable "${t}" is referenced before being defined.`);if(this.totalSubstitutedLength+=n.length,this.totalSubstitutedLength>Mi)throw Error(`Invalid M3U8 file; variable substitution produces an excessive amount of data.`);return n})}get(e){return this.variables.get(e)}set(e,t){if(!Ai.test(e))throw Error(`Invalid #EXT-X-DEFINE tag; invalid variable name "${e}".`);if(this.variables.has(e))throw Error(`Invalid #EXT-X-DEFINE tag; variable "${e}" is already defined.`);this.variables.set(e,t)}},Pi=class{constructor(e,t,n){
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
this.nextInputCacheAge=0,this.inputCache=[],this.trackBackingsPromise=null,this.firstSegment=null,this.hasOnlyKeyPackets=!1,this.learnedSegmentTimestampOffset=null,this.segmentMediaOffsets=/* @__PURE__ */ new WeakMap,this.input=e,this.path=t,this.trackDeclarations=n}async getDurationFromMetadata(e){let t=await this.getSegmentAt(1/0,{skipLiveWait:e.skipLiveWait});return t?t.timestamp+await this.getFirstSegmentTimestampOffset()+t.duration:null}async getUnixTimeForTimestamp(e){let t=await this.getSegmentAt(e,{skipLiveWait:!0});if(t??=await this.getFirstSegment({}),!t||t.unixEpochTimestamp===null)return null;let n=e-(t.timestamp+await this.getFirstSegmentTimestampOffset());return t.unixEpochTimestamp+n}async getTrackBackings(){return this.trackBackingsPromise??=(async()=>{let e=[];if(this.trackDeclarations){for(let t of this.trackDeclarations)if(t.type===`video`){let n=ft(e,e=>e.getType()===`video`)+1;e.push(new Ri(this,t,n))}else if(t.type===`audio`){let n=ft(e,e=>e.getType()===`audio`)+1;e.push(new zi(this,t,n))}}else{if(this.firstSegment=await this.getFirstSegment({}),!this.firstSegment)return[];let t=await this.getInputForSegment(this.firstSegment.initSegment??this.firstSegment).getTracks();for(let n of t)if(n.type===`video`){let t=ft(e,e=>e.getType()===`video`)+1;e.push(new Ri(this,{type:`video`},t))}else if(n.type===`audio`){let t=ft(e,e=>e.getType()===`audio`)+1;e.push(new zi(this,{type:`audio`},t))}}return e})()}getMediaOffset(e,t){let n=this.segmentMediaOffsets.get(e);return n||(n=(async()=>{let n=await this.getRawTimestampOffset(t);if(n===null)return e.timestamp;let r=n+await this.getMediaOffsetForDiscontinuity(e.discontinuityNumber),i=this.getTimestampWrapPeriod();if(i<1/0){let n=await Fi(t);if(n!==null){let t=n+r;r+=i*Math.round((e.timestamp-t)/i)}}return r})(),this.segmentMediaOffsets.set(e,n),n)}dispose(){for(let e of this.inputCache)e.input.dispose();this.inputCache.length=0}};const Fi=async e=>{let t=await e.getTracks(),n=[...t.filter(e=>e.type===`video`),...t.filter(e=>e.type!==`video`)];for(let e of n){let t=await e.getFirstTimestampOrNull();if(t!==null)return t}return null};var Ii=class{constructor(e,t,n){this.packetInfos=/* @__PURE__ */ new WeakMap,this.hydrationPromise=null,this.metadataInputTrack=null,this.segmentedInput=e,this.decl=t,this.number=n}hydrate(){return this.hydrationPromise??=(async()=>{let e=await this.getFirstSegment(),t=null;if(e.initSegment)t=(await this.segmentedInput.getInputForSegment(e.initSegment).getTracks()).find(e=>e.type===this.decl.type&&e.number===this.number)??null;else{let n=e;for(;n&&(t=(await this.segmentedInput.getInputForSegment(n).getTracks()).find(e=>e.type===this.decl.type&&e.number===this.number)??null,!t);)n=await this.segmentedInput.getNextSegment(n,{})}if(!t)throw Error(`No matching track found in underlying media data.`);this.metadataInputTrack=t})()}getType(){return this.decl.type}getNumber(){return this.number}delegate(e){return this.metadataInputTrack?e():this.hydrate().then(e)}async getDecoderConfig(){return this.delegate(()=>this.metadataInputTrack._backing.getDecoderConfig())}getHasOnlyKeyPackets(){return this.delegate(()=>this.segmentedInput.hasOnlyKeyPackets||(this.metadataInputTrack._backing.getHasOnlyKeyPackets?.()??null))}getPairingMask(){return 1n}getCodec(){return this.delegate(()=>this.metadataInputTrack._backing.getCodec())}getInternalCodecId(){return this.delegate(()=>this.metadataInputTrack._backing.getInternalCodecId())}getDisposition(){return this.delegate(()=>this.metadataInputTrack._backing.getDisposition())}getLanguageCode(){return this.delegate(()=>this.metadataInputTrack._backing.getLanguageCode())}getName(){return this.delegate(()=>this.metadataInputTrack._backing.getName())}getTimeResolution(){return this.delegate(()=>this.metadataInputTrack._backing.getTimeResolution())}async isRelativeToUnixEpoch(){let e=await this.getFirstSegment();return e.unixEpochTimestamp===e.timestamp}getUnixTimeForTimestamp(e){return this.segmentedInput.getUnixTimeForTimestamp(e)}getBitrate(){return this.delegate(()=>this.metadataInputTrack._backing.getBitrate())}getAverageBitrate(){return this.delegate(()=>this.metadataInputTrack._backing.getAverageBitrate())}getDurationFromMetadata(e){return this.segmentedInput.getDurationFromMetadata(e)}getLiveRefreshInterval(){return this.segmentedInput.getLiveRefreshInterval()}async createAdjustedPacket(e,t,n){C(e.sequenceNumber>=0);let r=await this.getFirstSegment(),i=await this.segmentedInput.getMediaOffset(t,n.input),a=t.timestamp-r.timestamp,o=e.clone({timestamp:Be(e.timestamp+i,await n.getTimeResolution()),sequenceNumber:Math.floor(1e8*a)+e.sequenceNumber});return this.packetInfos.set(o,{segment:t,track:n,sourcePacket:e}),o}async getFirstPacket(e){let t=await this.getFirstSegment();this.segmentedInput.getMediaOffsetForDiscontinuity(t.discontinuityNumber).catch(()=>{});let n=t;for(;n;){let t=(await this.segmentedInput.getInputForSegment(n).getTracks()).find(e=>e.type===this.decl.type&&e.number===this.number);if(t){let r=await t._backing.getFirstPacket(e);if(r)return this.createAdjustedPacket(r,n,t)}n=await this.segmentedInput.getNextSegment(n,{skipLiveWait:e.skipLiveWait})}return null}async getFirstSegment(){if(this.segmentedInput.firstSegment??=await this.segmentedInput.getFirstSegment({}),!this.segmentedInput.firstSegment)throw Error(`Missing first segment, can't retrieve track.`);return this.segmentedInput.firstSegment}getNextPacket(e,t){return this._getNextInternal(e,t,!1)}getNextKeyPacket(e,t){return this._getNextInternal(e,t,!0)}async _getNextInternal(e,t,n){let r=this.packetInfos.get(e);if(!r)throw Error(`Packet was not created from this track.`);let i=n?await r.track._backing.getNextKeyPacket(r.sourcePacket,t):await r.track._backing.getNextPacket(r.sourcePacket,t);if(i)return this.createAdjustedPacket(i,r.segment,r.track);let a=r.segment;for(;;){let e=await this.segmentedInput.getNextSegment(a,{skipLiveWait:t.skipLiveWait});if(!e)return null;let i=(await this.segmentedInput.getInputForSegment(e).getTracks()).find(e=>e.type===r.track.type&&e.number===r.track.number);if(!i){a=e;continue}let o=await i._backing.getFirstPacket(t);if(o&&n&&o.type!==`key`&&(o=await i._backing.getNextKeyPacket(o,t)),!o)a=e;else return this.createAdjustedPacket(o,e,i)}}getPacket(e,t){return this._getPacketInternal(e,t,!1)}getKeyPacket(e,t){return this._getPacketInternal(e,t,!0)}async _getPacketInternal(e,t,n){let r=await this.segmentedInput.getSegmentAt(e,{skipLiveWait:t.skipLiveWait});if(r??=await this.segmentedInput.getFirstSegment({}),!r)return null;for(this.segmentedInput.getMediaOffsetForDiscontinuity(r.discontinuityNumber).catch(()=>{});r;){let i=this.segmentedInput.getInputForSegment(r),a=(await i.getTracks()).find(e=>e.type===this.decl.type&&e.number===this.number);if(!a){r=await this.segmentedInput.getPreviousSegment(r,{skipLiveWait:t.skipLiveWait});continue}let o=await this.segmentedInput.getMediaOffset(r,i),s=this.segmentedInput.learnedSegmentTimestampOffset===null?await a._backing.getFirstPacket({...t,metadataOnly:!0}):null;if(s){let n=s.timestamp+o;this.segmentedInput.learnedSegmentTimestampOffset=n-r.timestamp;let i=e-n;if(i<-r.duration||i>=2*r.duration){let n=await this.segmentedInput.getSegmentAt(e,{skipLiveWait:t.skipLiveWait});if(n!==r){r=n;continue}}}let c=Li(e,o,await a.getTimeResolution()),l=n?await a._backing.getKeyPacket(c,t):await a._backing.getPacket(c,t);if(!l){r=await this.segmentedInput.getPreviousSegment(r,{skipLiveWait:t.skipLiveWait});continue}let u=n?await a._backing.getPacket(c,{...t,metadataOnly:!0}):l;if(C(u),c>=u.timestamp+u.duration){let i=await this.segmentedInput.getNextSegment(r,{skipLiveWait:t.skipLiveWait});if(i){let a=this.segmentedInput.getInputForSegment(i),o=(await a.getTracks()).find(e=>e.type===this.decl.type&&e.number===this.number),s=o?await o._backing.getFirstPacket({...t,metadataOnly:!0}):null;if(s&&n&&s.type!==`key`&&(s=await o._backing.getNextKeyPacket(s,{...t,metadataOnly:!0})),s){let t=await this.segmentedInput.getMediaOffset(i,a),n=Li(e,t,await o.getTimeResolution());if(s.timestamp<=n){r=i;continue}}}}return this.createAdjustedPacket(l,r,a)}return null}};const Li=(e,t,n)=>(Math.floor(Re(n*e))-Math.round(n*t))/n;var Ri=class extends Ii{getType(){return`video`}getCodec(){return this.delegate(()=>this.metadataInputTrack._backing.getCodec())}getCodedWidth(){return this.delegate(()=>this.metadataInputTrack._backing.getCodedWidth())}getCodedHeight(){return this.delegate(()=>this.metadataInputTrack._backing.getCodedHeight())}getSquarePixelWidth(){return this.delegate(()=>this.metadataInputTrack._backing.getSquarePixelWidth())}getSquarePixelHeight(){return this.delegate(()=>this.metadataInputTrack._backing.getSquarePixelHeight())}getTransformationMatrix(){return this.delegate(()=>this.metadataInputTrack._backing.getTransformationMatrix())}async getColorSpace(){return this.delegate(()=>this.metadataInputTrack._backing.getColorSpace())}async canBeTransparent(){return this.delegate(()=>this.metadataInputTrack._backing.canBeTransparent())}async getDecoderConfig(){return this.delegate(()=>this.metadataInputTrack._backing.getDecoderConfig())}},zi=class extends Ii{getType(){return`audio`}getCodec(){return this.delegate(()=>this.metadataInputTrack._backing.getCodec())}getNumberOfChannels(){return this.delegate(()=>this.metadataInputTrack._backing.getNumberOfChannels())}getSampleRate(){return this.delegate(()=>this.metadataInputTrack._backing.getSampleRate())}async getDecoderConfig(){return this.delegate(()=>this.metadataInputTrack._backing.getDecoderConfig())}},Bi=/* @__PURE__ */ o(((e,t)=>{t.exports={}}))
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
;Bi(),ct();const Vi=1/0;var Hi=class extends bt{constructor(){super(),this._disposed=!1,this._refCount=0,this._usedForHls=!1,this._refFinalizationRegistry=null,this._sizePromise=null,this.onread=null,typeof FinalizationRegistry<`u`&&(this._refFinalizationRegistry=new FinalizationRegistry(e=>{e._decrementRefCount()}))}async getSizeOrNull(){if(this._disposed)throw new W;return this._sizePromise??=(async()=>{let e=this._getFileSize();return e===void 0&&(await this._read(0,1,0,Vi),e=this._getFileSize(),C(e!==void 0)),e})()}async getSize(){if(this._disposed)throw new W;let e=await this.getSizeOrNull();if(e===null)throw Error(`Cannot determine the size of an unsized source.`);return e}slice(e,t){if(!Number.isInteger(e)||e<0)throw TypeError(`offset must be a non-negative integer.`);if(t!==void 0&&(!Number.isInteger(t)||t<0))throw TypeError(`length, when provided, must be a non-negative integer.`);return new ea(this,e,t)}_dispatchRead(e,t){this.onread?.(e,t),this._emit(`read`,{start:e,end:t})}ref(){return new Ui(this)}_incrementRefCount(){this._refCount++}_decrementRefCount(){this._refCount--,this._refCount===0&&(this._dispose(),this._disposed=!0)}},Ui=class{constructor(e){if(this._freed=!1,e._disposed)throw Error(`Cannot ref a disposed source.`);e._incrementRefCount(),e._refFinalizationRegistry?.register(this,e,this),this._source=e}get source(){if(!this._source)throw Error(`Can't get source; ref has already been freed.`);return this._source}get freed(){return this._freed}free(){if(this._freed)throw Error(`Illegal operation: double free on SourceRef.`);let e=this.source;C(e._refCount>0),e._decrementRefCount(),e._refFinalizationRegistry?.unregister(this),this._freed=!0,this._source=null}[Symbol.dispose](){this.freed||this.free()}},Wi=class extends Hi{constructor(e,t){if(typeof e!=`string`)throw TypeError(`rootPath must be a string.`);if(typeof t!=`function`)throw TypeError(`requestHandler must be a function.`);super(),this.rootPath=e,this.requestHandler=t}_resolveRequest(e){let t=this.requestHandler(e),n=e=>{if(!(e instanceof Hi||e instanceof Ui))throw TypeError(`requestHandler must return or resolve to a Source or SourceRef.`);let t=e instanceof Hi?e.ref():e;return t.source._usedForHls||=this._usedForHls,t};return I(t)?t.then(n):n(t)}};const Gi=(e,t)=>e.path===t.path;var Ki=class extends Wi{constructor(){super(...arguments),this._root=null,this._rootRequest=null,this._removeRootReadListener=null}_read(e,t,n,r){if(!this._root){if(!this._rootRequest){let e=this._resolveRequest({path:this.rootPath,isRoot:!0}),t=e=>{let t=e instanceof Hi?e.ref():e;return this._root=t,this._rootRequest=null,this._removeRootReadListener=t.source.on(`read`,({start:e,end:t})=>{this._dispatchRead(e,t)}),t};I(e)?this._rootRequest=e.then(t):(t(e),C(this._root))}if(this._rootRequest)return this._rootRequest.then(()=>this._read(e,t,n,r))}let i=this._root.source;return t>(i._getFileSize()??1/0)?null:i._read(e,t,n,r)}_getFileSize(){if(this._root)return this._root.source._getFileSize()}_dispose(){this._root?(this._removeRootReadListener(),this._root.free()):this._rootRequest&&this._rootRequest.then(e=>{this._removeRootReadListener(),e.free()}).catch(()=>{})}};const qi=typeof FinalizationRegistry<`u`?new FinalizationRegistry(e=>{e.cancel().catch(()=>{})}):null;var Ji=class extends Hi{constructor(e,t={}){if(!(e instanceof Blob))throw TypeError(`blob must be a Blob.`);if(!t||typeof t!=`object`)throw TypeError(`options must be an object.`);if(t.maxCacheSize!==void 0&&(!lt(t.maxCacheSize)||t.maxCacheSize<0))throw TypeError(`options.maxCacheSize, when provided, must be a non-negative number.`);if(t.useStreamReader!==void 0&&typeof t.useStreamReader!=`boolean`)throw TypeError(`options.useStreamReader, when provided, must be a boolean.`);if(t.handleUnhandledError!==void 0&&typeof t.handleUnhandledError!=`function`)throw TypeError(`options.handleUnhandledError, when provided, must be a function.`);super(),this._readers=/* @__PURE__ */ new WeakMap,this._blob=e,this._options=t,this._orchestrator=new $i({maxCacheSize:t.maxCacheSize??8*2**20,maxWorkerCount:4,runWorker:this._runWorker.bind(this),onIdleWorkerRemoved:e=>{let t=this._readers.get(e);t&&(this._readers.delete(e),qi?.unregister(e),t.cancel().catch(()=>{}))},prefetchProfile:Qi.fileSystem,handleUnhandledError:t.handleUnhandledError}),this._orchestrator.fileSize=e.size}_getFileSize(){return this._orchestrator.fileSize}_read(e,t,n,r){return this._orchestrator.read(e,t,n,r)}async _runWorker(e){C(e.strictTarget);let t=this._readers.get(e);for(t===void 0&&((`stream`in this._blob)&&!Ye()&&this._options.useStreamReader!==!1?(t=this._blob.slice(e.currentPos).stream().getReader(),qi?.register(e,t,e)):t=null,this._readers.set(e,t));e.currentPos<e.targetPos&&!e.aborted;)if(t){let{done:n,value:r}=await t.read();if(n)throw this._orchestrator.onWorkerFinished(e),Error(`Blob reader stopped unexpectedly before all requested data was read.`);if(e.aborted)break;this._dispatchRead(e.currentPos,e.currentPos+r.length),this._orchestrator.supplyWorkerData(e,r)}else{let t=await this._blob.slice(e.currentPos,e.targetPos).arrayBuffer();if(e.aborted)break;this._dispatchRead(e.currentPos,e.currentPos+t.byteLength),this._orchestrator.supplyWorkerData(e,new Uint8Array(t))}this._orchestrator.signalWorkerStoppedRunning(e),e.aborted&&await t?.cancel().catch(()=>{})}_dispose(){this._orchestrator.dispose()}};const Yi=.5*2**20;typeof FinalizationRegistry<`u`&&new FinalizationRegistry(e=>{e.close()});var Xi=class extends Hi{constructor(e,t={}){if(!(e instanceof ReadableStream))throw TypeError(`stream must be a ReadableStream.`);if(!t||typeof t!=`object`)throw TypeError(`options must be an object.`);if(t.handleUnhandledError!==void 0&&typeof t.handleUnhandledError!=`function`)throw TypeError(`options.handleUnhandledError, when provided, must be a function.`);if(t.maxCacheSize!==void 0&&(!lt(t.maxCacheSize)||t.maxCacheSize<0))throw TypeError(`options.maxCacheSize, when provided, must be a non-negative number.`);super(),this._reader=null,this._cache=[],this._pendingSlices=[],this._currentIndex=0,this._targetIndex=0,this._maxRequestedIndex=0,this._endIndex=null,this._pulling=!1,this._cacheMissErrorMessage=`Attempted to read data from an already-evicted part of the cache. With ReadableStreamSource, you must access the data more sequentially or increase the size of its cache.`,this._stream=e,this._maxCacheSize=t.maxCacheSize??32*2**20,this._handleUnhandledError=t.handleUnhandledError}_getFileSize(){return this._endIndex}_read(e,t){if(this._endIndex!==null&&t>this._endIndex)return null;this._maxRequestedIndex=Math.max(this._maxRequestedIndex,t);let n=P(this._cache,e,e=>e.start),r=n===-1?null:this._cache[n];if(r&&r.start<=e&&t<=r.end)return{bytes:r.bytes,view:r.view,offset:r.start};let i=e,a=[];if(n!==-1)for(let r=n;r<this._cache.length;r++){let n=this._cache[r];if(n.start>=t)break;let o=Math.max(e,n.start);o>i&&this._throwDueToCacheMiss();let s=Math.min(t,n.end);o<s&&(a.push({start:o,bytes:n.bytes.subarray(o-n.start,s-n.start)}),i=s)}if(i===t)return Zi(e,t,a);this._currentIndex>i&&this._throwDueToCacheMiss();let{promise:o,resolve:s,reject:c}=F();return this._pendingSlices.push({start:e,end:t,parts:a,resolve:s,reject:c}),this._targetIndex=Math.max(this._targetIndex,t),this._pulling||(this._pulling=!0,this._pull().catch(e=>{if(this._pulling=!1,this._pendingSlices.length>0)this._pendingSlices.forEach(t=>t.reject(e)),this._pendingSlices.length=0;else if(this._handleUnhandledError)this._handleUnhandledError(e);else throw e})),o}_throwDueToCacheMiss(){throw Error(this._cacheMissErrorMessage)}async _pull(){for(this._reader??=this._stream.getReader();this._currentIndex<this._targetIndex&&!this._disposed;){let{done:e,value:t}=await this._reader.read();if(e){for(let e of this._pendingSlices)e.resolve(null);this._pendingSlices.length=0,this._endIndex=this._currentIndex;break}let n=this._currentIndex,r=this._currentIndex+t.byteLength;this._dispatchRead(n,r);for(let e=0;e<this._pendingSlices.length;e++){let i=this._pendingSlices[e],a=Math.max(n,i.start),o=Math.min(r,i.end);a<o&&(i.parts.push({start:a,bytes:t.subarray(a-n,o-n)}),o===i.end&&(i.resolve(Zi(i.start,i.end,i.parts)),this._pendingSlices.splice(e,1),e--))}for(this._cache.push({start:n,end:r,bytes:t,view:M(t),age:0});this._cache.length>0;){let e=this._cache[0];if(this._maxRequestedIndex-e.end<=this._maxCacheSize)break;this._cache.shift()}this._currentIndex+=t.byteLength}this._pulling=!1}_dispose(){for(let e of this._pendingSlices)e.reject(new W);this._pendingSlices.length=0,this._cache.length=0,(this._reader??this._stream).cancel().catch(()=>{})}};const Zi=(e,t,n)=>{let r=new Uint8Array(t-e);for(let t of n)r.set(t.bytes,t.start-e);return{bytes:r,view:M(r),offset:e}},Qi={none:(e,t)=>({start:e,end:t}),fileSystem:(e,t)=>{let n=2**16;return e=Math.floor((e-n)/n)*n,t=Math.ceil((t+n)/n)*n,{start:e,end:t}},network:(e,t,n)=>{let r=2**16;e=Math.max(0,Math.floor((e-r)/r)*r);for(let r of n){let n=8*2**20,i=Math.max((r.startPos+r.targetPos)/2,r.targetPos-n);if(at(e,t,i,r.targetPos)){let e=r.targetPos-r.startPos,i=Math.ceil((e+1)/n)*n,a=2**Math.ceil(Math.log2(e+1)),o=Math.min(a,i);t=Math.max(t,r.startPos+o)}}return t=Math.max(t,e+Yi),{start:e,end:t}}};var $i=class{constructor(e){this.options=e,this.fileSize=null,this.nextAge=0,this.workers=[],this.cache=[],this.currentCacheSize=0,this.disposed=!1,this.queuedReads=[]}read(e,t,n,r){C(!this.disposed);let i=this.options.prefetchProfile(e,t,this.workers),a=Math.max(i.start,n),o=Math.min(i.end,this.fileSize??1/0,r);C(a<=e&&t<=o);let s=null,c=P(this.cache,e,e=>e.start),l=c===-1?null:this.cache[c];l&&l.start<=e&&t<=l.end&&(l.age=this.nextAge++,s={bytes:l.bytes,view:l.view,offset:l.start});let u=P(this.cache,a,e=>e.start),d=s?null:new Uint8Array(t-e),f=0,p=a,m=[];if(u!==-1){for(let n=u;n<this.cache.length;n++){let r=this.cache[n];if(r.start>=o)break;if(r.end<=a)continue;let i=Math.max(a,r.start),s=Math.min(o,r.end);if(C(i<=s),p<i&&m.push({start:p,end:i}),p=s,d){let n=Math.max(e,r.start),i=Math.min(t,r.end);if(n<i){let t=n-e;d.set(r.bytes.subarray(n-r.start,i-r.start),t),t===f&&(f=i-e)}}r.age=this.nextAge++}p<o&&m.push({start:p,end:o})}else m.push({start:a,end:o});if(d&&f>=d.length&&(s={bytes:d,view:M(d),offset:e}),m.length===0)return C(s),s;let{promise:h,resolve:g,reject:_}=F(),v=[];for(let n of m){let r=Math.max(e,n.start),i=Math.min(t,n.end);r===n.start&&i===n.end?v.push(n):r<i&&v.push({start:r,end:i})}let y=d&&{start:e,bytes:d,holes:v,resolve:g,reject:_};outer:for(let e of m){for(let t of this.workers)if(this.checkHoleAgainstWorker(t,e,y?[y]:[])){this.checkQueuedReadsAgainstWorker(t);continue outer}let t=e.end<o||this.fileSize!==null,n=this.createWorker(e.start,e.end,t);if(n)y&&(n.pendingSlices=[y]),this.runWorker(n);else{let n=P(this.queuedReads,e.start,e=>e.hole.start),r=n===-1?null:this.queuedReads[n];for(r&&e.start<=r.hole.end?(r.hole.end=Math.max(r.hole.end,e.end),r.strictTarget&&=t,y&&r.pendingSlices.push(y)):(n++,r={hole:{start:e.start,end:e.end},strictTarget:t,pendingSlices:y?[y]:[],age:this.nextAge++},this.queuedReads.splice(n,0,r));n+1<this.queuedReads.length;){let e=this.queuedReads[n+1];if(e.hole.start>r.hole.end)break;r.hole.end=Math.max(r.hole.end,e.hole.end),r.pendingSlices.push(...e.pendingSlices),r.strictTarget&&=e.strictTarget,r.age=Math.min(r.age,e.age),this.queuedReads.splice(n+1,1)}}}return s?h.catch(e=>{if(!this.disposed){if(this.options.handleUnhandledError)this.options.handleUnhandledError(e);else throw e}}):(C(d),s=h.then(t=>t&&{bytes:t,view:M(t),offset:e})),s}checkHoleAgainstWorker(e,t,n){if(at(t.start-2**17,t.start,e.currentPos,e.targetPos)){e.targetPos=Math.max(e.targetPos,t.end);for(let t=0;t<n.length;t++){let r=n[t];e.pendingSlices.includes(r)||e.pendingSlices.push(r)}return e.running||this.runWorker(e),!0}return!1}checkQueuedReadsAgainstWorker(e){let t=!1;for(let n=0;n<this.queuedReads.length;n++){let r=this.queuedReads[n];if(this.checkHoleAgainstWorker(e,r.hole,r.pendingSlices))this.queuedReads.splice(n,1),n--,t=!0;else if(t)break}}createWorker(e,t,n){if(this.workers.length>=this.options.maxWorkerCount){let e=null,t=null;for(let n=0;n<this.workers.length;n++){let r=this.workers[n];!r.running&&r.pendingSlices.length===0&&(!e||r.age<e.age)&&(t=n,e=r)}if(e)C(t!==null),C(e.pendingSlices.length===0),this.workers.splice(t,1),this.options.onIdleWorkerRemoved?.(e);else return null}let r={startPos:e,currentPos:e,targetPos:t,strictTarget:n,running:!1,aborted:this.disposed,pendingSlices:[],age:this.nextAge++};return this.workers.push(r),r}runWorker(e){C(!e.running),C(e.currentPos<e.targetPos),e.running=!0,e.age=this.nextAge++,this.options.runWorker(e).catch(t=>{if(e.running=!1,e.pendingSlices.length>0)e.pendingSlices.forEach(e=>e.reject(t)),e.pendingSlices.length=0;else if(!e.aborted&&!this.disposed){if(this.options.handleUnhandledError)this.options.handleUnhandledError(t);else throw t}}).finally(()=>{if(!e.running&&this.queuedReads.length>0){let e=0;for(let t=1;t<this.queuedReads.length;t++)this.queuedReads[t].age<this.queuedReads[e].age&&(e=t);let t=this.queuedReads[e],n=this.createWorker(t.hole.start,t.hole.end,t.strictTarget);if(!n)return;this.queuedReads.splice(e,1),n.pendingSlices=t.pendingSlices,this.runWorker(n)}})}supplyWorkerData(e,t){C(!e.aborted);let n=e.currentPos,r=n+t.length;this.insertIntoCache({start:n,end:r,bytes:t,view:M(t),age:this.nextAge++}),e.currentPos+=t.length,e.currentPos>e.targetPos&&(e.targetPos=e.currentPos,this.checkQueuedReadsAgainstWorker(e));for(let i=0;i<e.pendingSlices.length;i++){let a=e.pendingSlices[i],o=Math.max(n,a.start),s=Math.min(r,a.start+a.bytes.length);o<s&&a.bytes.set(t.subarray(o-n,s-n),o-a.start);for(let e=0;e<a.holes.length;e++){let t=a.holes[e];n<=t.start&&r>t.start&&(t.start=r),t.end<=t.start&&(a.holes.splice(e,1),e--)}a.holes.length===0&&(a.resolve(a.bytes),e.pendingSlices.splice(i,1),i--)}for(let t=0;t<this.workers.length;t++){let i=this.workers[t];e===i||i.running||at(n,r,i.currentPos,i.targetPos)&&(this.workers.splice(t,1),this.options.onIdleWorkerRemoved?.(i),t--)}}supplyFileSize(e){C(this.fileSize===null),this.fileSize=e;for(let t of this.workers){t.targetPos=Math.min(t.targetPos,e),t.strictTarget=!0;for(let n=0;n<t.pendingSlices.length;n++){let r=t.pendingSlices[n];for(let i of r.holes)if(i.end>e){r.resolve(null),t.pendingSlices.splice(n,1),n--;break}}}for(let t=0;t<this.queuedReads.length;t++){let n=this.queuedReads[t];for(let t=0;t<n.pendingSlices.length;t++){let r=n.pendingSlices[t];r.start+r.bytes.length>e&&(r.resolve(null),n.pendingSlices.splice(t,1),t--)}n.hole.start>=e?(this.queuedReads.splice(t,1),t--):(n.hole.end=Math.min(n.hole.end,e),n.strictTarget=!0)}}signalWorkerStoppedRunning(e){e.running=!1,e.aborted||(e.pendingSlices.length=0)}onWorkerFinished(e){let t=this.workers.indexOf(e);C(t!==-1),e.running=!1,this.workers.splice(t,1),this.options.onIdleWorkerRemoved?.(e),this.fileSize===null&&this.supplyFileSize(e.currentPos);for(let t of e.pendingSlices)t.start+t.bytes.length>e.currentPos&&t.resolve(null)}insertIntoCache(e){if(this.options.maxCacheSize===0)return;let t=P(this.cache,e.start,e=>e.start)+1;if(t>0){let n=this.cache[t-1];if(n.end>=e.end)return;if(n.end>e.start){let r=new Uint8Array(e.end-n.start);r.set(n.bytes,0),r.set(e.bytes,e.start-n.start),this.currentCacheSize+=e.end-n.end,n.bytes=r,n.view=M(r),n.end=e.end,t--,e=n}else this.cache.splice(t,0,e),this.currentCacheSize+=e.bytes.length}else this.cache.splice(t,0,e),this.currentCacheSize+=e.bytes.length;for(let n=t+1;n<this.cache.length;n++){let t=this.cache[n];if(e.end<=t.start)break;if(e.end>=t.end){this.cache.splice(n,1),this.currentCacheSize-=t.bytes.length,n--;continue}let r=new Uint8Array(t.end-e.start);r.set(e.bytes,0),r.set(t.bytes,t.start-e.start),this.currentCacheSize-=e.end-t.start,e.bytes=r,e.view=M(r),e.end=t.end,this.cache.splice(n,1);break}for(;this.currentCacheSize>this.options.maxCacheSize;){let e=0,t=this.cache[0];for(let n=1;n<this.cache.length;n++){let r=this.cache[n];r.age<t.age&&(e=n,t=r)}if(this.currentCacheSize-t.bytes.length<=this.options.maxCacheSize)break;this.cache.splice(e,1),this.currentCacheSize-=t.bytes.length}}dispose(){for(let e of this.workers){for(let t of e.pendingSlices)t.reject(new W);e.pendingSlices.length=0,e.aborted=!0,e.running||this.options.onIdleWorkerRemoved?.(e)}for(let e of this.queuedReads)for(let t of e.pendingSlices)t.reject(new W);this.workers.length=0,this.cache.length=0,this.queuedReads.length=0,this.disposed=!0}},ea=class extends Hi{constructor(e,t,n){if(super(),this._ref=null,this._removeReadListener=null,e._disposed)throw Error(`Cannot create a slice of a disposed source.`);this._baseSource=e,this._offset=t,this._length=n??null}_getFileSize(){if(this._length!==null)return this._length;let e=this._baseSource._getFileSize();return e==null?e:Math.max(e-this._offset,0)}_read(e,t,n,r){if(this._length!==null&&t>this._length)return null;let i=this._baseSource._getFileSize(),a=typeof i==`number`&&this._offset+t>i?null:this._baseSource._read(this._offset+e,this._offset+t,this._offset+n,this._offset+Math.min(r,this._length??1/0)),o=e=>{if(!e){if(this._length!==null){let e=this._offset+this._length;throw Error(`Underlying data too short, expected a length of at least ${e} bytes.`)}return null}return e.offset-=this._offset,e};return I(a)?a.then(o):o(a)}_dispose(){this._ref?.free(),this._removeReadListener?.()}ref(){return this._ref||(this._ref=this._baseSource.ref(),this._removeReadListener=this._baseSource.on(`read`,({start:e,end:t})=>{let n=Math.max(e-this._offset,0),r=Math.min(t-this._offset,this._length??1/0);n<r&&this._dispatchRead(n,r)})),super.ref()}},ta=function(e,t,n){
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
if(t!=null){if(typeof t!=`object`&&typeof t!=`function`)throw TypeError(`Object expected.`);var r,i;if(n){if(!Symbol.asyncDispose)throw TypeError(`Symbol.asyncDispose is not defined.`);r=t[Symbol.asyncDispose]}if(r===void 0){if(!Symbol.dispose)throw TypeError(`Symbol.dispose is not defined.`);r=t[Symbol.dispose],n&&(i=r)}if(typeof r!=`function`)throw TypeError(`Object not disposable.`);i&&(r=function(){try{i.call(this)}catch(e){return Promise.reject(e)}}),e.stack.push({value:t,dispose:r,async:n})}else n&&e.stack.push({async:!0});return t},na=(function(e){return function(t){function n(n){t.error=t.hasError?new e(n,t.error,`An error was suppressed during disposal.`):n,t.hasError=!0}var r,i=0;function a(){for(;r=t.stack.pop();)try{if(!r.async&&i===1)return i=0,t.stack.push(r),Promise.resolve().then(a);if(r.dispose){var e=r.dispose.call(r.value);if(r.async)return i|=2,Promise.resolve(e).then(a,function(e){return n(e),a()})}else i|=1}catch(e){n(e)}if(i===1)return t.hasError?Promise.reject(t.error):Promise.resolve();if(t.hasError)throw t.error}return a()}})(typeof SuppressedError==`function`?SuppressedError:function(e,t,n){var r=Error(n);return r.name=`SuppressedError`,r.error=e,r.suppressed=t,r});const ra=/^0[xX][0-9a-fA-F]+$/,ia=/^data:.*;base64,/i,aa=1e9;var oa=class extends Pi{constructor(e,t,n,r){super(e.input,t,n),this.segments=[],this.nextLines=null,this.currentUpdateSegmentsPromise=null,this.streamHasEnded=!1,this.neverRemovesSegments=!1,this.lastSegmentUpdateTime=-1/0,this.refreshInterval=5,this.segmentTimestampOffsetPromise=null,this.rootPath=t,this.demuxer=e,this.nextLines=r}runUpdateSegments(){return this.currentUpdateSegmentsPromise??=(async()=>{try{let e=this.getRemainingWaitTimeMs();e>0&&await vt(e),this.lastSegmentUpdateTime=performance.now(),await this.updateSegments()}finally{this.currentUpdateSegmentsPromise=null}})()}getRemainingWaitTimeMs(){let e=performance.now()-this.lastSegmentUpdateTime,t=Math.max(0,1e3*this.refreshInterval-e);return t<=50?0:t}async updateSegments(){let e=this.nextLines;if(this.nextLines=null,!e){let t={stack:[],error:void 0,hasError:!1};try{let n=ta(t,await this.demuxer.input._getSourceUncached({path:this.rootPath,isRoot:!1}),!1),r=new jo(n.source),i=r.requestSliceRange(0,0,64);if(I(i)&&(i=await i),i&&!N.decode(G(i,i.length)).trimStart().startsWith(`#EXTM3U`))throw Error(`Invalid M3U8 file; expected first line to be #EXTM3U.`);let a=await r.requestEntireFile();C(a),e=qo(a,a.length,{ignore:Oi}),n.source instanceof Wi&&(this.rootPath=n.source.rootPath)}catch(e){t.error=e,t.hasError=!0}finally{na(t)}}let t=this.input._formatOptions.hls?.offsetTimestampsByDateTime!==!1&&(this.segments.length===0||this.segments[0].unixEpochTimestamp===this.segments[0].timestamp),n=new Ni(this.rootPath,this.demuxer.hasMasterPlaylist?this.demuxer.masterPlaylistVariables:null),r=!1,i=0,a=null,o=null,s=null,c=0,l=0,u=null,d=null,f=null,p=null,m=null,h=O(this.segments)??null,g=e=>{let t=e.indexOf(`@`),n=Number(t===-1?e:e.slice(0,t));if(!Number.isInteger(n)||n<0)throw Error(`Invalid #EXT-X-BYTERANGE length '${e}'.`);let r=null;if(t!==-1&&(r=Number(e.slice(t+1)),!Number.isInteger(r)||r<0))throw Error(`Invalid #EXT-X-BYTERANGE offset '${e}'.`);return{length:n,offset:r}},_=e=>{if(c=e,h&&(C(h.sequenceNumber!==null),h.sequenceNumber<e)){let t=(e-h.sequenceNumber)*h.duration;i=h.timestamp+t,u=h.firstSegment??h,d=h.initSegment,m=h.lastProgramDateTimeSeconds,a=h.unixEpochTimestamp===null?null:h.unixEpochTimestamp+t,h=null}};for(let v=0;v<e.length;v++){let y=e[v];if(r){if(!y.startsWith(`#`)){if(!h){if(o===null)throw Error(`Invalid M3U8 file; a segment must be preceded by an #EXTINF tag.`);let e=s;if(e&&e.method===`AES-128`&&!e.iv){let t=/* @__PURE__ */ new Uint8Array(16),n=M(t);n.setUint32(8,Math.floor(c/2**32)),n.setUint32(12,c),e={...e,iv:t}}let t={path:ut(this.rootPath,n.substitute(y)),offset:p?.offset??0,length:p?.length??null};u&&u.discontinuityNumber!==l&&(u=null);let r={index:this.segments.length,timestamp:i,unixEpochTimestamp:a,discontinuityNumber:l,firstSegment:u,sequenceNumber:c,location:t,duration:o,encryption:e,initSegment:d,lastProgramDateTimeSeconds:m};u??=r,i+=o,a!==null&&(a+=o),this.segments.push(r)}o=null,p===null?f=null:p=null,_(c+1)}if(y.startsWith(`#EXTINF:`)){if(h)continue;let e=y.slice(8),t=e.indexOf(`,`),n=t===-1?e:e.slice(0,t),r=Number(n);if(!Number.isFinite(r)||r<0||r>aa)throw Error(`Invalid #EXTINF tag duration '${n}'.`);o=r}else if(y.startsWith(`#EXT-X-DEFINE:`))n.define(y.slice(14));else if(y.startsWith(`#EXT-X-MAP:`)){let e=new ki(y.slice(11),n),t=e.get(`uri`);if(!t)throw Error(`Invalid #EXT-X-MAP tag; missing URI attribute.`);let r=e.get(`byterange`),o=null;if(r!==null&&(o=g(r)),o&&o.offset===null)throw Error(`Invalid #EXT-X-MAP tag; BYTERANGE attribute must have a specified offset.`);if(!h){let e={path:ut(this.rootPath,t),offset:o?.offset??0,length:o?.length??null};if(s?.method===`AES-128`&&!s.iv)throw Error(`IV attribute must be set on #EXT-X-KEY tag preceding the #EXT-X-MAP tag.`);d={index:-1,timestamp:i,unixEpochTimestamp:a,discontinuityNumber:l,firstSegment:null,sequenceNumber:null,location:e,duration:0,encryption:s,initSegment:null,lastProgramDateTimeSeconds:m}}}else if(y.startsWith(`#EXT-X-KEY:`)){let e=new ki(y.slice(11),n),t=e.get(`method`);if(t===`NONE`)s=null;else if(t===`AES-128`){let t=e.get(`uri`);if(!t)throw Error(`Invalid #EXT-X-KEY: AES-128 requires a URI attribute.`);let n=null,r=e.get(`iv`);if(r){if(!ra.test(r))throw Error(`Unsupported IV format '${r}'.`);let e=r.slice(2);e=e.padStart(32,`0`),e=e.slice(-32),n=/* @__PURE__ */ new Uint8Array(16);for(let t=0;t<16;t++){let r=2*t;n[t]=parseInt(e.slice(r,r+2),16)}}let i=e.get(`keyformat`)??`identity`;if(i!==`identity`)throw Error(`For AES-128 encryption, only the 'identity' KEYFORMAT is currently supported. If you think other formats should be supported, please raise an issue.`);s={method:`AES-128`,keyUri:ut(this.rootPath,t),iv:n,keyFormat:i}}else if(t===`SAMPLE-AES`||t===`SAMPLE-AES-CTR`){let n=e.get(`uri`);if(!n)throw Error(`Invalid #EXT-X-KEY: ${t} requires a URI attribute.`);if((e.get(`keyformat`)??`identity`)===`identity`)throw Error(`For SAMPLE-AES and SAMPLE-AES-CTR encryption, the 'identity' KEYFORMAT is not supported. If you think this format should be supported, please raise an issue.`);let r=null;if(ia.test(n)){let e=n.indexOf(`,`),t=ot(n.slice(e+1));if(t.length>=8&&t[4]===112&&t[5]===115&&t[6]===115&&t[7]===104){let e=M(t).getUint32(0);r=an(t.subarray(8,Math.min(e,t.length)))}}s={method:t,psshBox:r}}else throw Error(`Unsupported encryption method '${t}'. If you think this method should be supported, please raise an issue.`)}else if(y.startsWith(`#EXT-X-MEDIA-SEQUENCE:`)){let e=y.slice(22),t=Number(e);if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid EXT-X-MEDIA-SEQUENCE value '${e}'.`);_(t)}else if(y.startsWith(`#EXT-X-BYTERANGE:`)){let e=g(y.slice(17));if(e.offset===null){if(f===null)throw Error(`Invalid M3U8 file; #EXT-X-BYTERANGE without offset requires a previous byte range.`);e.offset=f}p=e,f=e.offset+e.length}else if(y.startsWith(`#EXT-X-PROGRAM-DATE-TIME:`)){if(h)continue;let e=y.slice(25),n=Date.parse(e);if(!Number.isFinite(n))continue;let r=n/1e3;if(m===r)continue;if(m===null&&this.segments.length>0){let e=r-i;for(let n of this.segments)n.unixEpochTimestamp=n.timestamp+e,t&&(n.timestamp=n.unixEpochTimestamp)}m=r,a=r,t&&(i=r)}else if(y===`#EXT-X-DISCONTINUITY`)u=null,l++;else if(y.startsWith(`#EXT-X-DISCONTINUITY-SEQUENCE:`)){let e=y.slice(30),t=Number(e);if(!Number.isSafeInteger(t)||t<0)throw Error(`Invalid EXT-X-DISCONTINUITY-SEQUENCE value '${e}'.`);l=t}else if(y.startsWith(`#EXT-X-TARGETDURATION:`)){let e=y.slice(22),t=Number(e);if(!Number.isFinite(t)||t<0||t>aa)throw Error(`Invalid EXT-X-TARGETDURATION value '${e}'.`);this.refreshInterval=Ie(t,.5,3600)}else if(y===`#EXT-X-I-FRAMES-ONLY`)this.hasOnlyKeyPackets=!0;else if(y===`#EXT-X-ENDLIST`){this.streamHasEnded=!0;break}else if(y.startsWith(`#EXT-X-PLAYLIST-TYPE:`)){let e=y.slice(21).toLowerCase();e===`vod`&&(this.streamHasEnded=!0),(e===`vod`||e===`event`)&&(this.neverRemovesSegments=!0)}}else{if(y!==`#EXTM3U`)throw Error(`Invalid M3U8 file; expected first line to be #EXTM3U.`);r=!0}}if(!r)throw Error(`Invalid M3U8 file; no #EXTM3U header.`)}async getFirstSegment(){return this.segments.length===0&&!this.streamHasEnded&&await this.runUpdateSegments(),this.segments[0]??null}async getSegmentAt(e,t){this.segments.length===0&&!this.streamHasEnded&&!(t.skipLiveWait&&this.getRemainingWaitTimeMs()>0)&&await this.runUpdateSegments();let n=e-(this.learnedSegmentTimestampOffset??0),r=!!t.skipLiveWait&&this.getRemainingWaitTimeMs()>0;for(;;){let e=P(this.segments,n,e=>e.timestamp);if(e===-1)return null;if(e<this.segments.length-1||this.streamHasEnded||r)return this.segments[e];let i=this.segments[e];if(n<i.timestamp+i.duration)return i;await this.runUpdateSegments(),t.skipLiveWait&&(r=!0)}}async getNextSegment(e,t){let n=e.index;C(n!==-1);let r=n+1,i=!!t.skipLiveWait&&this.getRemainingWaitTimeMs()>0;for(;;){if(r<this.segments.length)return this.segments[r];if(this.streamHasEnded||i)return null;await this.runUpdateSegments(),t.skipLiveWait&&(i=!0)}}async getPreviousSegment(e){let t=e.index;return C(t!==-1),this.segments[t-1]??null}getInputForSegment(e){let t=e,n=this.inputCache.find(e=>e.segment===t);if(n)return n.age=this.nextInputCacheAge++,n.input;let r=null;t.initSegment?(r=this.getInputForSegment(t.initSegment),r.getTracks().catch(()=>{})):t.firstSegment&&(r=this.getInputForSegment(t.firstSegment));let i={...this.input._formatOptions,isobmff:{...this.input._formatOptions.isobmff,resolveKeyId:this.input._formatOptions.isobmff?.resolveKeyId&&(e=>{if(!t.encryption||t.encryption.method!==`SAMPLE-AES`&&t.encryption.method!==`SAMPLE-AES-CTR`||!t.encryption.psshBox)return this.input._formatOptions.isobmff.resolveKeyId(e);let n=e.psshBoxes,{psshBox:r}=t.encryption;return(r.keyIds===null||r.keyIds.includes(e.keyId))&&!n.some(e=>on(e,r))&&(n=[...n,r]),this.input._formatOptions.isobmff.resolveKeyId({...e,psshBoxes:n})})}},a=new ko({source:new Ki(t.location.path,async e=>{C(e.isRoot);let n={...e,isRoot:!1},r,i=t.location.offset>0||t.location.length!==null;if(!t.encryption||t.encryption.method===`SAMPLE-AES`||t.encryption.method===`SAMPLE-AES-CTR`){if(r=await this.input._getSourceCached(n),i){let e=r.source.slice(t.location.offset,t.location.length??void 0).ref();r.free(),r=e}}else if(t.encryption.method===`AES-128`){let e=t.encryption;C(e.iv);let a=await this.input._getSourceCached(n);if(i){let e=a.source.slice(t.location.offset,t.location.length??void 0).ref();a.free(),a=e}let o=new jo(a.source);r=new Xi(Cn(o,async()=>{let t={stack:[],error:void 0,hasError:!1};try{let n=await new jo(ta(t,await this.input._getSourceCached({path:e.keyUri,isRoot:!1},2),!1).source).requestSlice(0,16);if(!n)throw Error(`Invalid AES-128 key; expected at least 16 bytes of data.`);return{key:G(n,16),iv:e.iv}}catch(e){t.error=e,t.hasError=!0}finally{na(t)}},()=>{a.free()})).ref()}else C(!1);return r}),formats:this.input._formats.filter(e=>!(e instanceof Da)),initInput:r??void 0,formatOptions:i});if(a._onFormatDetermined=e=>{if((t.encryption?.method===`SAMPLE-AES`||t.encryption?.method===`SAMPLE-AES-CTR`)&&!e._isIsobmff)throw Error(`The SAMPLE-AES and SAMPLE-AES-CTR encryption methods are currently only supported for ISOBMFF files.`)},this.inputCache.push({segment:t,input:a,age:this.nextInputCacheAge++}),this.inputCache.length>4){let e=pt(this.inputCache,e=>e.age);C(e!==-1),this.inputCache.splice(e,1)}return a}async getLiveRefreshInterval(){return!this.streamHasEnded&&this.getRemainingWaitTimeMs()===0&&await this.runUpdateSegments(),this.streamHasEnded?null:this.refreshInterval}getMediaOffsetForDiscontinuity(e){return this.demuxer.getMediaOffsetForDiscontinuity(e)}getFirstSegmentTimestampOffset(){return this.segmentTimestampOffsetPromise??=(async()=>{let e=this.demuxer.getReferenceSegmentedInput();if(this===e)return 0;let[t,n]=await Promise.all([this.getFirstSegment(),e.getFirstSegment()]);if(C(t),n&&(this.listsAllSegments()&&e.listsAllSegments()||t.unixEpochTimestamp===t.timestamp&&n.unixEpochTimestamp===n.timestamp))return 0;let r=this.getInputForSegment(t);if(this.getMediaOffsetForDiscontinuity(t.discontinuityNumber).catch(()=>{}),await this.getRawTimestampOffset(r)===null)return 0;let i=await Fi(r);if(i===null)throw Error(`The playlist's first segment contains no media.`);let a=i+await this.getMediaOffset(t,r)-t.timestamp;return this.learnedSegmentTimestampOffset??=a,a})()}listsAllSegments(){return this.segments[0].sequenceNumber===0||this.neverRemovesSegments}async getRawTimestampOffset(e){if((await e.getFormat()).supportsTimestampedMediaData)return 0;let t=(await e.getMetadataTags()).raw?.PRIV;for(let n of yt(t)){if(!(n instanceof Uint8Array)||n.length!==53||N.decode(n.subarray(0,44))!==`com.apple.streaming.transportStreamTimestamp`||n[44]!==0)continue;let t=M(n),r=t.getUint32(45),i=t.getUint32(49);if(r>1)continue;let a=2**32*r+i;return hi(a,mi(a))/oi-await e.getFirstTimestamp()}return null}getTimestampWrapPeriod(){return si/oi}},sa=class extends en{constructor(e){
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
super(e),this.metadataPromise=null,this.trackBackings=null,this.internalTracks=null,this.segmentedInputs=[],this.hasMasterPlaylist=!0,this.masterPlaylistVariables=null,this.mediaOffsets=/* @__PURE__ */ new Map}readMetadata(){return this.metadataPromise??=(async()=>{C(this.input._rootSource instanceof Wi);let e=await this.input._reader.requestEntireFile();C(e);let t=qo(e,e.length,{ignore:Oi}),{rootPath:n}=this.input._rootSource,r=new Ni(n,null),i=[],a=[];for(let e=1;e<t.length;e++){let o=t[e];if(o.startsWith(`#EXT-X-DEFINE:`))r.define(o.slice(14));else if(o.startsWith(`#EXT-X-STREAM-INF:`)){let a=e,s=t[++e];if(s===void 0)throw Error(`Incorrect M3U8 file; a line must follow the #EXT-X-STREAM-INF tag.`);s=r.substitute(s);let c=ut(n,s),l=new ki(o.slice(18),r);if(l.getAsNumber(`bandwidth`)===null)throw Error(`Invalid M3U8 file; #EXT-X-STREAM-INF tag requires a BANDWIDTH attribute with a valid numerical value.`);i.push({fullPath:c,attributes:l,lineNumber:a,hasOnlyKeyPackets:!1})}else if(o.startsWith(`#EXT-X-I-FRAME-STREAM-INF:`)){let t=new ki(o.slice(26),r),a=t.get(`uri`);if(a===null)throw Error(`Invalid M3U8 file; #EXT-X-I-FRAME-STREAM-INF tag requires a URI attribute.`);if(t.getAsNumber(`bandwidth`)===null)throw Error(`Invalid M3U8 file; #EXT-X-I-FRAME-STREAM-INF tag requires a BANDWIDTH attribute with a valid numerical value.`);let s=ut(n,a);i.push({fullPath:s,attributes:t,lineNumber:e,hasOnlyKeyPackets:!0})}else if(o.startsWith(`#EXT-X-MEDIA:`)){let t=new ki(o.slice(13),r);if(t.get(`type`)===null)throw Error(`Invalid M3U8 file; #EXT-X-MEDIA tag requires a TYPE attribute.`);if(t.get(`group-id`)===null)throw Error(`Invalid M3U8 file; #EXT-X-MEDIA tag requires a GROUP-ID attribute.`);let i=null,s=t.get(`uri`);s!==null&&(i=ut(n,s)),a.push({fullPath:i,attributes:t,lineNumber:e})}else if(o.startsWith(`#EXTINF:`)){let e=new oa(this,n,null,t);this.segmentedInputs=[e],this.hasMasterPlaylist=!1,this.trackBackings=await e.getTrackBackings();return}}if(i.length>256||a.length>256)throw Error(`Unsupported M3U8 file; too many variant streams or media tags.`);this.masterPlaylistVariables=r;let o=await Promise.all(i.map(async(e,t)=>{let r=[],i=e.attributes.get(`codecs`),o;if(i)o=i.split(`,`).map(e=>e.trim());else{let t=await this.getSegmentedInputForPath(e.fullPath).getTrackBackings(),n=await Promise.all(t.map(async e=>({track:e,codec:await e.getCodec()})));o=await Promise.all(n.filter(e=>e.codec!==null).map(e=>e.track.getDecoderConfig().then(e=>e.codec)))}let s=e.attributes.get(`video`),c=e.attributes.get(`audio`),l=o.some(e=>_c.includes(Pc(e))),u=o.some(e=>yc.includes(Pc(e)));if(s!==null&&!l){let e=a.find(e=>{let t=e.attributes.get(`group-id`),n=e.attributes.get(`type`);return t===s&&n.toLowerCase()===`video`});outer:if(e){let t=e.attributes.get(`uri`);if(t===null)break outer;let r=ut(n,t),i=(await this.getSegmentedInputForPath(r).getTrackBackings()).find(e=>e.getType()===`video`);if(!i||await i.getCodec()===null)break outer;let a=await i.getDecoderConfig().then(e=>e?.codec??null);C(a!==null),o.push(a)}}if(c!==null&&!u){let e=a.find(e=>{let t=e.attributes.get(`group-id`),n=e.attributes.get(`type`);return t===c&&n.toLowerCase()===`audio`});outer:if(e){let t=e.attributes.get(`uri`);if(t===null)break outer;let r=ut(n,t),i=(await this.getSegmentedInputForPath(r).getTrackBackings()).find(e=>e.getType()===`audio`);if(!i||await i.getCodec()===null)break outer;let a=await i.getDecoderConfig().then(e=>e?.codec??null);C(a!==null),o.push(a)}}o=[...new Set(o)];let d=e.attributes.getAsNumber(`bandwidth`);C(d!==null);let f=e.attributes.getAsNumber(`average-bandwidth`),p=e.attributes.get(`name`),m=async(e,t,n)=>{let r=new Set(e.map(e=>Pc(e)));if(r.size===1){let[t]=r;return C(t),{codec:t,fullCodecString:e.length===1?e[0]:null}}let i=(await this.getSegmentedInputForPath(t).getTrackBackings()).filter(e=>e.getType()===n);if(i.length!==1)throw Error(`Unsupported M3U8 file; a variant stream lists several ${n} codecs, but its media doesn't contain exactly one ${n} track.`);let a=await i[0].getCodec();if(a===null)return null;let o=await i[0].getDecoderConfig();return C(o),{codec:a,fullCodecString:o.codec}},h=o.filter(e=>_c.includes(Pc(e))),g=o.filter(e=>yc.includes(Pc(e)));for(let n of o)if(n===h[0]){let n=a.filter(e=>e.attributes.get(`group-id`)===s&&e.attributes.get(`type`).toLowerCase()===`video`);if(n.length===0){let n=e.attributes.get(`resolution`),i=null,a=null;if(n){let e=n.match(/^(\d+)x(\d+)$/);e&&(i=Number(e[1]),a=Number(e[2]))}let o=await m(h,e.fullPath,`video`);o&&r.push({demuxer:this,backingTrack:null,default:!0,autoselect:!0,languageCode:`und`,lineNumber:e.lineNumber,fullPath:e.fullPath,codec:o.codec,fullCodecString:o.fullCodecString,pairingMask:1n<<BigInt(t),peakBitrate:d,averageBitrate:f,name:p,hasOnlyKeyPackets:e.hasOnlyKeyPackets,info:{type:`video`,width:i,height:a}})}else{let i=await Promise.all(n.map(t=>m(h,t.fullPath??e.fullPath,`video`)));for(let a=0;a<n.length;a++){let o=n[a],s=i[a];if(!s)continue;let c=o.attributes.get(`resolution`)??e.attributes.get(`resolution`),l=null,u=null;if(c){let e=c.match(/^(\d+)x(\d+)$/);e&&(l=Number(e[1]),u=Number(e[2]))}r.push({demuxer:this,backingTrack:null,default:da(o.attributes),autoselect:da(o.attributes)||fa(o.attributes),languageCode:pa(o.attributes.get(`language`)),lineNumber:o.lineNumber,fullPath:o.fullPath??e.fullPath,codec:s.codec,fullCodecString:s.fullCodecString,pairingMask:1n<<BigInt(t),peakBitrate:o.fullPath===null?d:null,averageBitrate:o.fullPath===null?f:null,name:o.attributes.get(`name`),hasOnlyKeyPackets:e.hasOnlyKeyPackets,info:{type:`video`,width:l,height:u}})}}}else if(n===g[0]){let n=a.filter(e=>e.attributes.get(`group-id`)===c&&e.attributes.get(`type`).toLowerCase()===`audio`);if(n.length===0){let n=await m(g,e.fullPath,`audio`);if(n){let i=e.attributes.get(`channels`);r.push({demuxer:this,backingTrack:null,default:!0,autoselect:!0,languageCode:`und`,lineNumber:e.lineNumber,fullPath:e.fullPath,codec:n.codec,fullCodecString:n.fullCodecString,pairingMask:1n<<BigInt(t),peakBitrate:d,averageBitrate:f,name:p,hasOnlyKeyPackets:e.hasOnlyKeyPackets,info:{type:`audio`,numberOfChannels:ma(i)}})}}else{let i=await Promise.all(n.map(t=>m(g,t.fullPath??e.fullPath,`audio`)));for(let a=0;a<n.length;a++){let o=n[a],s=i[a];if(!s)continue;let c=o.attributes.get(`channels`)??e.attributes.get(`channels`);r.push({demuxer:this,backingTrack:null,default:da(o.attributes),autoselect:da(o.attributes)||fa(o.attributes),languageCode:pa(o.attributes.get(`language`)),lineNumber:o.lineNumber,fullPath:o.fullPath??e.fullPath,codec:s.codec,fullCodecString:s.fullCodecString,pairingMask:1n<<BigInt(t),peakBitrate:o.fullPath===null?d:null,averageBitrate:o.fullPath===null?f:null,name:o.attributes.get(`name`),hasOnlyKeyPackets:e.hasOnlyKeyPackets,info:{type:`audio`,numberOfChannels:ma(c)}})}}}return r})),s=[],c=e=>{let t=s.find(t=>t.fullPath===e.fullPath&&t.info.type===e.info.type);t?(t.pairingMask|=e.pairingMask,t.default||=e.default,t.autoselect||=e.autoselect,t.lineNumber=Math.min(t.lineNumber,e.lineNumber),e.peakBitrate!==null&&(t.peakBitrate=Math.max(t.peakBitrate??-1/0,e.peakBitrate)),e.averageBitrate!==null&&(t.averageBitrate=Math.max(t.averageBitrate??-1/0,e.averageBitrate)),t.languageCode===`und`&&(t.languageCode=e.languageCode)):s.push(e)};for(let e of o)for(let t of e)c(t);s.sort((e,t)=>e.lineNumber-t.lineNumber),this.trackBackings=[];for(let e of s)e.info.type===`video`?this.trackBackings.push(new la(e)):this.trackBackings.push(new ua(e));this.internalTracks=s})()}async getTrackBackings(){return await this.readMetadata(),C(this.trackBackings),this.trackBackings}getMediaOffsetForDiscontinuity(e){let t=this.mediaOffsets.get(e);return t||(t=(async()=>{let t=this.getReferenceSegmentedInput(),n=await t.getFirstSegment();for(;n&&n.discontinuityNumber<e;)n=await t.getNextSegment(n,{});if(!n||n.discontinuityNumber!==e)throw Error(`The reference playlist contains no segment in discontinuity ${e}, so the discontinuity can't be synchronized across tracks. If you think this is a bug, please raise an issue and include the playlist.`);let r=t.getInputForSegment(n),i=await t.getRawTimestampOffset(r)??0,a=await Fi(r);if(a===null)throw Error(`The reference playlist's segment contains no media.`);return n.timestamp-(i+a)})(),this.mediaOffsets.set(e,t),t)}getReferenceSegmentedInput(){if(!this.hasMasterPlaylist)return this.segmentedInputs[0];C(this.internalTracks);let e=this.internalTracks.filter(e=>!e.hasOnlyKeyPackets),t=e.length>0?e:this.internalTracks,n=t.filter(e=>e.info.type===`video`),r=n.length>0?n:t,i=pt(r,e=>e.peakBitrate??1/0);return C(i!==-1),this.getSegmentedInputForPath(r[i].fullPath)}getSegmentedInputForPath(e){let t=this.segmentedInputs.find(t=>t.path===e);if(t)return t;let n=null;return this.internalTracks&&(n=this.internalTracks.filter(t=>t.fullPath===e).map(e=>({type:e.info.type}))),t=new oa(this,e,n,null),this.segmentedInputs.push(t),t}async getMetadataTags(){return{}}async getMimeType(){return Di}dispose(){if(this.segmentedInputs){for(let e of this.segmentedInputs)e.dispose();this.segmentedInputs.length=0}}},ca=class{constructor(e){this.internalTrack=e,this.hydrationPromise=null}hydrate(){return this.hydrationPromise??=(async()=>{let e=this.internalTrack.demuxer.getSegmentedInputForPath(this.internalTrack.fullPath),t=null,n=(await e.getTrackBackings()).filter(e=>e.getType()===this.getType());if(n.length===1)t=n[0];else if(this instanceof la){for(let e of n)if(await e.getCodec()===this.getCodec()){t=e;break}}else{C(this instanceof ua);for(let e of n)if(await e.getCodec()===this.getCodec()){t=e;break}}if(!t)throw Error(`Could not find matching track in underlying media data.`);this.internalTrack.backingTrack=t})()}delegate(e){return this.internalTrack.backingTrack?e():this.hydrate().then(e)}getCodec(){throw Error(`Not implemented on base class.`)}getDisposition(){return{...Dt,default:this.internalTrack.autoselect,primary:this.internalTrack.default}}getPairingMask(){return this.internalTrack.pairingMask}getInternalCodecId(){return null}getLanguageCode(){return this.internalTrack.languageCode}getName(){return this.internalTrack.name}getNumber(){C(this.internalTrack.demuxer.internalTracks);let e=this.internalTrack.info.type,t=0;for(let n of this.internalTrack.demuxer.internalTracks)if(n.info.type===e&&t++,n===this.internalTrack)break;return t}getTimeResolution(){return this.delegate(()=>this.internalTrack.backingTrack.getTimeResolution())}isRelativeToUnixEpoch(){return this.delegate(()=>this.internalTrack.backingTrack.isRelativeToUnixEpoch())}getUnixTimeForTimestamp(e){return this.delegate(()=>this.internalTrack.backingTrack.getUnixTimeForTimestamp(e))}getBitrate(){return this.internalTrack.peakBitrate}getAverageBitrate(){return this.internalTrack.averageBitrate}async getDurationFromMetadata(e){return await this.hydrate(),this.internalTrack.backingTrack.getDurationFromMetadata(e)}async getLiveRefreshInterval(){return await this.hydrate(),this.internalTrack.backingTrack.getLiveRefreshInterval()}getHasOnlyKeyPackets(){return this.internalTrack.hasOnlyKeyPackets||null}async getFirstPacket(e){return this.prefetchReferencePlaylist(),await this.hydrate(),this.internalTrack.backingTrack.getFirstPacket(e)}async getPacket(e,t){return this.prefetchReferencePlaylist(),await this.hydrate(),this.internalTrack.backingTrack.getPacket(e,t)}async getKeyPacket(e,t){return this.prefetchReferencePlaylist(),await this.hydrate(),this.internalTrack.backingTrack.getKeyPacket(e,t)}async getNextPacket(e,t){return await this.hydrate(),this.internalTrack.backingTrack.getNextPacket(e,t)}async getNextKeyPacket(e,t){return await this.hydrate(),this.internalTrack.backingTrack.getNextKeyPacket(e,t)}prefetchReferencePlaylist(){this.internalTrack.demuxer.getReferenceSegmentedInput().getFirstSegment().catch(()=>{})}},la=class extends ca{constructor(e){super(e)}get backingVideoTrack(){return this.internalTrack.backingTrack}getType(){return`video`}getCodec(){return this.internalTrack.codec}getCodedWidth(){return this.delegate(()=>this.backingVideoTrack.getCodedWidth())}getCodedHeight(){return this.delegate(()=>this.backingVideoTrack.getCodedHeight())}getSquarePixelWidth(){return this.delegate(()=>this.backingVideoTrack.getSquarePixelWidth())}getSquarePixelHeight(){return this.delegate(()=>this.backingVideoTrack.getSquarePixelHeight())}getMetadataDisplayWidth(){return this.backingVideoTrack?null:this.internalTrack.info.width}getMetadataDisplayHeight(){return this.backingVideoTrack?null:this.internalTrack.info.height}getTransformationMatrix(){return this.delegate(()=>this.backingVideoTrack.getTransformationMatrix())}async getColorSpace(){return await this.hydrate(),this.backingVideoTrack.getColorSpace()}async canBeTransparent(){return await this.hydrate(),this.backingVideoTrack.canBeTransparent()}getMetadataCodecParameterString(){return this.backingVideoTrack?null:this.internalTrack.fullCodecString}async getDecoderConfig(){if(await this.hydrate(),await this.backingVideoTrack.getCodec()!==this.getCodec())throw Error(`The codec in the playlist doesn't match the codec of the media data.`);return this.backingVideoTrack.getDecoderConfig()}},ua=class extends ca{constructor(e){super(e)}get backingAudioTrack(){return this.internalTrack.backingTrack}getType(){return`audio`}getCodec(){return this.internalTrack.codec}getNumberOfChannels(){return this.internalTrack.info.numberOfChannels===null?this.delegate(()=>this.backingAudioTrack.getNumberOfChannels()):this.internalTrack.info.numberOfChannels}getSampleRate(){return this.delegate(()=>this.backingAudioTrack.getSampleRate())}getMetadataCodecParameterString(){return this.backingAudioTrack?null:this.internalTrack.fullCodecString}async getDecoderConfig(){if(await this.hydrate(),await this.backingAudioTrack.getCodec()!==this.getCodec())throw Error(`The codec in the playlist doesn't match the codec of the media data.`);return this.backingAudioTrack.getDecoderConfig()}};const da=e=>{let t=e.get(`default`);if(t===null)return!1;let n=t.toUpperCase();if(n===`YES`)return!0;if(n===`NO`)return!1;throw Error(`Invalid M3U8 file; #EXT-X-MEDIA DEFAULT attribute must be YES or NO, got "${t}".`)},fa=e=>{let t=e.get(`autoselect`);if(t===null)return!1;let n=t.toUpperCase();if(n===`YES`)return!0;if(n===`NO`)return!1;throw Error(`Invalid M3U8 file; #EXT-X-MEDIA AUTOSELECT attribute must be YES or NO, got "${t}".`)},pa=e=>e===null?`und`:e.split(`-`)[0]||`und`,ma=e=>{if(e===null)return null;let[t,n]=e.split(`/`);if(n!==void 0&&n!==`-`)return null;let r=Number(t);return Number.isInteger(r)&&r>0?r:null};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var ha=class{constructor(){this._isIsobmff=!1}},ga=class extends ha{constructor(){super(...arguments),this._isIsobmff=!0}async _findMajorBrand(e){let t=0;for(let n=0;n<10;n++){let n=e._reader.requestSlice(t,8);if(I(n)&&(n=await n),!n)return null;let r=J(n),i=8;if(r===1){let n=e._reader.requestSlice(t+8,8);if(I(n)&&(n=await n),!n)return null;r=Ho(n),i=16}if(r<i)return null;let a=Y(n,4);if(a===`ftyp`||a===`styp`){let n=e._reader.requestSlice(t+i,4);return I(n)&&(n=await n),n?{majorBrand:Y(n,4)}:null}if(a===`moof`||a===`sidx`||a===`moov`||a===`mdat`)return{majorBrand:null};if(a===`emsg`||a===`prft`||a===`free`||a===`skip`||a===`wide`)t+=r;else return null}return null}_createDemuxer(e){return new Tn(e)}get supportsTimestampedMediaData(){return!0}},_a=class extends ga{async _getMatchPosition(e){let t=await this._findMajorBrand(e);return t&&t.majorBrand!==`qt  `?0:null}get name(){return`MP4`}get mimeType(){return`video/mp4`}},va=class extends ga{async _getMatchPosition(e){return(await this._findMajorBrand(e))?.majorBrand===`qt  `?0:null}get name(){return`QuickTime File Format`}get mimeType(){return`video/quicktime`}},ya=class extends ha{async isSupportedEBMLOfDocType(e,t){let n=e._reader.requestSlice(0,16);if(I(n)&&(n=await n),!n)return!1;let r=$n(n);if(r===null||r<1||r>8||V(n,r)!==B.EBML)return!1;let i=ir(n);if(typeof i!=`number`)return!1;let a=e._reader.requestSlice(n.filePos,i);if(I(a)&&(a=await a),!a)return!1;let o=n.filePos;for(;a.filePos<=o+i-2;){let e=ar(a);if(!e)break;let{id:n,size:r}=e,s=a.filePos;if(r===void 0||s+r>o+i||r>8&&n!==B.DocType)return!1;switch(n){case B.EBMLReadVersion:if(V(a,r)!==1)return!1;break;case B.DocType:if(or(a,r)!==t)return!1;break;case B.DocTypeReadVersion:if(V(a,r)>4)return!1}a.filePos=s+r}return!0}async _getMatchPosition(e){return await this.isSupportedEBMLOfDocType(e,`matroska`)?0:null}_createDemuxer(e){return new vr(e)}get name(){return`Matroska`}get mimeType(){return`video/x-matroska`}get supportsTimestampedMediaData(){return!0}},ba=class extends ya{async _getMatchPosition(e){return await this.isSupportedEBMLOfDocType(e,`webm`)?0:null}get name(){return`WebM`}get mimeType(){return`video/webm`}},xa=class extends ha{async _getMatchPosition(e){let t=await Or(e._reader,0),n=await Mr(e._reader,t,4096,null);return n?n.startPos===t?0:n.startPos:null}_createDemuxer(e){return new Pr(e)}get name(){return`MP3`}get mimeType(){return`audio/mpeg`}get supportsTimestampedMediaData(){return!1}},Sa=class extends ha{async _getMatchPosition(e){let t=e._reader.requestSlice(0,12);if(I(t)&&(t=await t),!t)return null;let n=Y(t,4);return n!==`RIFF`&&n!==`RIFX`&&n!==`RF64`?null:(t.skip(4),Y(t,4)===`WAVE`?0:null)}_createDemuxer(e){return new Kr(e)}get name(){return`WAVE`}get mimeType(){return`audio/wav`}get supportsTimestampedMediaData(){return!1}},Ca=class extends ha{async _getMatchPosition(e){let t=e._reader.requestSlice(0,4);return I(t)&&(t=await t),t&&Y(t,4)===`OggS`?0:null}_createDemuxer(e){return new Vr(e)}get name(){return`Ogg`}get mimeType(){return`application/ogg`}get supportsTimestampedMediaData(){return!0}},wa=class extends ha{async _getMatchPosition(e){let t=await Or(e._reader,0),n=e._reader.requestSlice(t,4);return I(n)&&(n=await n),n&&Y(n,4)===`fLaC`?0:null}get name(){return`FLAC`}get mimeType(){return`audio/flac`}get supportsTimestampedMediaData(){return!1}_createDemuxer(e){return new ii(e)}},Ta=class extends ha{async _getMatchPosition(e){let t=await Or(e._reader,0),n=await Jo(e._reader,t,4096,null);return n?n.startPos===t?0:n.startPos:null}_createDemuxer(e){return new Xr(e)}get name(){return`ADTS`}get mimeType(){return`audio/aac`}get supportsTimestampedMediaData(){return!1}},Ea=class extends ha{async _getMatchPosition(e){let t=e._reader.requestSliceRange(0,ui,di);if(I(t)&&(t=await t),!t)return null;let n=fi(G(t,t.length));return n&&n.dataStartPos}_createDemuxer(e){return new yi(e)}get name(){return`MPEG Transport Stream`}get mimeType(){return`video/MP2T`}get supportsTimestampedMediaData(){return!0}},Da=class extends ha{async _getMatchPosition(e){let t=e._reader.requestSlice(0,7);if(I(t)&&(t=await t),!t||Y(t,7)!==`#EXTM3U`)return null;if(!(e._rootSource instanceof Wi))throw TypeError("HLS inputs require `InputOptions.source` to be a PathedSource or a ref to one.");return e._rootSource._usedForHls=!0,0}_createDemuxer(e){return new sa(e)}get name(){return`HTTP Live Streaming (HLS)`}get mimeType(){return Di}get supportsTimestampedMediaData(){return!0}};const Oa=[/* @__PURE__ */ new Da,/* @__PURE__ */ new _a,/* @__PURE__ */ new va,/* @__PURE__ */ new ya,/* @__PURE__ */ new ba,/* @__PURE__ */ new Sa,/* @__PURE__ */ new Ca,/* @__PURE__ */ new wa,/* @__PURE__ */ new xa,/* @__PURE__ */ new Ta,/* @__PURE__ */ new Ea],ka=(e,t)=>{if(!e||typeof e!=`object`)throw TypeError(`${t}, when provided, must be an object.`);if(e.isobmff!==void 0){if(!e.isobmff||typeof e.isobmff!=`object`)throw TypeError(`${t}.isobmff, when provided, must be an object.`);if(e.isobmff.resolveKeyId!==void 0&&typeof e.isobmff.resolveKeyId!=`function`)throw TypeError(`${t}.isobmff.resolveKeyId, when provided, must be a function.`)}if(e.hls!==void 0){if(!e.hls||typeof e.hls!=`object`)throw TypeError(`${t}.hls, when provided, must be an object.`);if(e.hls.offsetTimestampsByDateTime!==void 0&&typeof e.hls.offsetTimestampsByDateTime!=`boolean`)throw TypeError(`${t}.hls.offsetTimestampsByDateTime, when provided, must be a boolean.`)}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var Aa=function(e,t,n){if(t!=null){if(typeof t!=`object`&&typeof t!=`function`)throw TypeError(`Object expected.`);var r,i;if(n){if(!Symbol.asyncDispose)throw TypeError(`Symbol.asyncDispose is not defined.`);r=t[Symbol.asyncDispose]}if(r===void 0){if(!Symbol.dispose)throw TypeError(`Symbol.dispose is not defined.`);r=t[Symbol.dispose],n&&(i=r)}if(typeof r!=`function`)throw TypeError(`Object not disposable.`);i&&(r=function(){try{i.call(this)}catch(e){return Promise.reject(e)}}),e.stack.push({value:t,dispose:r,async:n})}else n&&e.stack.push({async:!0});return t},ja=(function(e){return function(t){function n(n){t.error=t.hasError?new e(n,t.error,`An error was suppressed during disposal.`):n,t.hasError=!0}var r,i=0;function a(){for(;r=t.stack.pop();)try{if(!r.async&&i===1)return i=0,t.stack.push(r),Promise.resolve().then(a);if(r.dispose){var e=r.dispose.call(r.value);if(r.async)return i|=2,Promise.resolve(e).then(a,function(e){return n(e),a()})}else i|=1}catch(e){n(e)}if(i===1)return t.hasError?Promise.reject(t.error):Promise.resolve();if(t.hasError)throw t.error}return a()}})(typeof SuppressedError==`function`?SuppressedError:function(e,t,n){var r=Error(n);return r.name=`SuppressedError`,r.error=e,r.suppressed=t,r});ct();let Ma=-1/0,Na=-1/0,Pa=null;typeof FinalizationRegistry<`u`&&(Pa=new FinalizationRegistry(e=>{let t=performance.now();e.type===`video`?(t-Ma>=1e3&&(L._error(`A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them.`),Ma=t),typeof VideoFrame<`u`&&e.data instanceof VideoFrame&&e.data.close()):(t-Na>=1e3&&(L._error(`An AudioSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your AudioSamples as soon as you're done using them.`),Na=t),typeof AudioData<`u`&&e.data instanceof AudioData&&e.data.close())}));var Fa=class{constructor(){this._referenceCount=0,this._lastAllocationBuffer=null}};const Ia=[`I420`,`I420P10`,`I420P12`,`I420A`,`I420AP10`,`I420AP12`,`I422`,`I422P10`,`I422P12`,`I422A`,`I422AP10`,`I422AP12`,`I444`,`I444P10`,`I444P12`,`I444A`,`I444AP10`,`I444AP12`,`NV12`,`RGBA`,`RGBX`,`BGRA`,`BGRX`],La=new Set(Ia);var Ra=class e{get codedWidth(){return this.visibleRect.width}get codedHeight(){return this.visibleRect.height}get displayWidth(){return this.rotation%180==0?this.squarePixelWidth:this.squarePixelHeight}get displayHeight(){return this.rotation%180==0?this.squarePixelHeight:this.squarePixelWidth}get microsecondTimestamp(){return Math.trunc(Ke*this.timestamp)}get microsecondDuration(){return Math.trunc(Ke*this.duration)}get hasAlpha(){return this.format&&this.format.includes(`A`)}constructor(t,n){if(this._closed=!1,t instanceof ArrayBuffer||typeof SharedArrayBuffer<`u`&&t instanceof SharedArrayBuffer||ArrayBuffer.isView(t)){if(!n||typeof n!=`object`)throw TypeError(`init must be an object.`);if(n.format===void 0||!La.has(n.format))throw TypeError(`init.format must be one of: `+Ia.join(`, `));if(!Number.isInteger(n.codedWidth)||n.codedWidth<=0)throw TypeError(`init.codedWidth must be a positive integer.`);if(!Number.isInteger(n.codedHeight)||n.codedHeight<=0)throw TypeError(`init.codedHeight must be a positive integer.`);if(n.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw TypeError(`init.rotation, when provided, must be 0, 90, 180, or 270.`);if(n.flip!==void 0&&typeof n.flip!=`boolean`)throw TypeError(`init.flip, when provided, must be a boolean.`);if(!Number.isFinite(n.timestamp))throw TypeError(`init.timestamp must be a number.`);if(n.duration!==void 0&&(!Number.isFinite(n.duration)||n.duration<0))throw TypeError(`init.duration, when provided, must be a non-negative number.`);if(n.layout!==void 0){if(!Array.isArray(n.layout))throw TypeError(`init.layout, when provided, must be an array.`);for(let e of n.layout){if(!e||typeof e!=`object`||Array.isArray(e))throw TypeError(`Each entry in init.layout must be an object.`);if(!Number.isInteger(e.offset)||e.offset<0)throw TypeError(`plane.offset must be a non-negative integer.`);if(!Number.isInteger(e.stride)||e.stride<0)throw TypeError(`plane.stride must be a non-negative integer.`)}let e=Xa(n.format).length;if(n.layout.length!==e)throw TypeError(`init.layout must have ${e} entries for format ${n.format}.`)}if(n.visibleRect!==void 0&&qa(n.visibleRect),n.displayWidth!==void 0&&(!Number.isInteger(n.displayWidth)||n.displayWidth<=0))throw TypeError(`init.displayWidth, when provided, must be a positive integer.`);if(n.displayHeight!==void 0&&(!Number.isInteger(n.displayHeight)||n.displayHeight<=0))throw TypeError(`init.displayHeight, when provided, must be a positive integer.`);if(n.displayWidth!==void 0!=(n.displayHeight!==void 0))throw TypeError(`init.displayWidth and init.displayHeight must be either both provided or both omitted.`);this.format=n.format,this.rotation=n.rotation??0,this.flip=n.flip??!1,this.timestamp=n.timestamp,this.duration=n.duration??0;let e=n.layout??Ya(n.format,n.codedWidth,n.codedHeight),r=n.colorSpace??null;r===null&&(r=this.format===`RGBA`||this.format===`RGBX`||this.format===`BGRA`||this.format===`BGRX`?{primaries:`bt709`,transfer:`iec61966-2-1`,matrix:`rgb`,fullRange:!0}:{primaries:`bt709`,transfer:`bt709`,matrix:`bt709`,fullRange:!1}),this.visibleRect={left:n.visibleRect?.left??0,top:n.visibleRect?.top??0,width:n.visibleRect?.width??n.codedWidth,height:n.visibleRect?.height??n.codedHeight},n.displayWidth===void 0?(this.squarePixelWidth=this.visibleRect.width,this.squarePixelHeight=this.visibleRect.height):(this.squarePixelWidth=this.rotation%180==0?n.displayWidth:n.displayHeight,this.squarePixelHeight=this.rotation%180==0?n.displayHeight:n.displayWidth),this._data=n._doNotCopy?j(t):j(t).slice(),this._layout=e,this.colorSpace=new Ua(r)}else if(typeof VideoFrame<`u`&&t instanceof VideoFrame){if(t.codedWidth===0)throw TypeError(`data must not be a closed VideoFrame.`);if(n?.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw TypeError(`init.rotation, when provided, must be 0, 90, 180, or 270.`);if(n?.flip!==void 0&&typeof n.flip!=`boolean`)throw TypeError(`init.flip, when provided, must be a boolean.`);if(n?.timestamp!==void 0&&!Number.isFinite(n?.timestamp))throw TypeError(`init.timestamp, when provided, must be a number.`);if(n?.duration!==void 0&&(!Number.isFinite(n.duration)||n.duration<0))throw TypeError(`init.duration, when provided, must be a non-negative number.`);n?.visibleRect!==void 0&&qa(n.visibleRect),this._data=t,this._layout=null,this.format=t.format,this.visibleRect={left:t.visibleRect?.x??0,top:t.visibleRect?.y??0,width:t.visibleRect?.width??t.codedWidth,height:t.visibleRect?.height??t.codedHeight},this.rotation=n?.rotation??0,this.flip=n?.flip??!1,this.squarePixelWidth=t.displayWidth,this.squarePixelHeight=t.displayHeight,this.timestamp=n?.timestamp??t.timestamp/1e6,this.duration=n?.duration??(t.duration??0)/1e6;let{primaries:e,transfer:r,matrix:i,fullRange:a}=t.colorSpace;this.colorSpace=new Ua({primaries:e!==null&&e in fe?e:null,transfer:r!==null&&r in me?r:null,matrix:i!==null&&i in ge?i:null,fullRange:a})}else if(typeof HTMLImageElement<`u`&&t instanceof HTMLImageElement||typeof SVGImageElement<`u`&&t instanceof SVGImageElement||typeof ImageBitmap<`u`&&t instanceof ImageBitmap||typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement||typeof HTMLCanvasElement<`u`&&t instanceof HTMLCanvasElement||typeof OffscreenCanvas<`u`&&t instanceof OffscreenCanvas){if(!n||typeof n!=`object`)throw TypeError(`init must be an object.`);if(n.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw TypeError(`init.rotation, when provided, must be 0, 90, 180, or 270.`);if(n.flip!==void 0&&typeof n.flip!=`boolean`)throw TypeError(`init.flip, when provided, must be a boolean.`);if(!Number.isFinite(n.timestamp))throw TypeError(`init.timestamp must be a number.`);if(n.duration!==void 0&&(!Number.isFinite(n.duration)||n.duration<0))throw TypeError(`init.duration, when provided, must be a non-negative number.`);if(n.visibleRect!==void 0&&qa(n.visibleRect),typeof VideoFrame<`u`)return new e(new VideoFrame(t,{timestamp:Math.trunc(n.timestamp*Ke),duration:Math.trunc((n.duration??0)*Ke)||void 0,visibleRect:n.visibleRect&&{x:n.visibleRect.left,y:n.visibleRect.top,width:n.visibleRect.width,height:n.visibleRect.height}}),n);let r=0,i=0;if(`naturalWidth`in t?(r=t.naturalWidth,i=t.naturalHeight):`videoWidth`in t?(r=t.videoWidth,i=t.videoHeight):`width`in t&&(r=Number(t.width),i=Number(t.height)),!r||!i)throw TypeError(`Could not determine dimensions.`);let a=n.visibleRect??{left:0,top:0,width:r,height:i},o=new OffscreenCanvas(a.width,a.height),s=o.getContext(`2d`,{alpha:Ze(),willReadFrequently:!0});if(!s)throw Error(`OffscreenCanvas must have support for the '2d' context in order to create a VideoSample from this data.`);s.drawImage(t,-a.left,-a.top),this._data=o,this._layout=null,this.format=`RGBX`,this.visibleRect={left:0,top:0,width:a.width,height:a.height},this.squarePixelWidth=a.width,this.squarePixelHeight=a.height,this.rotation=n.rotation??0,this.flip=n.flip??!1,this.timestamp=n.timestamp,this.duration=n.duration??0,this.colorSpace=new Ua({matrix:`rgb`,primaries:`bt709`,transfer:`iec61966-2-1`,fullRange:!0})}else if(t instanceof Fa){if(!n||typeof n!=`object`)throw TypeError(`init must be an object.`);if(n.rotation!==void 0&&![0,90,180,270].includes(n.rotation))throw TypeError(`init.rotation, when provided, must be 0, 90, 180, or 270.`);if(n.flip!==void 0&&typeof n.flip!=`boolean`)throw TypeError(`init.flip, when provided, must be a boolean.`);if(!Number.isFinite(n.timestamp))throw TypeError(`init.timestamp must be a number.`);if(n.duration!==void 0&&(!Number.isFinite(n.duration)||n.duration<0))throw TypeError(`init.duration, when provided, must be a non-negative number.`);if(this.format=t.getFormat(),this.format!==null&&!Ia.includes(this.format))throw TypeError(`getFormat() must return a VideoSamplePixelFormat or null.`);if(this.visibleRect={left:0,top:0,width:t.getCodedWidth(),height:t.getCodedHeight()},!Number.isInteger(this.visibleRect.width)||this.visibleRect.width<=0)throw TypeError(`getCodedWidth() must return a positive integer.`);if(!Number.isInteger(this.visibleRect.height)||this.visibleRect.height<=0)throw TypeError(`getCodedHeight() must return a positive integer.`);if(this.squarePixelWidth=t.getSquarePixelWidth(),!Number.isInteger(this.squarePixelWidth)||this.squarePixelWidth<=0)throw TypeError(`getSquarePixelWidth() must return a positive integer.`);if(this.squarePixelHeight=t.getSquarePixelHeight(),!Number.isInteger(this.squarePixelHeight)||this.squarePixelHeight<=0)throw TypeError(`getSquarePixelHeight() must return a positive integer.`);this.rotation=n.rotation??0,this.flip=n.flip??!1,this.timestamp=n.timestamp,this.duration=n.duration??0,this.colorSpace=t.getColorSpace(),this._data=t,t._referenceCount++}else throw TypeError(`Invalid data type: Must be a BufferSource, CanvasImageSource, or VideoSampleResource.`);this.encodeOptions=n?.encodeOptions??{},this.pixelAspectRatio=mt({num:this.squarePixelWidth*this.codedHeight,den:this.squarePixelHeight*this.codedWidth}),Pa?.register(this,{type:`video`,data:this._data},this)}clone(){if(this._closed)throw Error(`VideoSample is closed.`);return C(this._data!==null),this._data instanceof Fa?new e(this._data,{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):Wa(this._data)?new e(this._data.clone(),{timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip,encodeOptions:this.encodeOptions}):this._data instanceof Uint8Array?(C(this._layout),new e(this._data,{format:this.format,layout:this._layout,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions,_doNotCopy:!0})):new e(this._data,{format:this.format,codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.timestamp,duration:this.duration,colorSpace:this.colorSpace,rotation:this.rotation,flip:this.flip,visibleRect:this.visibleRect,displayWidth:this.displayWidth,displayHeight:this.displayHeight,encodeOptions:this.encodeOptions})}close(){this._closed||=(Pa?.unregister(this),this._data instanceof Fa?(this._data._referenceCount--,this._data._referenceCount===0&&this._data.close()):Wa(this._data)?this._data.close():this._data=null,!0)}allocationSize(e={}){if(Ja(e),this._closed)throw Error(`VideoSample is closed.`);if((e.format??this.format)==null)throw Error(`Cannot get allocation size when format is null.`);return Wa(this._data)?this._data.allocationSize(e):Za(this,e).allocationSize}async copyTo(t,n={}){if(!be(t))throw TypeError(`destination must be an ArrayBuffer or an ArrayBuffer view.`);if(Ja(n),this._closed)throw Error(`VideoSample is closed.`);if((n.format??this.format)==null)throw Error(`Cannot copy video sample data when format is null.`);if(C(this._data!==null),Wa(this._data))return this._data.copyTo(t,n);if(n.format&&![`RGBA`,`RGBX`,`BGRA`,`BGRX`].includes(this.format)&&[`RGBA`,`RGBX`,`BGRA`,`BGRX`].includes(n.format)){if(this._data instanceof Fa){let r={stack:[],error:void 0,hasError:!1};try{let i=Aa(r,await this._data.toRgbSample({timestamp:this.timestamp,duration:this.duration,rotation:this.rotation,flip:this.flip},n.colorSpace??`srgb`),!1);if(!(i instanceof e))throw TypeError(`toRgbSample() must return a VideoSample.`);if(![`RGBA`,`RGBX`,`BGRA`,`BGRX`].includes(i.format))throw Error(`Sample returned by toRgbSample was expected to have an RGB format, got '${i.format}' instead.`);return await i.copyTo(t,n)}catch(e){r.error=e,r.hasError=!0}finally{ja(r)}}else{if(typeof VideoFrame>`u`)throw Error(`For this sample, converting from a non-RGB to an RGB format requires VideoFrame to be defined.`);let e=this.toVideoFrame();try{return await e.copyTo(t,n)}finally{e.close()}}}let r=Za(this,n);C(this.format);let i=j(t);if(i.byteLength<r.allocationSize)throw TypeError(`Destination buffer too small. Required: ${r.allocationSize}, Available: ${i.byteLength}`);let a=Xa(this.format),o;if(this._data instanceof Fa){let e=this._data.getDataPlanes();if(I(e)&&(e=await e),!Array.isArray(e)||e.some(e=>!(e.data instanceof Uint8Array)||!Number.isInteger(e.stride)||e.stride<0))throw TypeError(`getDataPlanes() must return an array of objects with a Uint8Array "data" property and a non-negative integer "stride" property.`);o=e}else if(this._data instanceof Uint8Array)C(this._layout),C(this._layout.length===a.length),o=this._layout.map((e,t)=>{let n=Math.ceil((this.visibleRect.top+this.visibleRect.height)/a[t].heightDivisor);return{data:this._data.subarray(e.offset,e.offset+e.stride*n),stride:e.stride}});else{let e=this._data.getContext(`2d`);C(e);let t=e.getImageData(0,0,this.codedWidth,this.codedHeight);o=[{data:j(t.data),stride:4*this.codedWidth}]}let s=[],c=a.length;for(let e=0;e<c;e++){let t=r.computedLayouts[e],n=o[e].stride,a=o[e].data,c=t.sourceTop*n;c+=t.sourceLeftBytes;let l=t.destinationOffset,u=t.sourceWidthBytes,d={offset:l,stride:t.destinationStride};for(let e=0;e<t.sourceHeight;e++){if(c+u>a.byteLength)throw Error(`Source buffer OOB read.`);if(l+u>i.byteLength)throw Error(`Destination buffer OOB write.`);let e=a.subarray(c,c+u);i.set(e,l),c+=n,l+=t.destinationStride}s.push(d)}if(n.format!==void 0){let e=this.format.startsWith(`RGB`)!==n.format.startsWith(`RGB`),t=this.format.includes(`X`)&&n.format.includes(`A`);if(e||t){let n=r.computedLayouts[0];for(let r=0;r<n.sourceHeight;r++){let a=n.destinationOffset+r*n.destinationStride,o=a+n.sourceWidthBytes;for(let n=a;n<o;n+=4){if(e){let e=i[n],t=i[n+2];i[n]=t,i[n+2]=e}t&&(i[n+3]=255)}}}}return s}toVideoFrame(){if(this._closed)throw Error(`VideoSample is closed.`);C(this._data!==null);let e=this.colorSpace.primaries!==null||this.colorSpace.transfer!==null||this.colorSpace.matrix!==null||this.colorSpace.fullRange!==null;if(this._data instanceof Fa){if(this.format===null)throw Error(`Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.`);let t=this._data.getDataPlanes();if(I(t))throw Error(`Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.`);let n=t.reduce((e,t)=>e+t.data.byteLength,0),r=new Uint8Array(n),i=0,a=[];for(let e of t)r.set(e.data,i),a.push(i),i+=e.data.byteLength;return new VideoFrame(r,{format:this.format,layout:t.map((e,t)=>({offset:a[t],stride:e.stride})),codedWidth:this.codedWidth,codedHeight:this.codedHeight,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:this.visibleRect,displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})}return Wa(this._data)?new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0}):this._data instanceof Uint8Array?(C(this._layout),new VideoFrame(this._data,{format:this.format,codedWidth:this.visibleRect.left+this.visibleRect.width,codedHeight:this.visibleRect.top+this.visibleRect.height,layout:this._layout,timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0,colorSpace:e?this.colorSpace:void 0,visibleRect:{x:this.visibleRect.left,y:this.visibleRect.top,width:this.visibleRect.width,height:this.visibleRect.height},displayWidth:this.squarePixelWidth,displayHeight:this.squarePixelHeight})):new VideoFrame(this._data,{timestamp:this.microsecondTimestamp,duration:this.microsecondDuration||void 0})}draw(e,t,n,r,i,a,o,s,c){let l=0,u=0,d=this.displayWidth,f=this.displayHeight,p=0,m=0,h=this.displayWidth,g=this.displayHeight;if(a===void 0?(p=t,m=n,r!==void 0&&(h=r,g=i)):(l=t,u=n,d=r,f=i,p=a,m=o,s===void 0?(h=d,g=f):(h=s,g=c)),!(typeof CanvasRenderingContext2D<`u`&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<`u`&&e instanceof OffscreenCanvasRenderingContext2D))throw TypeError(`context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.`);if(!Number.isFinite(l))throw TypeError(`sx must be a number.`);if(!Number.isFinite(u))throw TypeError(`sy must be a number.`);if(!Number.isFinite(d)||d<0)throw TypeError(`sWidth must be a non-negative number.`);if(!Number.isFinite(f)||f<0)throw TypeError(`sHeight must be a non-negative number.`);if(!Number.isFinite(p))throw TypeError(`dx must be a number.`);if(!Number.isFinite(m))throw TypeError(`dy must be a number.`);if(!Number.isFinite(h)||h<0)throw TypeError(`dWidth must be a non-negative number.`);if(!Number.isFinite(g)||g<0)throw TypeError(`dHeight must be a non-negative number.`);if(this._closed)throw Error(`VideoSample is closed.`);({sx:l,sy:u,sWidth:d,sHeight:f}=this._unmapSourceRegion(l,u,d,f,this.rotation,this.flip));let _=this.toCanvasImageSource();e.save();let v=p+h/2,y=m+g/2;e.translate(v,y),this.flip&&e.scale(-1,1),e.rotate(this.rotation*Math.PI/180);let b=this.rotation%180==0?1:h/g;e.scale(1/b,b),e.drawImage(_,l,u,d,f,-h/2,-g/2,h,g),e.restore()}drawWithFit(e,t){if(!(typeof CanvasRenderingContext2D<`u`&&e instanceof CanvasRenderingContext2D||typeof OffscreenCanvasRenderingContext2D<`u`&&e instanceof OffscreenCanvasRenderingContext2D))throw TypeError(`context must be a CanvasRenderingContext2D or OffscreenCanvasRenderingContext2D.`);if(!t||typeof t!=`object`)throw TypeError(`options must be an object.`);if(![`fill`,`contain`,`cover`].includes(t.fit))throw TypeError(`options.fit must be 'fill', 'contain', or 'cover'.`);if(t.rotation!==void 0&&![0,90,180,270].includes(t.rotation))throw TypeError(`options.rotation, when provided, must be 0, 90, 180, or 270.`);if(t.flip!==void 0&&typeof t.flip!=`boolean`)throw TypeError(`options.flip, when provided, must be a boolean.`);t.crop!==void 0&&Ka(t.crop,`options.`);let n=e.canvas.width,r=e.canvas.height,i=t.rotation??this.rotation,a=t.flip??this.flip,[o,s]=i%180==0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],c=t.crop;c&&=Ga(c,o,s);let l,u,d,f,{sx:p,sy:m,sWidth:h,sHeight:g}=this._unmapSourceRegion(c?.left??0,c?.top??0,c?.width??o,c?.height??s,i,a);if(t.fit===`fill`)l=0,u=0,d=n,f=r;else{let[e,i]=c?[c.width,c.height]:[o,s],a=t.fit===`contain`?Math.min(n/e,r/i):Math.max(n/e,r/i);d=e*a,f=i*a,l=(n-d)/2,u=(r-f)/2}let _=this.toCanvasImageSource();e.save();let v=i%180==0?1:d/f;e.translate(n/2,r/2),a&&e.scale(-1,1),e.rotate(i*Math.PI/180),e.scale(1/v,v),e.translate(-n/2,-r/2),e.drawImage(_,p,m,h,g,l,u,d,f),e.restore()}_unmapSourceRegion(e,t,n,r,i,a){return a&&(e=(i%180==0?this.squarePixelWidth:this.squarePixelHeight)-e-n),i===90?[e,t,n,r]=[t,this.squarePixelHeight-e-n,r,n]:i===180?[e,t]=[this.squarePixelWidth-e-n,this.squarePixelHeight-t-r]:i===270&&([e,t,n,r]=[this.squarePixelWidth-t-r,e,r,n]),{sx:e,sy:t,sWidth:n,sHeight:r}}_drawWithFitAndMipmapping(e,t,n){let r=e.width,i=e.height,[a,o]=n.rotation%180==0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],s=n.crop?n.crop.width:a,c=n.crop?n.crop.height:o,l=0;2*r<s&&2*i<c&&(l=Math.floor(Math.log2(Math.min(s/r,c/i))));let u=r*2**l,d=i*2**l,{canvas:f,context:p,isNew:m}=l>0?Ha(u,d):{canvas:e,context:t,isNew:n.targetIsFresh};p.imageSmoothingQuality=`high`,n.fillBlack?(p.fillStyle=`black`,p.fillRect(0,0,u,d)):m||p.clearRect(0,0,u,d),this.drawWithFit(p,{fit:n.fit,rotation:n.rotation,flip:n.flip,crop:n.crop}),p.globalCompositeOperation=`copy`;for(let e=l;e>1;e--){let t=r*2**e,n=i*2**e;p.drawImage(f,0,0,t,n,0,0,t/2,n/2)}p.globalCompositeOperation=`source-over`,l>0&&(t.imageSmoothingQuality=`high`,t.globalCompositeOperation=`copy`,t.drawImage(f,0,0,2*r,2*i,0,0,r,i),t.globalCompositeOperation=`source-over`)}toCanvasImageSource(){if(this._closed)throw Error(`VideoSample is closed.`);if(C(this._data!==null),this._data instanceof Fa||this._data instanceof Uint8Array){let e=this.toVideoFrame();return queueMicrotask(()=>e.close()),e}return this._data}async transform(t){if(!t||typeof t!=`object`)throw TypeError(`options must be an object.`);if(t.width!==void 0&&(!Number.isInteger(t.width)||t.width<=0))throw TypeError(`options.width, when provided, must be a positive integer.`);if(t.height!==void 0&&(!Number.isInteger(t.height)||t.height<=0))throw TypeError(`options.height, when provided, must be a positive integer.`);if(t.roundDimensionsTo!==void 0&&(!Number.isInteger(t.roundDimensionsTo)||t.roundDimensionsTo<=0))throw TypeError(`options.roundDimensionsTo, when provided, must be a positive integer.`);if(t.fit!==void 0&&![`fill`,`contain`,`cover`].includes(t.fit))throw TypeError(`options.fit, when provided, must be one of "fill", "contain", or "cover".`);if(t.width!==void 0&&t.height!==void 0&&t.fit===void 0)throw TypeError(`When both options.width and options.height are provided, options.fit must also be provided.`);if(t.rotate!==void 0&&![0,90,180,270].includes(t.rotate))throw TypeError(`options.rotate, when provided, must be 0, 90, 180 or 270.`);if(t.flip!==void 0&&typeof t.flip!=`boolean`)throw TypeError(`options.flip, when provided, must be a boolean.`);if(t.crop!==void 0&&Ka(t.crop,`options.`),t.alpha!==void 0&&![`keep`,`discard`].includes(t.alpha))throw TypeError(`options.alpha, when provided, must be 'keep' or 'discard'.`);let{rotation:n,flip:r}=se(this.rotation,this.flip,t.rotate??0,t.flip??!1),[i,a]=n%180==0?[this.squarePixelWidth,this.squarePixelHeight]:[this.squarePixelHeight,this.squarePixelWidth],o=t.crop;o&&=Ga(o,i,a);let s=o?o.width:i,c=o?o.height:a,l=s/c,u,d;t.width!==void 0&&t.height===void 0?(u=t.width,d=u/l):t.width===void 0&&t.height!==void 0?(d=t.height,u=d*l):t.width!==void 0&&t.height!==void 0?(u=t.width,d=t.height):(u=s,d=c),u=ze(u,t.roundDimensionsTo??1),d=ze(d,t.roundDimensionsTo??1);let f={width:u,height:d,fit:t.fit??`fill`,rotation:n,flip:r,crop:o??{left:0,top:0,width:i,height:a},alpha:t.alpha??`keep`};for(let e of za){let t=e(this,f);if(I(t)&&(t=await t),t!==null)return t}let{canvas:p,context:m,isNew:h}=Ha(f.width,f.height);return this._drawWithFitAndMipmapping(p,m,{fit:f.fit,rotation:f.rotation,flip:f.flip,crop:f.crop,targetIsFresh:h,fillBlack:f.alpha===`discard`}),new e(p,{timestamp:this.timestamp,duration:this.duration,rotation:0,flip:!1,encodeOptions:this.encodeOptions})}setRotation(e){if(![0,90,180,270].includes(e))throw TypeError(`newRotation must be 0, 90, 180, or 270.`);this.rotation=e}setFlip(e){if(typeof e!=`boolean`)throw TypeError(`newFlip must be a boolean.`);this.flip=e}setTimestamp(e){if(!Number.isFinite(e))throw TypeError(`newTimestamp must be a number.`);this.timestamp=e}setDuration(e){if(!Number.isFinite(e)||e<0)throw TypeError(`newDuration must be a non-negative number.`);this.duration=e}setEncodeOptions(e){if(!e||typeof e!=`object`)throw TypeError(`newEncodeOptions must be an object.`);this.encodeOptions=e}[Symbol.dispose](){this.close()}};const za=[],Ba=[];let Va=0;const Ha=(e,t)=>{for(let n of Ba)if(n.canvas.width===e&&n.canvas.height===t)return n.age=Va++,{canvas:n.canvas,context:n.context,isNew:!1};let n;if(typeof OffscreenCanvas<`u`)n=new OffscreenCanvas(e,t);else{if(typeof window>`u`||typeof document>`u`)throw Error(`Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideoSampleTransformer().`);n=document.createElement(`canvas`),n.width=e,n.height=t}let r=n.getContext(`2d`,{alpha:!0,willReadFrequently:!1});if(!r)throw Error(`The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.`);return Ba.length>=3&&Ba.splice(pt(Ba,e=>e.age),1),Ba.push({canvas:n,context:r,age:Va++}),{canvas:n,context:r,isNew:!0}};var Ua=class{constructor(e){if(e!==void 0){if(!e||typeof e!=`object`)throw TypeError(`init.colorSpace, when provided, must be an object.`);let t=Object.keys(fe);if(e.primaries!=null&&!t.includes(e.primaries))throw TypeError(`init.colorSpace.primaries, when provided, must be one of ${t.join(`, `)}.`);let n=Object.keys(me);if(e.transfer!=null&&!n.includes(e.transfer))throw TypeError(`init.colorSpace.transfer, when provided, must be one of ${n.join(`, `)}.`);let r=Object.keys(ge);if(e.matrix!=null&&!r.includes(e.matrix))throw TypeError(`init.colorSpace.matrix, when provided, must be one of ${r.join(`, `)}.`);if(e.fullRange!=null&&typeof e.fullRange!=`boolean`)throw TypeError(`init.colorSpace.fullRange, when provided, must be a boolean.`)}this.primaries=e?.primaries??null,this.transfer=e?.transfer??null,this.matrix=e?.matrix??null,this.fullRange=e?.fullRange??null}toJSON(){return{primaries:this.primaries,transfer:this.transfer,matrix:this.matrix,fullRange:this.fullRange}}};const Wa=e=>typeof VideoFrame<`u`&&e instanceof VideoFrame,Ga=(e,t,n)=>{let r=Math.min(e.left,t),i=Math.min(e.top,n),a=Math.min(e.width,t-r),o=Math.min(e.height,n-i);return C(a>=0),C(o>=0),{left:r,top:i,width:a,height:o}},Ka=(e,t)=>{if(!e||typeof e!=`object`)throw TypeError(t+`crop, when provided, must be an object.`);if(!Number.isInteger(e.left)||e.left<0)throw TypeError(t+`crop.left must be a non-negative integer.`);if(!Number.isInteger(e.top)||e.top<0)throw TypeError(t+`crop.top must be a non-negative integer.`);if(!Number.isInteger(e.width)||e.width<0)throw TypeError(t+`crop.width must be a non-negative integer.`);if(!Number.isInteger(e.height)||e.height<0)throw TypeError(t+`crop.height must be a non-negative integer.`)},qa=e=>{if(ht(e,`init.visibleRect`),e.width===0||e.height===0)throw TypeError(`init.visibleRect must not be empty.`)},Ja=e=>{if(!e||typeof e!=`object`)throw TypeError(`options must be an object.`);if(e.colorSpace!==void 0&&![`display-p3`,`srgb`].includes(e.colorSpace))throw TypeError(`options.colorSpace, when provided, must be 'display-p3' or 'srgb'.`);if(e.format!==void 0&&typeof e.format!=`string`)throw TypeError(`options.format, when provided, must be a string.`);if(e.layout!==void 0){if(!Array.isArray(e.layout))throw TypeError(`options.layout, when provided, must be an array.`);for(let t of e.layout){if(!t||typeof t!=`object`)throw TypeError(`Each entry in options.layout must be an object.`);if(!Number.isInteger(t.offset)||t.offset<0)throw TypeError(`plane.offset must be a non-negative integer.`);if(!Number.isInteger(t.stride)||t.stride<0)throw TypeError(`plane.stride must be a non-negative integer.`)}}if(e.rect!==void 0){if(!e.rect||typeof e.rect!=`object`)throw TypeError(`options.rect, when provided, must be an object.`);if(e.rect.x!==void 0&&(!Number.isInteger(e.rect.x)||e.rect.x<0))throw TypeError(`options.rect.x, when provided, must be a non-negative integer.`);if(e.rect.y!==void 0&&(!Number.isInteger(e.rect.y)||e.rect.y<0))throw TypeError(`options.rect.y, when provided, must be a non-negative integer.`);if(e.rect.width!==void 0&&(!Number.isInteger(e.rect.width)||e.rect.width<0))throw TypeError(`options.rect.width, when provided, must be a non-negative integer.`);if(e.rect.height!==void 0&&(!Number.isInteger(e.rect.height)||e.rect.height<0))throw TypeError(`options.rect.height, when provided, must be a non-negative integer.`)}},Ya=(e,t,n)=>{let r=Xa(e),i=[],a=0;for(let e of r){let r=Math.ceil(t/e.widthDivisor),o=Math.ceil(n/e.heightDivisor),s=r*e.sampleBytes,c=s*o;i.push({offset:a,stride:s}),a+=c}return i},Xa=e=>{let t=(e,t,n,r,i)=>{let a=[{sampleBytes:e,widthDivisor:1,heightDivisor:1},{sampleBytes:t,widthDivisor:n,heightDivisor:r},{sampleBytes:t,widthDivisor:n,heightDivisor:r}];return i&&a.push({sampleBytes:e,widthDivisor:1,heightDivisor:1}),a};switch(e){case`I420`:return t(1,1,2,2,!1);case`I420P10`:case`I420P12`:return t(2,2,2,2,!1);case`I420A`:return t(1,1,2,2,!0);case`I420AP10`:case`I420AP12`:return t(2,2,2,2,!0);case`I422`:return t(1,1,2,1,!1);case`I422P10`:case`I422P12`:return t(2,2,2,1,!1);case`I422A`:return t(1,1,2,1,!0);case`I422AP10`:case`I422AP12`:return t(2,2,2,1,!0);case`I444`:return t(1,1,1,1,!1);case`I444P10`:case`I444P12`:return t(2,2,1,1,!1);case`I444A`:return t(1,1,1,1,!0);case`I444AP10`:case`I444AP12`:return t(2,2,1,1,!0);case`NV12`:return[{sampleBytes:1,widthDivisor:1,heightDivisor:1},{sampleBytes:2,widthDivisor:2,heightDivisor:2}];case`RGBA`:case`RGBX`:case`BGRA`:case`BGRX`:return[{sampleBytes:4,widthDivisor:1,heightDivisor:1}];default:Ne(e),C(!1)}},Za=(e,t)=>{let n={x:e.visibleRect.left,y:e.visibleRect.top,width:e.visibleRect.width,height:e.visibleRect.height},r=t.rect,i=Qa(n,r,e.visibleRect.left+e.visibleRect.width,e.visibleRect.top+e.visibleRect.height,e.format),a=t.layout,o;if(!t.format||t.format===e.format)o=e.format;else if([`RGBA`,`RGBX`,`BGRA`,`BGRX`].includes(t.format))o=t.format;else throw Error(`NotSupportedError: Invalid destination format.`);return eo(i,o,a)},Qa=(e,t,n,r,i)=>{let a={...e};if(t!==void 0){if(!t.width||!t.height)throw TypeError(`visibleRect dimensions cannot be zero.`);if((t.x||0)+(t.width||0)>n)throw TypeError(`visibleRect exceeds codedWidth.`);if((t.y||0)+(t.height||0)>r)throw TypeError(`visibleRect exceeds codedHeight.`);a.x=t.x||0,a.y=t.y||0,a.width=t.width||0,a.height=t.height||0}if(!$a(i,a))throw TypeError(`visibleRect alignment is invalid for the format.`);return a},$a=(e,t)=>{if(e===null)return!0;let n=Xa(e);for(let e=0;e<n.length;e++){let r=n[e],i=r.widthDivisor,a=r.heightDivisor;if((t.x||0)%i!==0||(t.y||0)%a!==0)return!1}return!0},eo=(e,t,n)=>{let r=Xa(t),i=r.length;if(n!==void 0&&n.length!==i)throw TypeError(`Layout must have ${i} planes.`);let a=0,o=[],s=[];for(let t=0;t<i;t++){let i=r[t],c=i.sampleBytes,l=i.widthDivisor,u=i.heightDivisor,d={destinationOffset:0,destinationStride:0,sourceTop:0,sourceHeight:0,sourceLeftBytes:0,sourceWidthBytes:0};if(d.sourceTop=Math.ceil(Math.trunc(e.y||0)/u),d.sourceHeight=Math.ceil(Math.trunc(e.height||0)/u),d.sourceLeftBytes=Math.floor(Math.trunc(e.x||0)/l)*c,d.sourceWidthBytes=Math.ceil(Math.trunc(e.width||0)/l)*c,n!==void 0){let e=n[t];if(e.stride<d.sourceWidthBytes)throw TypeError(`Stride for plane ${t} is too small.`);d.destinationOffset=e.offset,d.destinationStride=e.stride}else d.destinationOffset=a,d.destinationStride=d.sourceWidthBytes;let f=d.destinationStride*d.sourceHeight+d.destinationOffset;if(f>4294967295)throw TypeError(`Allocation size exceeds limit.`);s.push(f),a=Math.max(a,f);for(let e=0;e<t;e++){let n=o[e];if(!(s[t]<=n.destinationOffset||s[e]<=d.destinationOffset))throw TypeError(`Planes overlap.`)}o.push(d)}return{allocationSize:a,computedLayouts:o}},to=[],no=[],ro=e=>{
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
if(!e||typeof e!=`object`)throw TypeError(`options must be an object.`);if(e.metadataOnly!==void 0&&typeof e.metadataOnly!=`boolean`)throw TypeError(`options.metadataOnly, when defined, must be a boolean.`);if(e.verifyKeyPackets!==void 0&&typeof e.verifyKeyPackets!=`boolean`)throw TypeError(`options.verifyKeyPackets, when defined, must be a boolean.`);if(e.verifyKeyPackets&&e.metadataOnly)throw TypeError(`options.verifyKeyPackets and options.metadataOnly cannot be enabled together.`);if(e.skipLiveWait!==void 0&&typeof e.skipLiveWait!=`boolean`)throw TypeError(`options.skipLiveWait, when defined, must be a boolean.`)},io=e=>{if(!lt(e))throw TypeError(`timestamp must be a number.`)},ao=(e,t,n)=>n.verifyKeyPackets?t.then(async t=>{if(!t||t.type===`delta`)return t;let n=await e.determinePacketType(t);return n&&(t.type=n),t}):t;var oo=class{constructor(e){if(!(e instanceof go))throw TypeError(`track must be an InputTrack.`);this._track=e}async getFirstPacket(e={}){if(ro(e),this._track.input._disposed)throw new W;return ao(this._track,this._track._backing.getFirstPacket(e),e)}async getFirstKeyPacket(e={}){ro(e);let t=await this.getFirstPacket(e);return t?t.type===`key`?t:this.getNextKeyPacket(t,e):null}async getPacket(e,t={}){if(io(e),ro(t),this._track.input._disposed)throw new W;return ao(this._track,this._track._backing.getPacket(e,t),t)}async getNextPacket(e,t={}){if(!(e instanceof nn))throw TypeError(`packet must be an EncodedPacket.`);if(ro(t),this._track.input._disposed)throw new W;return ao(this._track,this._track._backing.getNextPacket(e,t),t)}async getKeyPacket(e,t={}){if(io(e),ro(t),this._track.input._disposed)throw new W;if(!t.verifyKeyPackets)return this._track._backing.getKeyPacket(e,t);let n=await this._track._backing.getKeyPacket(e,t);for(;n;){if(C(n.type===`key`),await this._track.determinePacketType(n)!==`delta`)return n;let e=1/await this._track.getTimeResolution(),r;for(;r=await this._track._backing.getKeyPacket(n.timestamp-e,t),!(!r||r.timestamp<n.timestamp);)e*=2;n=r}return null}async getNextKeyPacket(e,t={}){if(!(e instanceof nn))throw TypeError(`packet must be an EncodedPacket.`);if(ro(t),this._track.input._disposed)throw new W;if(!t.verifyKeyPackets)return this._track._backing.getNextKeyPacket(e,t);let n=await this._track._backing.getNextKeyPacket(e,t);for(;n;){if(C(n.type===`key`),await this._track.determinePacketType(n)!==`delta`)return n;n=await this._track._backing.getNextKeyPacket(n,t)}return null}packets(e,t,n={}){if(e!==void 0&&!(e instanceof nn))throw TypeError(`startPacket must be an EncodedPacket.`);if(e!==void 0&&e.isMetadataOnly&&!n?.metadataOnly)throw TypeError(`startPacket can only be metadata-only if options.metadataOnly is enabled.`);if(t!==void 0&&!(t instanceof nn))throw TypeError(`endPacket must be an EncodedPacket.`);if(ro(n),this._track.input._disposed)throw new W;let r=[],{promise:i,resolve:a}=F(),{promise:o,resolve:s}=F(),c=!1,l=!1,u=null,d=!1,f=()=>{if(r.length>=128)return!0;if(r.length<8)return!1;let e=1/0,t=-1/0;for(let n of r)e=Math.min(e,n.timestamp),t=Math.max(t,n.timestamp);return t-e>=1};(async()=>{let u=e??await this.getFirstPacket(n);for(;u&&!l&&!this._track.input._disposed&&!(t&&u.sequenceNumber>=t?.sequenceNumber);)f()?({promise:o,resolve:s}=F(),await o):(r.push(u),a(),{promise:i,resolve:a}=F(),u=await this.getNextPacket(u,n));c=!0,a()})().catch(e=>{d||(u=e,d=!0,a())});let p=this._track;return{async next(){for(;;)if(p.input._disposed)throw new W;else if(l)return{value:void 0,done:!0};else if(d)throw u;else if(r.length>0){let e=r.shift();return s(),{value:e,done:!1}}else if(c)return{value:void 0,done:!0};else await i},async return(){return l=!0,s(),a(),{value:void 0,done:!0}},async throw(e){throw e},[Symbol.asyncIterator](){return this}}}},so=class{constructor(e,t){this.onSample=e,this.onError=t,this.onDequeue=null}},co=class{mediaSamplesInRange(e=-1/0,t=1/0,n){io(e),io(t);let r=[],i=!1,a=null,{promise:o,resolve:s}=F(),{promise:c,resolve:l}=F(),u=!1,d=!1,f=!1,p=null,m=null,h=!1,g={...n,verifyKeyPackets:!0,metadataOnly:!1},_=this._track,v=()=>{a?.close(),a=null;for(let e of r)e.close();r.length=0},y=()=>{f=!0,d=!0,l(),s()};return _.input._disposed||_.input._disposeCallbacks.add(y),(async()=>{p=await this._createDecoder(n=>{l(),n.timestamp>=t&&(d=!0),d?n.close():(a&&(n.timestamp>e?(r.push(a),i=!0):a.close()),n.timestamp>=e&&(r.push(n),i=!0),a=i?null:n,r.length>0&&(s(),{promise:o,resolve:s}=F()))},e=>{f||(m=e,h=!0,y(),v())}),p.onDequeue=()=>l();let n=this._createPacketSink(),_=await this._getPreRollDuration(),{keyPacket:b}=await lo(n,e,_,g),x=b??await n.getFirstKeyPacket(g),S=x,C=n.packets(x??void 0,void 0,g);for(await C.next();S&&!d&&!this._track.input._disposed;){if(r.length+p.getDecodeQueueSize()>=4){({promise:c,resolve:l}=F()),await c;continue}p.decode(S);let e=await C.next();if(e.done)break;S=e.value}await C.return(),!f&&!this._track.input._disposed&&await p.flush(),!i&&a&&(r.push(a),a=null),u=!0,s()})().catch(e=>{f||(m=e,h=!0,y(),v())}).finally(()=>{_.input._disposeCallbacks.delete(y),p?.close(),_.input._disposed&&v()}),{async next(){for(;;)if(_.input._disposed)throw y(),v(),new W;else if(h)throw h=!1,m;else if(f)return{value:void 0,done:!0};else if(r.length>0){let e=r.shift();return l(),{value:e,done:!1}}else if(!u)await o;else return{value:void 0,done:!0}},async return(){return y(),v(),{value:void 0,done:!0}},async throw(e){throw await this.return(),e},[Symbol.asyncIterator](){return this}}}mediaSamplesAtTimestamps(e,t){Me(e);let n=je(e),r=[],i=[],{promise:a,resolve:o}=F(),{promise:s,resolve:c}=F(),l=!1,u=!1,{promise:d,resolve:f}=F(),p=null,m=null,h=!1,g=e=>{i.push(e),o(),{promise:a,resolve:o}=F()},_=null,v=e=>{for(let t=0;t<e;t++)g(_&&(t<e-1?_.clone():_));e===0&&_?.close(),_=null},y={...t,verifyKeyPackets:!0,metadataOnly:!1},b=this._track,x=()=>{_?.close(),_=null;for(let e of i)e?.close();i.length=0},S=()=>{u=!0,f(),c(),o()};return b.input._disposed||b.input._disposeCallbacks.add(S),(async()=>{p=await this._createDecoder(e=>{if(c(),u){e.close();return}let t=0;for(;r.length>0&&e.timestamp-r[0]>1e-10;)t++,r.shift();v(t),_=e},e=>{u||(m=e,h=!0,S(),x())}),p.onDequeue=()=>c();let e=this._createPacketSink(),t=await this._getPreRollDuration(),a=null,b=-1/0,w=null,T=null,E=-1,D=async()=>{C(w),C(p);let t=T;for(;!t||t.sequenceNumber<E;){for(;i.length+p.getDecodeQueueSize()>=4&&!u;)({promise:s,resolve:c}=F()),await s;if(u)break;let n=t?await e.getNextPacket(t,y):w;if(!n)throw Error(`Internal error: couldn't get next packet when one was expected.`);p.decode(n),t=n}T=t},ee=async()=>{C(p),await p.flush(),v(r.length),r.length=0};try{for(;;){let i=n.next();i.catch(()=>{});let o=await Promise.race([i,d]);if({promise:d,resolve:f}=F(),!o||o.done)break;let s=o.value;if(io(s),u||this._track.input._disposed)break;let c=await lo(e,s,t,y),l=c.targetPacket,p=c.keyPacket;if(l&&!p){let t=await e.getFirstKeyPacket(y);t&&t.timestamp<=l.timestamp&&(p=t)}!l||!p?(a&&await ee(),g(null),a=null):((!a||p.sequenceNumber>E+1||s<b)&&(a&&await ee(),w=p,T=null,E=-1),r.push(s),E=Math.max(l.sequenceNumber,E),a=l,b=s,await D())}}finally{n.return().catch(()=>{})}!u&&!this._track.input._disposed&&await ee(),l=!0,o()})().catch(e=>{u||(m=e,h=!0,S(),x())}).finally(()=>{b.input._disposeCallbacks.delete(S),p?.close(),b.input._disposed&&x()}),{async next(){for(;;)if(b.input._disposed)throw S(),x(),new W;else if(h)throw h=!1,m;else if(u)return{value:void 0,done:!0};else if(i.length>0){let e=i.shift();return C(e!==void 0),c(),{value:e,done:!1}}else if(!l)await a;else return{value:void 0,done:!0}},async return(){return S(),x(),{value:void 0,done:!0}},async throw(e){throw await this.return(),e},[Symbol.asyncIterator](){return this}}}};const lo=async(e,t,n,r)=>{let[i,a]=await Promise.all([e.getPacket(t,r),e.getKeyPacket(t-n,r)]);return i&&a&&a.timestamp>i.timestamp-n?{targetPacket:i,keyPacket:await e.getKeyPacket(i.timestamp-n,r)}:{targetPacket:i,keyPacket:a}};var uo=class extends so{constructor(e,t,n,r,i,a,o){super(e,t),this.codec=n,this.decoderConfig=r,this.rotation=i,this.flip=a,this.timeResolution=o,this.decoder=null,this.customDecoder=null,this.customDecoderCallSerializer=new qe,this.customDecoderQueueSize=0,this.inputTimestamps=[],this.sampleQueue=[],this.currentPacketIndex=0,this.raslSkipped=!1,this.alphaDecoder=null,this.alphaHadKeyframe=!1,this.colorQueue=[],this.alphaQueue=[],this.merger=null,this.decodedAlphaChunkCount=0,this.alphaDecoderQueueSize=0,this.nullAlphaFrameQueue=[],this.currentAlphaPacketIndex=0,this.alphaRaslSkipped=!1,this.finalSamples=[],this.mergeAlphaPromises=[],this.flushing=!1,this.frameCopyContext=null;let s=to.find(e=>e.supports(n,r));if(s)this.customDecoder=new s,this.customDecoder.codec=n,this.customDecoder.config=r,this.customDecoder.onSample=e=>{if(!(e instanceof Ra))throw TypeError(`The argument passed to onSample must be a VideoSample.`);this.finalizeAndEmitSample(e)},this.customDecoder.onError=e=>{t(e)},this.customDecoderCallSerializer.call(()=>this.customDecoder.init()).catch(e=>t(e));else{let e=e=>{if(this.alphaQueue.length>0){let t=this.alphaQueue.shift();C(t!==void 0),this.mergeAlpha(e,t)}else this.colorQueue.push(e)};if($e()){if(n===`avc`&&this.decoderConfig.description){let e=cs(j(this.decoderConfig.description));if(e&&e.sequenceParameterSets.length>0){let t=ds(e.sequenceParameterSets[0]);t&&t.frameMbsOnlyFlag===0&&(this.decoderConfig={...this.decoderConfig,hardwareAcceleration:`prefer-software`});let n=!1;for(let t=0;t<e.sequenceParameterSets.length;t++){let r=ds(e.sequenceParameterSets[t]);r&&r.maxDecFrameBuffering!==0&&r.bitstreamRestrictionFlag!==1&&(e.sequenceParameterSets[t]=ps(r),n=!0)}n&&(this.decoderConfig={...this.decoderConfig,description:ss(e)})}}ve(this.decoderConfig.colorSpace)||(this.decoderConfig={...this.decoderConfig,colorSpace:{primaries:this.decoderConfig.colorSpace?.primaries??`bt709`,matrix:this.decoderConfig.colorSpace?.matrix??`bt709`,transfer:this.decoderConfig.colorSpace?.transfer??`bt709`,fullRange:this.decoderConfig.colorSpace?.fullRange??!1}})}let t=(/* @__PURE__ */ Error(`Decoding error`)).stack;this.decoder=new VideoDecoder({output:t=>{try{e(this.copyFrameIfNeeded(t))}catch(e){this.onError(e)}},error:e=>{e.stack=t,this.onError(e)}}),this.decoder.addEventListener(`dequeue`,()=>{this.onDequeue?.()}),this.decoder.configure(this.decoderConfig)}}getDecodeQueueSize(){return this.customDecoder?this.customDecoderQueueSize:(C(this.decoder),Math.max(this.decoder.decodeQueueSize,this.alphaDecoder?.decodeQueueSize??0)+this.finalSamples.length)}decode(e){if(this.codec===`hevc`&&this.currentPacketIndex>0&&!this.raslSkipped){if(this.hasHevcRaslPicture(e.data))return;this.raslSkipped=!0}if(this.customDecoder)this.customDecoderQueueSize++,this.customDecoderCallSerializer.call(()=>this.customDecoder.decode(e)).catch(e=>this.onError(e)).finally(()=>{this.customDecoderQueueSize--,this.onDequeue?.()});else{if(C(this.decoder),!Ye()){let t=Vs(this.codec,e.data);for(let n=0;n<t;n++)De(this.inputTimestamps,e.timestamp,e=>e)}if($e()&&this.currentPacketIndex===0){let t=this.fixFirstPacketDataForChromium(e.data);t&&(e=e.clone({data:t}))}this.decoder.decode(e.toEncodedVideoChunk()),this.decodeAlphaData(e)}this.currentPacketIndex++}decodeAlphaData(e){if(!e.sideData.alpha){this.pushNullAlphaFrame();return}if(this.merger||=new fo,!this.alphaDecoder){let e=e=>{if(this.colorQueue.length>0){let t=this.colorQueue.shift();C(t!==void 0),this.mergeAlpha(t,e)}else this.alphaQueue.push(e);for(this.decodedAlphaChunkCount++;this.nullAlphaFrameQueue.length>0&&this.nullAlphaFrameQueue[0]===this.decodedAlphaChunkCount;)if(this.nullAlphaFrameQueue.shift(),this.colorQueue.length>0){let e=this.colorQueue.shift();C(e!==void 0),this.mergeAlpha(e,null)}else this.alphaQueue.push(null);this.alphaDecoderQueueSize--},t=(/* @__PURE__ */ Error(`Decoding error`)).stack;this.alphaDecoder=new VideoDecoder({output:t=>{try{e(this.copyFrameIfNeeded(t))}catch(e){this.onError(e)}},error:e=>{e.stack=t,this.onError(e)}}),this.alphaDecoder.addEventListener(`dequeue`,()=>{this.onDequeue?.()}),this.alphaDecoder.configure({...this.decoderConfig,colorSpace:{fullRange:!0,matrix:`bt709`,primaries:`bt709`,transfer:`bt709`}})}let t=Bs(this.codec,this.decoderConfig,e.sideData.alpha);if(this.alphaHadKeyframe||=t===`key`,this.alphaHadKeyframe){if(this.codec===`hevc`&&this.currentAlphaPacketIndex>0&&!this.alphaRaslSkipped){if(this.hasHevcRaslPicture(e.sideData.alpha)){this.pushNullAlphaFrame();return}this.alphaRaslSkipped=!0}if($e()&&this.currentAlphaPacketIndex===0){let t=this.fixFirstPacketDataForChromium(e.sideData.alpha);t&&(e=e.clone({sideData:{...e.sideData,alpha:t}}))}this.currentAlphaPacketIndex++,this.alphaDecoder.decode(e.alphaToEncodedVideoChunk(t??e.type)),this.alphaDecoderQueueSize++}else this.pushNullAlphaFrame()}fixFirstPacketDataForChromium(e){if(this.codec===`avc`){let t=[],n=!1;for(let r of Qo(e,this.decoderConfig)){let i=$o(e[r.offset]);if(n||=i>=1&&i<=5,i===X.AUD){if(n)break;t.length=0}i>=20&&i<=31||t.push(e.subarray(r.offset,r.offset+r.length))}if(!this.decoderConfig.description)for(let e=0;e<t.length;e++){let n=t[e];if($o(n[0])!==X.SPS)continue;let r=ds(n);r&&r.maxDecFrameBuffering!==0&&r.bitstreamRestrictionFlag!==1&&(t[e]=ps(r))}return as(t,this.decoderConfig)}return this.codec===`hevc`?Os(e,this.decoderConfig):null}pushNullAlphaFrame(){this.alphaDecoderQueueSize===0?this.alphaQueue.push(null):this.nullAlphaFrameQueue.push(this.decodedAlphaChunkCount+this.alphaDecoderQueueSize)}hasHevcRaslPicture(e){for(let t of hs(e,this.decoderConfig)){let n=gs(e[t.offset]);if(n===Z.RASL_N||n===Z.RASL_R)return!0}return!1}sampleHandler(e){if(Ye()){if(this.sampleQueue.length>0&&e.timestamp>=O(this.sampleQueue).timestamp){for(let e of this.sampleQueue)this.finalizeAndEmitSample(e);this.sampleQueue.length=0}De(this.sampleQueue,e,e=>e.timestamp)}else{let t=this.inputTimestamps.shift();C(t!==void 0),e.setTimestamp(t),this.finalizeAndEmitSample(e)}}finalizeAndEmitSample(e){e.setTimestamp(Math.round(e.timestamp*this.timeResolution)/this.timeResolution),e.setDuration(Math.round(e.duration*this.timeResolution)/this.timeResolution),e.setRotation(this.rotation),e.setFlip(this.flip),this.onSample(e)}async mergeAlpha(e,t){let n=F();this.mergeAlphaPromises.push(n.promise);let r={sample:null};this.finalSamples.push(r);try{for(t?(C(this.merger),r.sample=new Ra(await this.merger.merge(e,t))):r.sample=new Ra(e);this.finalSamples.length>0&&this.finalSamples[0].sample!==null;){let e=this.finalSamples.shift();this.sampleHandler(e.sample)}}catch(e){for(Oe(this.finalSamples,r);this.finalSamples.length>0&&this.finalSamples[0].sample!==null;)this.finalSamples.shift().sample.close();this.onError(e)}finally{Oe(this.mergeAlphaPromises,n.promise),n.resolve()}}copyFrameIfNeeded(e){if(!$e()||!tt())return e;let t=e.visibleRect,n=t.width,r=t.height;if(!this.frameCopyContext){let e;if(e=typeof OffscreenCanvas<`u`?new OffscreenCanvas(n,r).getContext(`2d`,{alpha:!1}):document.createElement(`canvas`).getContext(`2d`,{alpha:!1}),!e)throw Error(`The '2d' canvas context is required to decode video on Chromium for Android.`);this.frameCopyContext=e}let i=this.frameCopyContext.canvas;(i.width!==n||i.height!==r)&&(i.width=n,i.height=r),this.frameCopyContext.drawImage(e,0,0,n,r),this.flushing&&this.frameCopyContext.getImageData(0,0,1,1);let a=new VideoFrame(i,{timestamp:e.timestamp,duration:e.duration??void 0,displayWidth:e.displayWidth,displayHeight:e.displayHeight});return e.close(),a}async flush(){if(this.customDecoder?await this.customDecoderCallSerializer.call(()=>this.customDecoder.flush()):(C(this.decoder),this.flushing=!0,await Promise.all([this.decoder.flush(),this.alphaDecoder?.flush()]),this.flushing=!1,await Promise.all(this.mergeAlphaPromises),this.inputTimestamps.length=0,this.colorQueue.forEach(e=>e.close()),this.colorQueue.length=0,this.alphaQueue.forEach(e=>e?.close()),this.alphaQueue.length=0,this.alphaHadKeyframe=!1,this.decodedAlphaChunkCount=0,this.alphaDecoderQueueSize=0,this.nullAlphaFrameQueue.length=0,this.currentAlphaPacketIndex=0,this.alphaRaslSkipped=!1),Ye()){for(let e of this.sampleQueue)this.finalizeAndEmitSample(e);this.sampleQueue.length=0}this.currentPacketIndex=0,this.raslSkipped=!1}close(){this.customDecoder?this.customDecoderCallSerializer.call(()=>this.customDecoder.close()).catch(e=>this.onError(e)):(C(this.decoder),this.decoder.state!==`closed`&&this.decoder.close(),this.alphaDecoder&&this.alphaDecoder.state!==`closed`&&this.alphaDecoder.close(),this.colorQueue.forEach(e=>e.close()),this.colorQueue.length=0,this.alphaQueue.forEach(e=>e?.close()),this.alphaQueue.length=0,this.merger?.close());for(let e of this.sampleQueue)e.close();this.sampleQueue.length=0}},fo=class{constructor(){this.workers=[],this.nextWorkerIndex=0,this.pendingRequests=/* @__PURE__ */ new Map,this.nextRequestId=0}merge(e,t){if(this.workers.length===0){let e=Ie(navigator.hardwareConcurrency,1,4);for(let t=0;t<e;t++){let e=_t(`color-alpha-merger`,po);e.addEventListener(`message`,e=>{let t=e.data,n=this.pendingRequests.get(t.id);n?(this.pendingRequests.delete(t.id),`error`in t?n.reject(Error(t.error)):n.resolve(t.frame)):`frame`in t&&t.frame.close()}),e.addEventListener(`error`,e=>{let t=Error(e.message||`Color/alpha merge worker error.`);for(let e of this.pendingRequests.values())e.reject(t);this.pendingRequests.clear()}),this.workers.push(e)}}let n=this.nextRequestId++,r=F();this.pendingRequests.set(n,r);let i=this.workers[this.nextWorkerIndex];return this.nextWorkerIndex=(this.nextWorkerIndex+1)%this.workers.length,i.postMessage({id:n,color:e,alpha:t},{transfer:[e,t]}),r.promise}close(){for(let e of this.workers)e.terminate();this.workers.length=0;let e=/* @__PURE__ */ Error(`Color/alpha merger closed.`);for(let t of this.pendingRequests.values())t.reject(e);this.pendingRequests.clear()}};const po=()=>{let e=null,t=null,n=Promise.resolve();self.addEventListener(`message`,e=>{let{id:t,color:i,alpha:a}=e.data;n=n.then(async()=>{try{let e=await r(i,a);self.postMessage({id:t,frame:e},{transfer:[e]})}catch(e){self.postMessage({id:t,error:e.message})}finally{i.close(),a.close()}})});let r=async(e,t)=>{let n=e.format,r=t.format;if(!n||!r)throw Error(`CPU color/alpha merging requires a known VideoFrame format.`);let s=n.includes(`P10`),c=n.includes(`P12`),l=r.includes(`P10`),u=r.includes(`P12`);if(l!==s||u!==c)throw Error(`CPU color/alpha merging requires the alpha frame to have the same bit depth as the color frame (color: '${n}', alpha: '${r}').`);if(n===`RGBX`||n===`RGBA`||n===`BGRX`||n===`BGRA`)return await i(e,t,n);if(n===`I420`||n===`I420P10`||n===`I420P12`||n===`I422`||n===`I422P10`||n===`I422P12`||n===`I444`||n===`I444P10`||n===`I444P12`)return await a(e,t,n);if(n===`NV12`)return await o(e,t);throw Error(`CPU color/alpha merging does not support format '${n}'.`)},i=async(e,t,n)=>{let r=e.visibleRect?.width??e.codedWidth,i=e.visibleRect?.height??e.codedHeight,a=r*i,o=new Uint8Array(a*4);await e.copyTo(o);let c=await s(t,r,i,1);for(let e=0,t=3;e<a;e++,t+=4)o[t]=c[e];let l={format:n===`RGBX`||n===`RGBA`?`RGBA`:`BGRA`,codedWidth:r,codedHeight:i,displayWidth:e.displayWidth,displayHeight:e.displayHeight,colorSpace:e.colorSpace.toJSON(),timestamp:e.timestamp,duration:e.duration??void 0,transfer:[o.buffer]};return new VideoFrame(o,l)},a=async(e,t,n)=>{let r=e.visibleRect?.width??e.codedWidth,i=e.visibleRect?.height??e.codedHeight,a=n.includes(`P10`),o=n.includes(`P12`),c=a||o?2:1,l,u;n.startsWith(`I420`)?(l=Math.ceil(r/2),u=Math.ceil(i/2)):n.startsWith(`I422`)?(l=Math.ceil(r/2),u=i):(l=r,u=i);let d=r*i,f=l*u,p=d*c,m=f*c,h=d*c,g=p+2*m+h,_=new Uint8Array(g);await e.copyTo(_);let v=await s(t,r,i,c),y=p+2*m;_.set(v,y);let b={format:n.slice(0,4)+`A`+n.slice(4),codedWidth:r,codedHeight:i,displayWidth:e.displayWidth,displayHeight:e.displayHeight,colorSpace:e.colorSpace.toJSON(),timestamp:e.timestamp,duration:e.duration??void 0,transfer:[_.buffer]};return new VideoFrame(_,b)},o=async(e,n)=>{let r=e.visibleRect?.width??e.codedWidth,i=e.visibleRect?.height??e.codedHeight,a=r*i,o=Math.ceil(r/2)*Math.ceil(i/2),c=e.allocationSize();t&&t.byteLength===c||(t=new Uint8Array(c)),await e.copyTo(t);let l=new Uint8Array(a+2*o+a);l.set(t.subarray(0,a),0);let u=a,d=a+o,f=a;for(let e=0;e<o;e++)l[u+e]=t[f+e*2],l[d+e]=t[f+e*2+1];let p=await s(n,r,i,1);l.set(p,a+2*o);let m={format:`I420A`,codedWidth:r,codedHeight:i,displayWidth:e.displayWidth,displayHeight:e.displayHeight,colorSpace:e.colorSpace.toJSON(),timestamp:e.timestamp,duration:e.duration??void 0,transfer:[l.buffer]};return new VideoFrame(l,m)},s=async(t,n,r,i)=>{let a=t.allocationSize();e&&e.byteLength===a||(e=new Uint8Array(a)),await t.copyTo(e);let o=t.format;if(o===`RGBA`||o===`BGRA`||o===`RGBX`||o===`BGRX`){let t=o===`RGBA`||o===`RGBX`?0:2,i=n*r;for(let n=0;n<i;n++)e[n]=e[n*4+t];return e.subarray(0,i)}{let a=e.subarray(0,n*r*i);if(t.colorSpace.fullRange===!1){let e=o.includes(`P12`)?12:o.includes(`P10`)?10:8,t=16<<e-8,s=235<<e-8,c=(1<<e)-1,l=i===2?new Uint16Array(a.buffer,0,n*r):a;for(let e=0;e<l.length;e++){let n=Math.round((l[e]-t)*c/(s-t));l[e]=Math.min(Math.max(n,0),c)}}return a}}},mo=e=>{if(!e||typeof e!=`object`)throw TypeError(`decoderOptions must be an object.`);if(e.hardwareAcceleration!==void 0&&![`no-preference`,`prefer-hardware`,`prefer-software`].includes(e.hardwareAcceleration))throw TypeError(`decoderOptions.hardwareAcceleration, when provided, must be 'no-preference', 'prefer-hardware' or 'prefer-software'.`);if(e.optimizeForLatency!==void 0&&typeof e.optimizeForLatency!=`boolean`)throw TypeError(`decoderOptions.optimizeForLatency, when provided, must be a boolean.`)};var ho=class extends co{constructor(e,t={}){if(!(e instanceof vo))throw TypeError(`videoTrack must be an InputVideoTrack.`);mo(t),super(),this._track=e,this._decoderOptions=t}async _createDecoder(e,t){if(!await this._track.canDecode())throw Error(typeof VideoDecoder>`u`?nt(`VideoDecoder`):`This video track cannot be decoded in this environment. Make sure to check decodability before using a track.`);let n=await this._track.getCodec(),r=await this._track.getRotation(),i=await this._track.getFlip(),a=await this._track.getDecoderConfig(),o=await this._track.getTimeResolution();return C(n&&a),a={...a,hardwareAcceleration:this._decoderOptions.hardwareAcceleration,optimizeForLatency:this._decoderOptions.optimizeForLatency},new uo(e,t,n,a,r,i,o)}_createPacketSink(){return new oo(this._track)}async _getPreRollDuration(){return 0}async getSample(e,t={}){io(e);for await(let n of this.mediaSamplesAtTimestamps([e],t))return n;throw Error(`Internal error: Iterator returned nothing.`)}samples(e,t,n={}){return this.mediaSamplesInRange(e,t,n)}samplesAtTimestamps(e,t={}){return this.mediaSamplesAtTimestamps(e,t)}},go=class e{constructor(e,t){
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
this.input=e,this._backing=t}isVideoTrack(){return this instanceof vo}isAudioTrack(){return this instanceof bo}get id(){let e=this.input._trackBackingsCache;C(e);let t=e.indexOf(this._backing);return C(t!==-1),t+1}get number(){return this._backing.getNumber()}async getInternalCodecId(){return this._backing.getInternalCodecId()}get internalCodecId(){return U(this._backing.getInternalCodecId(),`internalCodecId`,`getInternalCodecId`)}async getLanguageCode(){return this._backing.getLanguageCode()}get languageCode(){return U(this._backing.getLanguageCode(),`languageCode`,`getLanguageCode`)}async getName(){return this._backing.getName()}get name(){return U(this._backing.getName(),`name`,`getName`)}async getTimeResolution(){return this._backing.getTimeResolution()}get timeResolution(){return U(this._backing.getTimeResolution(),`timeResolution`,`getTimeResolution`)}async isRelativeToUnixEpoch(){return this._backing.isRelativeToUnixEpoch()}async getUnixTimeForTimestamp(e){return this._backing.getUnixTimeForTimestamp(e)}async hasUnixTimeMapping(){return await this._backing.getUnixTimeForTimestamp(await this.getFirstTimestamp())!==null}async getDisposition(){return this._backing.getDisposition()}get disposition(){return U(this._backing.getDisposition(),`disposition`,`getDisposition`)}async getBitrate(){return this._backing.getBitrate()}async getAverageBitrate(){return this._backing.getAverageBitrate()}async getFirstTimestamp(){return await this.getFirstTimestampOrNull()??0}async getFirstTimestampOrNull(){return(await this._backing.getFirstPacket({metadataOnly:!0}))?.timestamp??null}async computeDuration(e){return await this.computeDurationOrNull(e)??0}async computeDurationOrNull(e){let t=await this._backing.getPacket(1/0,{metadataOnly:!0,...e});return t?Be(t.timestamp+t.duration,await this.getTimeResolution()):null}async getDurationFromMetadata(e={}){return this._backing.getDurationFromMetadata(e)}async computePacketStats(e=1/0,t){let n=new oo(this),r=1/0,i=-1/0,a=0,o=0;for await(let s of n.packets(void 0,void 0,{metadataOnly:!0,...t})){if(a>=e&&s.timestamp>=i&&i>r)break;r=Math.min(r,s.timestamp),i=Math.max(i,s.timestamp+s.duration),a++,o+=s.byteLength}let s=i-r;return{packetCount:a,averagePacketRate:a>0?Number((a/s).toPrecision(16)):0,averageBitrate:o>0?Number((8*o/s).toPrecision(16)):0}}async isLive(){return await this._backing.getLiveRefreshInterval()!==null}async getLiveRefreshInterval(){return this._backing.getLiveRefreshInterval()}canBePairedWith(t){if(!(t instanceof e))throw TypeError(`other must be an InputTrack.`);return this.input!==t.input||this===t?!1:(this._backing.getPairingMask()&t._backing.getPairingMask())!==0n}async getPairableTracks(e){return this.input.getTracks(wo({filter:e=>e.canBePairedWith(this)},e))}async getPairableVideoTracks(e){return this.input.getVideoTracks(wo({filter:e=>e.canBePairedWith(this)},e))}async getPairableAudioTracks(e){return this.input.getAudioTracks(wo({filter:e=>e.canBePairedWith(this)},e))}async getPrimaryPairableVideoTrack(e){return this.input.getPrimaryVideoTrack(wo({filter:e=>e.canBePairedWith(this)},e))}async getPrimaryPairableAudioTrack(e){return this.input.getPrimaryAudioTrack(wo({filter:e=>e.canBePairedWith(this)},e))}async hasPairableTrack(e){e&&=_o(e);let t=await this.input.getTracks();for(let n of t)if(this.canBePairedWith(n)&&(!e||await e(n)))return!0;return!1}hasPairableVideoTrack(e){return e&&=_o(e),this.hasPairableTrack(async t=>t.isVideoTrack()&&(!e||await e(t)))}hasPairableAudioTrack(e){return e&&=_o(e),this.hasPairableTrack(async t=>t.isAudioTrack()&&(!e||await e(t)))}};const U=(e,t,n)=>{if(I(e))throw Error(`'${t}' is deprecated and not available synchronously for this track. Use the preferred '${n}()' instead.`);return e},_o=e=>{if(e!==void 0&&typeof e!=`function`)throw TypeError(`predicate, when provided, must be a function.`);return e?t=>{let n=e=>{if(typeof e!=`boolean`)throw TypeError(`predicate must return or resolve to a boolean value.`);return e},r=e(t);return I(r)?r.then(n):n(r)}:void 0};var vo=class extends go{constructor(e,t){super(e,t),this._pixelAspectRatioCache=null}get type(){return`video`}async getCodec(){return this._backing.getCodec()}get codec(){return U(this._backing.getCodec(),`codec`,`getCodec`)}async hasOnlyKeyPackets(){return await this._backing.getHasOnlyKeyPackets?.()??await this._backing.getCodec()===`prores`}async getCodedWidth(){return this._backing.getCodedWidth()}get codedWidth(){return U(this._backing.getCodedWidth(),`codedWidth`,`getCodedWidth`)}async getCodedHeight(){return this._backing.getCodedHeight()}get codedHeight(){return U(this._backing.getCodedHeight(),`codedHeight`,`getCodedHeight`)}async getTransformationMatrix(){return this._backing.getTransformationMatrix()}async getRotation(){return te(await this._backing.getTransformationMatrix())}get rotation(){return te(U(this._backing.getTransformationMatrix(),`rotation`,`getRotation`))}async getFlip(){return ne(await this._backing.getTransformationMatrix())}async getSquarePixelWidth(){return this._backing.getSquarePixelWidth()}get squarePixelWidth(){return U(this._backing.getSquarePixelWidth(),`squarePixelWidth`,`getSquarePixelWidth`)}async getSquarePixelHeight(){return this._backing.getSquarePixelHeight()}get squarePixelHeight(){return U(this._backing.getSquarePixelHeight(),`squarePixelHeight`,`getSquarePixelHeight`)}async getPixelAspectRatio(){return this._pixelAspectRatioCache??=yo(await this.getSquarePixelWidth()*await this.getCodedHeight(),await this.getSquarePixelHeight()*await this.getCodedWidth())}get pixelAspectRatio(){return this._pixelAspectRatioCache??=yo(U(this._backing.getSquarePixelWidth(),`pixelAspectRatio`,`getPixelAspectRatio`)*U(this._backing.getCodedHeight(),`pixelAspectRatio`,`getPixelAspectRatio`),U(this._backing.getSquarePixelHeight(),`pixelAspectRatio`,`getPixelAspectRatio`)*U(this._backing.getCodedWidth(),`pixelAspectRatio`,`getPixelAspectRatio`))}async getDisplayWidth(){return await this._backing.getMetadataDisplayWidth?.()??(await this.getRotation()%180==0?this.getSquarePixelWidth():this.getSquarePixelHeight())}get displayWidth(){let e=this._backing.getMetadataDisplayWidth?.();if(e!==void 0){let t=U(e,`displayWidth`,`getDisplayWidth`);if(t!==null)return t}let t=te(U(this._backing.getTransformationMatrix(),`displayWidth`,`getDisplayWidth`))%180==0?this._backing.getSquarePixelWidth():this._backing.getSquarePixelHeight();return U(t,`displayWidth`,`getDisplayWidth`)}async getDisplayHeight(){return await this._backing.getMetadataDisplayHeight?.()??(await this.getRotation()%180==0?this.getSquarePixelHeight():this.getSquarePixelWidth())}get displayHeight(){let e=this._backing.getMetadataDisplayHeight?.();if(e!==void 0){let t=U(e,`displayHeight`,`getDisplayHeight`);if(t!==null)return t}let t=te(U(this._backing.getTransformationMatrix(),`displayHeight`,`getDisplayHeight`))%180==0?this._backing.getSquarePixelHeight():this._backing.getSquarePixelWidth();return U(t,`displayHeight`,`getDisplayHeight`)}async getColorSpace(){return this._backing.getColorSpace()}async hasHighDynamicRange(){let e=await this._backing.getColorSpace();return e.transfer===`pq`||e.transfer===`hlg`}async canBeTransparent(){return this._backing.canBeTransparent()}async getDecoderConfig(){return this._backing.getDecoderConfig()}async getCodecParameterString(){return await this._backing.getMetadataCodecParameterString?.()??(await this._backing.getDecoderConfig())?.codec??null}async canDecode(){try{let e=await this._backing.getDecoderConfig();if(!e)return!1;let t=await this._backing.getCodec();return C(t!==null),to.some(n=>n.supports(t,e))?!0:typeof VideoDecoder>`u`?!1:(await VideoDecoder.isConfigSupported(e)).supported===!0}catch(e){return L._error(`Error during decodability check:`,e),!1}}async determinePacketType(e){if(!(e instanceof nn))throw TypeError(`packet must be an EncodedPacket.`);if(e.isMetadataOnly)throw TypeError(`packet must not be metadata-only to determine its type.`);let t=await this.getCodec();if(t===null)return null;let n=await this.getDecoderConfig();return C(n),Bs(t,n,e.data)}async computeFrameRateMetrics(e={}){if(!e||typeof e!=`object`)throw TypeError(`options must be an object.`);if(e.targetPacketCount!==void 0&&(!lt(e.targetPacketCount)||e.targetPacketCount<0))throw TypeError(`options.targetPacketCount must be a non-negative number.`);let t=await this.getTimeResolution(),n=e.targetPacketCount??256,r=new oo(this),i=[],a=-1/0,o=0;for await(let e of r.packets(void 0,void 0,{metadataOnly:!0})){if(i.length>=n&&e.timestamp>=a)break;i.push(e.timestamp),a=Math.max(a,e.timestamp),o++}let s=new Float64Array(i.length);for(let e=0;e<i.length;e++)s[e]=Math.round(i[e]*t);s.sort();let c=1;for(let e=1;e<s.length;e++)s[e]!==s[c-1]&&(s[c++]=s[e]);if(c<2)return{underlyingFrameRate:null,bestGuessFrameRate:t,minFrameRate:t,maxFrameRate:t,averageFrameRate:t,medianFrameRate:t,frameRateIsConstant:!0,probedPacketCount:o};let l=s.subarray(0,c),u=Eo(l,t),d=u??t,f=u===null?null:t/u,p=/* @__PURE__ */ new Map,m=1/0,h=-1/0,g=0;for(let e=1;e<c;e++){let t=l[e]-l[e-1],n=f===null?t:Math.max(1,Math.round(t/f));p.set(n,(p.get(n)??0)+1),m=Math.min(m,n),h=Math.max(h,n),g+=n}let _=c-1,v=[...p.keys()].sort((e,t)=>e-t),y=_-1>>1,b=_>>1,x=0,S=0,C=0;for(let e of v)if(C+=p.get(e),x===0&&C>y&&(x=e),C>b){S=e;break}let w=(d/x+d/S)/2;return{underlyingFrameRate:u,bestGuessFrameRate:u===null?Oo(w):u,minFrameRate:d/h,maxFrameRate:d/m,averageFrameRate:d*_/g,medianFrameRate:w,frameRateIsConstant:u!==null&&m===1&&h===1,probedPacketCount:o}}};const yo=(e,t)=>e===0||t===0?{num:1,den:1}:mt({num:e,den:t});var bo=class extends go{constructor(e,t){super(e,t)}get type(){return`audio`}async getCodec(){return this._backing.getCodec()}get codec(){return U(this._backing.getCodec(),`codec`,`getCodec`)}async hasOnlyKeyPackets(){let e=await this._backing.getCodec();return await this._backing.getHasOnlyKeyPackets?.()??(e===null||!bc.includes(e))}async getNumberOfChannels(){return this._backing.getNumberOfChannels()}get numberOfChannels(){return U(this._backing.getNumberOfChannels(),`numberOfChannels`,`getNumberOfChannels`)}async getSampleRate(){return this._backing.getSampleRate()}get sampleRate(){return U(this._backing.getSampleRate(),`sampleRate`,`getSampleRate`)}async getDecoderConfig(){return this._backing.getDecoderConfig()}async getCodecParameterString(){return await this._backing.getMetadataCodecParameterString?.()??(await this._backing.getDecoderConfig())?.codec??null}async getPreRollDuration(){let e=await this._backing.getCodec();if(e===null)return null;let t=await this._backing.getDecoderConfig();return C(t),kc(e,t)}async canDecode(){try{let e=await this._backing.getDecoderConfig();if(!e)return!1;let t=await this._backing.getCodec();return C(t!==null),no.some(n=>n.supports(t,e))||vc.includes(e.codec)?!0:typeof AudioDecoder>`u`?!1:(await AudioDecoder.isConfigSupported(e)).supported===!0}catch(e){return L._error(`Error during decodability check:`,e),!1}}async determinePacketType(e){if(!(e instanceof nn))throw TypeError(`packet must be an EncodedPacket.`);if(e.isMetadataOnly)throw TypeError(`packet must not be metadata-only to determine its type.`);let t=await this.getCodec();return t===null?null:Hs(t,e.data)}};const xo=e=>-(e??-1/0),So=e=>-e,Co=e=>{if(typeof e!=`object`||!e)throw TypeError(`query must be an object.`);if(e.filter!==void 0&&typeof e.filter!=`function`)throw TypeError(`query.filter, when provided, must be a function.`);if(e.sortBy!==void 0&&typeof e.sortBy!=`function`)throw TypeError(`query.sortBy, when provided, must be a function.`);return{filter:e.filter?t=>{let n=e=>{if(typeof e!=`boolean`)throw TypeError(`query.filter must return or resolve to a boolean.`);return e},r=e.filter(t);return I(r)?r.then(n):n(r)}:void 0,sortBy:e.sortBy?t=>{let n=e=>{if(typeof e!=`number`&&(!Array.isArray(e)||!e.every(e=>typeof e==`number`)))throw TypeError(`query.sortBy must return or resolve to a number or an array of numbers.`);return e},r=e.sortBy(t);return I(r)?r.then(n):n(r)}:void 0}},wo=(e,t)=>({filter:e?.filter||t?.filter?n=>{let r=e?.filter?.(n)??!0,i=e=>e===!1?!1:t?.filter?.(n)??!0;return I(r)?r.then(i):i(r)}:void 0,sortBy:e?.sortBy||t?.sortBy?n=>{let r=e?.sortBy?.(n)??[],i=t?.sortBy?.(n)??[],a=(e,t)=>[...Array.isArray(e)?e:[e],...Array.isArray(t)?t:[t]];return I(r)||I(i)?Promise.all([r,i]).then(([e,t])=>a(e,t)):a(r,i)}:void 0}),To=async(e,t)=>{let n=e;if(t?.filter){let r=e.map(e=>t.filter(e));if(r.some(e=>I(e))){let t=await Promise.all(r);n=e.filter((e,n)=>t[n])}else n=e.filter((e,t)=>r[t])}if(!t?.sortBy)return n;let r=n.map(e=>t.sortBy(e)),i=r.some(e=>I(e))?await Promise.all(r):r;return n.map((e,t)=>({track:e,sortValue:i[t]})).sort((e,t)=>{let n=Array.isArray(e.sortValue)?e.sortValue:[e.sortValue],r=Array.isArray(t.sortValue)?t.sortValue:[t.sortValue],i=Math.max(n.length,r.length);for(let e=0;e<i;e++){let t=n[e]??0,i=r[e]??0;if(t!==i)return t-i}return 0}).map(e=>e.track)},Eo=(e,t)=>{let n=1e6,r=.98,i=1+1e-9,a=1e3,o=[12,15,20,24e3/1001,24,25,3e4/1001,30,48,50,6e4/1001,60,100,12e4/1001,120,144,240];if(e.length<2)return null;let s=new Float64Array(e.length-1);for(let t=1;t<e.length;t++){let n=e[t]-e[t-1];if(!(n>0))return null;s[t-1]=n}let c=s.slice();c.sort();let l=c[Math.floor(c.length*.05)],u=1;for(let e=0;e<6;e++){let e=0,t=0;for(let n of s){let r=Math.max(1,Math.round(n/l));Math.abs(n-r*l)>=i+r*u||(e+=n,t+=r)}if(t===0)return null;let n=e/t;if(u=1/Math.min(t,a),Math.abs(n-l)<=1e-12*Math.max(1,l)){l=n;break}l=n}let d=0,f=0,p=0;for(let e of s){let t=Math.max(1,Math.round(e/l));Math.abs(e-t*l)>=i+t*u||(d++,f+=e,p+=t)}if(d/s.length<r)return null;l=f/p;let m=1/Math.min(p,a),h=Math.max(2**-52,l-m),g=l+m,_=t/g,v=t/h,y=t/l,b=null,x=1/0;for(let e of o){if(e<_||e>v)continue;let t=Math.abs(e/y-1);t<x&&(b=e,x=t)}if(b===null){let e=Do(h,g,n),r=Do(_,v,n);if(r&&(!e||r.den<e.den||r.den===e.den&&r.num<=e.num))b=r.num/r.den;else if(e)b=t*e.den/e.num;else return null}let S=t/b,C=0;for(let e of s){let t=Math.max(1,Math.round(e/S));Math.abs(e-t*S)<i&&C++}return C/s.length<r?null:b},Do=(e,t,n)=>{for(let r=1;r<=n;r++){let n=Math.floor(e*r)+1;if(n/r<t)return mt({num:n,den:r})}return null},Oo=e=>{let t=[24/1.001,30/1.001,60/1.001,120/1.001],n=[12,15,20,24,25,30,48,50,60,100,120,144,240];for(let n of t)if(Math.abs(n/e-1)<=5e-4)return n;let r=e,i=1/0;for(let t of n){let n=Math.abs(t/e-1);n<=.025&&n<i&&(r=t,i=n)}return r};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
ct();var ko=class e extends bt{get disposed(){return this._disposed}constructor(t){if(super(),this._demuxerPromise=null,this._format=null,this._trackBackingsCache=null,this._backingToTrack=/* @__PURE__ */ new Map,this._disposed=!1,this._disposeCallbacks=/* @__PURE__ */ new Set,this._nextSourceCacheAge=0,this._sourceRefs=[],this._sourceCache=[],this._sourceCachePromises=[],this._onFormatDetermined=null,!t||typeof t!=`object`)throw TypeError(`options must be an object.`);if(!Array.isArray(t.formats)||t.formats.some(e=>!(e instanceof ha)))throw TypeError(`options.formats must be an array of InputFormat.`);if(!(t.source instanceof Hi||t.source instanceof Ui))throw TypeError(`options.source must be a Source or SourceRef.`);if(t.source instanceof Hi&&t.source._disposed)throw TypeError(`options.source must not be a disposed Source.`);if(t.initInput!==void 0&&!(t.initInput instanceof e))throw TypeError(`options.initInput, when provided, must be an Input.`);t.formatOptions!==void 0&&ka(t.formatOptions,`formatOptions`),this._formats=t.formats,this._initInput=t.initInput??null,this._formatOptions=t.formatOptions??{},this._rootRef=t.source instanceof Hi?t.source.ref():t.source,this._sourceRefs.push(this._rootRef)}get _rootSource(){if(this._disposed)throw new W;return this._rootRef.source}async _getSourceUncached(e){C(this._rootSource instanceof Wi);let t=await this._rootSource._resolveRequest(e);return this._emit(`source`,{source:t.source,request:e,isRoot:e.isRoot}),t}_getSourceCached(e,t=1){let n=this._sourceCache.find(n=>n.cacheGroup===t&&Gi(n.request,e));if(n)return n.age=this._nextSourceCacheAge++,Promise.resolve(n.sourceRef.source.ref());let r=this._sourceCachePromises.find(n=>n.cacheGroup===t&&Gi(n.request,e));if(r)return r.promise.then(e=>e.sourceRef.source.ref());let i=(async()=>{let n;try{n=await this._getSourceUncached(e)}finally{let t=this._sourceCachePromises.findIndex(t=>t.request===e);C(t!==-1),this._sourceCachePromises.splice(t,1)}if(this._disposed)throw n.free(),new W;if(ft(this._sourceCache,e=>e.cacheGroup===t&&e.sourceRef.source._refCount===1)>=4){let e=pt(this._sourceCache,e=>e.cacheGroup===t&&e.sourceRef.source._refCount===1?e.age:1/0);C(e!==-1);let n=this._sourceCache[e];this._sourceCache.splice(e,1),n.sourceRef.free(),Oe(this._sourceRefs,n.sourceRef)}return this._sourceRefs.push(n),{request:e,sourceRef:n,age:this._nextSourceCacheAge++,cacheGroup:t}})();return this._sourceCachePromises.push({request:e,cacheGroup:t,promise:i}),i.then(e=>{let t=e.sourceRef.source.ref();return this._sourceCache.push(e),t})}_getDemuxer(){return this._demuxerPromise??=(async()=>{this._reader=new jo(this._rootSource),this._emit(`source`,{source:this._rootSource,request:null,isRoot:!0});let e=null,t=1/0;for(let n of this._formats){let r=await n._getMatchPosition(this);if(r!==null&&r<t&&(e=n,t=r,r===0))break}if(!e)throw new Ao;return this._format=e,this._onFormatDetermined?.(e),e._createDemuxer(this)})()}get source(){return this._rootSource}async getFormat(){return await this._getDemuxer(),C(this._format),this._format}async canRead(){try{return await this._getDemuxer(),!0}catch(e){if(e instanceof Ao)return!1;throw e}}async getFirstTimestamp(e){e??=await this.getTracks();let t=e.filter(e=>e!==null);if(t.length===0)return 0;let n=await Promise.all(t.map(e=>e.getFirstTimestampOrNull())),r=Math.min(...n.map(e=>e??1/0));return r===1/0?0:r}async computeDuration(e,t){e??=await this.getTracks();let n=e.filter(e=>e!==null);if(n.length===0)return 0;let r=await Promise.all(n.map(e=>e.computeDurationOrNull(t))),i=Math.max(...r.map(e=>e??-1/0));return i===-1/0?0:i}async getDurationFromMetadata(e,t){e??=await this.getTracks();let n=e.filter(e=>e!==null),r=(await Promise.all(n.map(e=>e.getDurationFromMetadata(t)))).filter(e=>e!==null);return r.length===0?null:Math.max(...r)}async getTracks(e){e&&=Co(e);let t=(await this._getTrackBackings()).map(e=>this._wrapBackingAsTrack(e));return To(t,e)}async getVideoTracks(e){e&&=Co(e);let t=(await this.getTracks()).filter(e=>e.isVideoTrack());return To(t,e)}async getAudioTracks(e){e&&=Co(e);let t=(await this.getTracks()).filter(e=>e.isAudioTrack());return To(t,e)}async getPrimaryVideoTrack(e){e&&=Co(e);let t=wo(e,{sortBy:async e=>[So((await e.getDisposition()).default),So(await e.hasPairableAudioTrack()),So(!await e.hasOnlyKeyPackets()),xo(await e.getBitrate())]});return(await this.getVideoTracks(t))[0]??null}async getPrimaryAudioTrack(e){e&&=Co(e);let t=await this.getPrimaryVideoTrack(),n=wo(e,{sortBy:async e=>[So(!t||e.canBePairedWith(t)),So((await e.getDisposition()).default),xo(await e.getBitrate())]});return(await this.getAudioTracks(n))[0]??null}async _getTrackBackings(){let e=await this._getDemuxer();return this._trackBackingsCache??=await e.getTrackBackings()}_wrapBackingAsTrack(e){let t=this._backingToTrack.get(e);if(t)return t;let n=e.getType()===`video`?new vo(this,e):new bo(this,e);return this._backingToTrack.set(e,n),n}async getMimeType(){return(await this._getDemuxer()).getMimeType()}async getMetadataTags(){return(await this._getDemuxer()).getMetadataTags()}dispose(){if(!this._disposed){this._disposed=!0;for(let e of this._disposeCallbacks)e();this._disposeCallbacks.clear();for(let e of this._sourceRefs)e.free();this._sourceRefs.length=0,this._sourceCache.length=0,this._demuxerPromise&&this._demuxerPromise.then(e=>e.dispose()).catch(()=>{})}}[Symbol.dispose](){this.dispose()}},Ao=class extends Error{constructor(e=`Input has an unsupported or unrecognizable format.`){super(e),this.name=`UnsupportedInputFormatError`}},W=class extends Error{constructor(e=`Input has been disposed.`){super(e),this.name=`InputDisposedError`}},jo=class{constructor(e){
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
this.source=e}get fileSize(){let e=this.source._getFileSize();if(e===void 0)throw Error(`Reading file size too early; read required first.`);return e}get fileSizeNonStrict(){return this.source._getFileSize()??null}requestSlice(e,t){if(this.source._disposed)throw new W;if(e<0||this.fileSizeNonStrict!==null&&e+t>this.fileSizeNonStrict)return null;if(t===0){let t=/* @__PURE__ */ new Uint8Array;return new Mo(t,M(t),0,e,e)}let n=e+t,r=this.source._read(e,n,0,Vi);return I(r)?r.then(t=>t?new Mo(t.bytes,t.view,t.offset,e,n):null):r?new Mo(r.bytes,r.view,r.offset,e,n):null}requestSliceRange(e,t,n){if(this.source._disposed)throw new W;if(e<0)return null;if(this.fileSizeNonStrict!==null)return this.requestSlice(e,Ie(this.fileSizeNonStrict-e,t,n));{let r=this.requestSlice(e,n),i=r=>r||(C(this.fileSizeNonStrict!==null),this.requestSlice(e,Ie(this.fileSizeNonStrict-e,t,n)));return I(r)?r.then(i):i(r)}}requestEntireFile(){return this.fileSizeNonStrict===null?(async()=>{let e=[],t=0;for(;;){if(e.length===1&&this.fileSizeNonStrict!==null)return this.requestSlice(0,this.fileSizeNonStrict);let n=this.requestSliceRange(t,0,1024);if(I(n)&&(n=await n),!n||n.length===0)break;let r=G(n,n.length);e.push(r),t+=n.length}let n=new Uint8Array(t),r=0;for(let t of e)n.set(t,r),r+=t.length;return new Mo(n,M(n),0,0,t)})():this.requestSlice(0,this.fileSizeNonStrict)}},Mo=class e{constructor(e,t,n,r,i){this.bytes=e,this.view=t,this.offset=n,this.start=r,this.end=i,this.bufferPos=r-n}static tempFromBytes(t){return new e(t,M(t),0,0,t.length)}get length(){return this.end-this.start}get filePos(){return this.offset+this.bufferPos}set filePos(e){this.bufferPos=e-this.offset}get remainingLength(){return Math.max(this.end-this.filePos,0)}skip(e){this.bufferPos+=e}slice(t,n=this.end-t){if(t<this.start||t+n>this.end)throw RangeError(`Slicing outside of original slice.`);return new e(this.bytes,this.view,this.offset,t,t+n)}};const No=(e,t)=>{if(t<0||e.filePos<e.start||e.filePos+t>e.end)throw RangeError(`Tried reading [${e.filePos}, ${e.filePos+t}), but slice is [${e.start}, ${e.end}). This is likely an internal error, please report it alongside the file that caused it.`)},G=(e,t)=>{No(e,t);let n=e.bytes.subarray(e.bufferPos,e.bufferPos+t);return e.bufferPos+=t,n},K=e=>(No(e,1),e.view.getUint8(e.bufferPos++)),Po=(e,t)=>{No(e,2);let n=e.view.getUint16(e.bufferPos,t);return e.bufferPos+=2,n},q=e=>{No(e,2);let t=e.view.getUint16(e.bufferPos,!1);return e.bufferPos+=2,t},Fo=e=>{No(e,3);let t=Pe(e.view,e.bufferPos,!1);return e.bufferPos+=3,t},Io=e=>{No(e,2);let t=e.view.getInt16(e.bufferPos,!1);return e.bufferPos+=2,t},Lo=(e,t)=>{No(e,4);let n=e.view.getUint32(e.bufferPos,t);return e.bufferPos+=4,n},J=e=>{No(e,4);let t=e.view.getUint32(e.bufferPos,!1);return e.bufferPos+=4,t},Ro=e=>{No(e,4);let t=e.view.getUint32(e.bufferPos,!0);return e.bufferPos+=4,t},zo=e=>{No(e,4);let t=e.view.getInt32(e.bufferPos,!1);return e.bufferPos+=4,t},Bo=e=>{No(e,4);let t=e.view.getInt32(e.bufferPos,!0);return e.bufferPos+=4,t},Vo=(e,t)=>{let n,r;return t?(n=Lo(e,!0),r=Lo(e,!0)):(r=Lo(e,!1),n=Lo(e,!1)),r*4294967296+n},Ho=e=>{let t=J(e),n=J(e);return t*4294967296+n},Uo=e=>{let t=zo(e),n=J(e);return t*4294967296+n},Wo=e=>{let t=Ro(e);return Bo(e)*4294967296+t},Go=e=>{No(e,4);let t=e.view.getFloat32(e.bufferPos,!1);return e.bufferPos+=4,t},Ko=e=>{No(e,8);let t=e.view.getFloat64(e.bufferPos,!1);return e.bufferPos+=8,t},Y=(e,t)=>{No(e,t);let n=``;for(let r=0;r<t;r++)n+=String.fromCharCode(e.bytes[e.bufferPos++]);return n},qo=(e,t,n)=>N.decode(G(e,t)).split(`
`).map(e=>e.trim()).filter(e=>e.length>0&&!n?.ignore?.(e)),Jo=async(e,t,n,r)=>{
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
let i=(e,t)=>e.objectType===t.objectType&&e.samplingFrequencyIndex===t.samplingFrequencyIndex&&e.channelConfiguration===t.channelConfiguration,a=e.requestSliceRange(t,7,n+9);if(I(a)&&(a=await a),!a)return null;for(let o=t;o<Math.min(t+n,a.end);o++){if(a.filePos=o,K(a)!==255)continue;a.filePos=o;let t=Yo(a);if(!t||r&&!i(t,r))continue;let n=o+t.frameLength;if(n===e.fileSize)return t;let s=e.requestSliceRange(n,7,9);I(s)&&(s=await s);let c=s&&Yo(s);if(c&&i(t,c))return t}return null},Yo=e=>{let t=e.filePos;if(e.remainingLength<7)return null;let n=new R(G(e,7));if(n.readBits(12)!==4095||(n.skipBits(1),n.readBits(2)!==0))return null;let r=n.readBits(1),i=n.readBits(2)+1,a=n.readBits(4);if(a>=Ot.length)return null;n.skipBits(1);let o=n.readBits(3);n.skipBits(1),n.skipBits(1),n.skipBits(1),n.skipBits(1);let s=n.readBits(13);n.skipBits(11);let c=n.readBits(2)+1;if(c!==1)return null;let l=null;if(r===0){if(e.remainingLength<2)return null;l=q(e)}return s<e.filePos-t?null:{objectType:i,samplingFrequencyIndex:a,channelConfiguration:o,frameLength:s,numberOfAacFrames:c,crcCheck:l,startPos:t}};
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
var X;(function(e){e[e.NON_IDR_SLICE=1]=`NON_IDR_SLICE`,e[e.SLICE_DPA=2]=`SLICE_DPA`,e[e.SLICE_DPB=3]=`SLICE_DPB`,e[e.SLICE_DPC=4]=`SLICE_DPC`,e[e.IDR=5]=`IDR`,e[e.SEI=6]=`SEI`,e[e.SPS=7]=`SPS`,e[e.PPS=8]=`PPS`,e[e.AUD=9]=`AUD`,e[e.SPS_EXT=13]=`SPS_EXT`})(X||={});var Z;(function(e){e[e.RASL_N=8]=`RASL_N`,e[e.RASL_R=9]=`RASL_R`,e[e.BLA_W_LP=16]=`BLA_W_LP`,e[e.RSV_IRAP_VCL23=23]=`RSV_IRAP_VCL23`,e[e.VPS_NUT=32]=`VPS_NUT`,e[e.SPS_NUT=33]=`SPS_NUT`,e[e.PPS_NUT=34]=`PPS_NUT`,e[e.AUD_NUT=35]=`AUD_NUT`,e[e.PREFIX_SEI_NUT=39]=`PREFIX_SEI_NUT`,e[e.SUFFIX_SEI_NUT=40]=`SUFFIX_SEI_NUT`})(Z||={});const Xo=function*(e){let t=0,n=-1;for(;t<e.length-2;){let r=e.indexOf(0,t);if(r===-1||r>=e.length-2)break;t=r;let i=0;t+3<e.length&&e[t+1]===0&&e[t+2]===0&&e[t+3]===1?i=4:e[t+1]===0&&e[t+2]===1&&(i=3),i===0?t++:(n!==-1&&t>n&&(yield{offset:n,length:t-n}),n=t+i,t=n)}n!==-1&&n<e.length&&(yield{offset:n,length:e.length-n})},Zo=function*(e,t){let n=0,r=new DataView(e.buffer,e.byteOffset,e.byteLength);for(;n+t<=e.length;){let e;t===1?e=r.getUint8(n):t===2?e=r.getUint16(n,!1):t===3?e=Pe(r,n,!1):(C(t===4),e=r.getUint32(n,!1)),n+=t,yield{offset:n,length:e},n+=e}},Qo=(e,t)=>{if(t.description){let n=(j(t.description)[4]&3)+1;return Zo(e,n)}return Xo(e)},$o=e=>e&31,es=e=>{let t=new Uint8Array(e.length),n=e.length,r=0;for(let i=0;i<n;i++)i+2<n&&e[i]===0&&e[i+1]===0&&e[i+2]===3?(t[r++]=0,t[r++]=0,i+=2):t[r++]=e[i];return t.subarray(0,r)},ts=e=>{let t=[],n=0;for(let r of e)n===2&&r<=3&&(t.push(3),n=0),t.push(r),n=r===0?n+1:0;return new Uint8Array(t)},ns=new Uint8Array([0,0,0,1]),rs=e=>{let t=e.reduce((e,t)=>e+ns.byteLength+t.byteLength,0),n=new Uint8Array(t),r=0;for(let t of e)n.set(ns,r),r+=ns.byteLength,n.set(t,r),r+=t.byteLength;return n},is=(e,t)=>{let n=e.reduce((e,n)=>e+t+n.byteLength,0),r=new Uint8Array(n),i=0;for(let n of e){let e=new DataView(r.buffer,r.byteOffset,r.byteLength);switch(t){case 1:e.setUint8(i,n.byteLength);break;case 2:e.setUint16(i,n.byteLength,!1);break;case 3:Fe(e,i,n.byteLength,!1);break;case 4:e.setUint32(i,n.byteLength,!1)}i+=t,r.set(n,i),i+=n.byteLength}return r},as=(e,t)=>{if(t.description){let n=(j(t.description)[4]&3)+1;return is(e,n)}return rs(e)},os=e=>{try{let t=[],n=[],r=[];for(let i of Xo(e)){let a=e.subarray(i.offset,i.offset+i.length),o=$o(a[0]);o===X.SPS&&t.length<31?t.push(a):o===X.PPS&&n.length<255?n.push(a):o===X.SPS_EXT&&r.length<255&&r.push(a)}if(t.length===0||n.length===0)return null;let i=t[0],a=ds(i);if(!a)return null;let o=ls(a.profileIdc);return{configurationVersion:1,avcProfileIndication:a.profileIdc,profileCompatibility:a.constraintFlags,avcLevelIndication:a.levelIdc,lengthSizeMinusOne:3,sequenceParameterSets:t,pictureParameterSets:n,chromaFormat:o?a.chromaFormatIdc:null,bitDepthLumaMinus8:o?a.bitDepthLumaMinus8:null,bitDepthChromaMinus8:o?a.bitDepthChromaMinus8:null,sequenceParameterSetExt:o?r:null}}catch(e){return L._error(`Error building AVC Decoder Configuration Record:`,e),null}},ss=e=>{let t=[];t.push(e.configurationVersion),t.push(e.avcProfileIndication),t.push(e.profileCompatibility),t.push(e.avcLevelIndication),t.push(252|e.lengthSizeMinusOne&3),t.push(224|e.sequenceParameterSets.length&31);for(let n of e.sequenceParameterSets){let e=n.byteLength;t.push(e>>8),t.push(e&255);for(let r=0;r<e;r++)t.push(n[r])}t.push(e.pictureParameterSets.length);for(let n of e.pictureParameterSets){let e=n.byteLength;t.push(e>>8),t.push(e&255);for(let r=0;r<e;r++)t.push(n[r])}if(ls(e.avcProfileIndication)&&e.chromaFormat!==null){C(e.bitDepthLumaMinus8!==null),C(e.bitDepthChromaMinus8!==null),C(e.sequenceParameterSetExt!==null),t.push(252|e.chromaFormat&3),t.push(248|e.bitDepthLumaMinus8&7),t.push(248|e.bitDepthChromaMinus8&7),t.push(e.sequenceParameterSetExt.length);for(let n of e.sequenceParameterSetExt){let e=n.byteLength;t.push(e>>8),t.push(e&255);for(let r=0;r<e;r++)t.push(n[r])}}return new Uint8Array(t)},cs=e=>{try{let t=M(e),n=0,r=t.getUint8(n++),i=t.getUint8(n++),a=t.getUint8(n++),o=t.getUint8(n++),s=t.getUint8(n++)&3,c=t.getUint8(n++)&31,l=[];for(let r=0;r<c;r++){let r=t.getUint16(n,!1);n+=2,l.push(e.subarray(n,n+r)),n+=r}let u=t.getUint8(n++),d=[];for(let r=0;r<u;r++){let r=t.getUint16(n,!1);n+=2,d.push(e.subarray(n,n+r)),n+=r}let f={configurationVersion:r,avcProfileIndication:i,profileCompatibility:a,avcLevelIndication:o,lengthSizeMinusOne:s,sequenceParameterSets:l,pictureParameterSets:d,chromaFormat:null,bitDepthLumaMinus8:null,bitDepthChromaMinus8:null,sequenceParameterSetExt:null};if(ls(i)&&n+4<=e.length){let r=t.getUint8(n++)&3,i=t.getUint8(n++)&7,a=t.getUint8(n++)&7,o=t.getUint8(n++);f.chromaFormat=r,f.bitDepthLumaMinus8=i,f.bitDepthChromaMinus8=a;let s=[];for(let r=0;r<o;r++){let r=t.getUint16(n,!1);n+=2,s.push(e.subarray(n,n+r)),n+=r}f.sequenceParameterSetExt=s}return f}catch(e){return L._error(`Error deserializing AVC Decoder Configuration Record:`,e),null}},ls=e=>e!==66&&e!==77&&e!==88,us={1:{num:1,den:1},2:{num:12,den:11},3:{num:10,den:11},4:{num:16,den:11},5:{num:40,den:33},6:{num:24,den:11},7:{num:20,den:11},8:{num:32,den:11},9:{num:80,den:33},10:{num:18,den:11},11:{num:15,den:11},12:{num:64,den:33},13:{num:160,den:99},14:{num:4,den:3},15:{num:3,den:2},16:{num:2,den:1}},ds=e=>{try{let t=es(e),n=new R(t);if(n.skipBits(1),n.skipBits(2),n.readBits(5)!==7)return null;let r=n.readAlignedByte(),i=n.readAlignedByte(),a=n.readAlignedByte();k(n);let o=1,s=0,c=0,l=0;if((r===100||r===110||r===122||r===244||r===44||r===83||r===86||r===118||r===128||r===138||r===139||r===134||r===135||r===144)&&(o=k(n),o===3&&(l=n.readBits(1)),s=k(n),c=k(n),n.skipBits(1),n.readBits(1))){for(let e=0;e<(o===3?12:8);e++)if(n.readBits(1)){let t=e<6?16:64,r=8,i=8;for(let e=0;e<t;e++){if(i!==0){let e=A(n);i=(r+e+256)%256}r=i===0?r:i}}}k(n);let u=k(n);if(u===0)k(n);else if(u===1){n.skipBits(1),A(n),A(n);let e=k(n);for(let t=0;t<e;t++)A(n)}let d=k(n);n.skipBits(1);let f=k(n),p=k(n),m=n.readBits(1);m||n.skipBits(1);let h=16*(f+1),g=16*(2-m)*(p+1),_=h,v=g;if(n.skipBits(1),n.readBits(1)){let e=k(n),t=k(n),r=k(n),i=k(n),a,s;if((l===0?o:0)===0)a=1,s=2-m;else{let e=o===3?1:2,t=o===1?2:1;a=e,s=t*(2-m)}_-=a*(e+t),v-=s*(r+i)}if(_<=0||v<=0)return null;let y=2,b=2,x=2,S=0,w={num:1,den:1},T=null,E=null,D=null,ee=null,te=n.pos;if(n.readBits(1)){if(n.readBits(1)){let e=n.readBits(8);if(e===255)w={num:n.readBits(16),den:n.readBits(16)};else{let t=us[e];t&&(w=t)}}n.readBits(1)&&n.skipBits(1),n.readBits(1)&&(n.skipBits(3),S=n.readBits(1),n.readBits(1)&&(y=n.readBits(8),b=n.readBits(8),x=n.readBits(8))),n.readBits(1)&&(k(n),k(n)),n.readBits(1)&&(n.skipBits(32),n.skipBits(32),n.skipBits(1));let e=n.readBits(1);e&&fs(n);let t=n.readBits(1);t&&fs(n),(e||t)&&n.skipBits(1),n.skipBits(1),D=n.pos,ee=n.readBits(1),ee&&(n.skipBits(1),k(n),k(n),k(n),k(n),T=Math.min(k(n),16),E=Math.min(k(n),16))}if(T===null){C(E===null);let e=i&16;if((r===44||r===86||r===100||r===110||r===122||r===244)&&e)T=0,E=0;else{let t=f+1,n=p+1,i=(2-m)*n,o=a===11&&e&&(r===66||r===77||r===88),s=xc.find(e=>e.level>=(o?10:a))??O(xc),c=Math.min(Math.floor(s.maxDpbMbs/(t*i)),16);T=c,E=Math.min(Math.max(c,d),16)}}return C(E!==null),{emulationUnpreventedBytes:t,profileIdc:r,constraintFlags:i,levelIdc:a,frameMbsOnlyFlag:m,chromaFormatIdc:o,bitDepthLumaMinus8:s,bitDepthChromaMinus8:c,codedWidth:h,codedHeight:g,displayWidth:_,displayHeight:v,pixelAspectRatio:w,colourPrimaries:y,matrixCoefficients:x,transferCharacteristics:b,fullRangeFlag:S,numReorderFrames:T,maxDecFrameBuffering:E,vuiParametersFlagBitOffset:te,bitstreamRestrictionFlagBitOffset:D,bitstreamRestrictionFlag:ee}}catch(e){return L._error(`Error parsing AVC SPS:`,e),null}},fs=e=>{let t=k(e);e.skipBits(4),e.skipBits(4);for(let n=0;n<=t;n++)k(e),k(e),e.skipBits(1);e.skipBits(5),e.skipBits(5),e.skipBits(5),e.skipBits(5)},ps=e=>{C(e.bitstreamRestrictionFlag!==1);let t=new Uint8Array(e.emulationUnpreventedBytes.byteLength+64),n=new R(e.emulationUnpreventedBytes),r=new R(t);e.bitstreamRestrictionFlag===null?(r.copyBits(e.vuiParametersFlagBitOffset,n),r.writeBits(1,1),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0),r.writeBits(1,0)):(C(e.bitstreamRestrictionFlagBitOffset!==null),r.copyBits(e.bitstreamRestrictionFlagBitOffset,n)),r.writeBits(1,1),r.writeBits(1,1),ce(r,2),ce(r,1),ce(r,16),ce(r,16),ce(r,e.numReorderFrames),ce(r,e.maxDecFrameBuffering),r.writeBits(1,1),r.writeBits((8-r.pos%8)%8,0);let i=r.pos/8;return C(Number.isInteger(i)),ts(t.subarray(0,i))},ms=(e,t)=>{if(t.description){let n=(j(t.description)[21]&3)+1;return is(e,n)}return rs(e)},hs=(e,t)=>{if(t.description){let n=(j(t.description)[21]&3)+1;return Zo(e,n)}return Xo(e)},gs=e=>e>>1&63,_s=e=>{try{let t=new R(es(e));t.skipBits(16),t.readBits(4);let n=t.readBits(3),r=t.readBits(1),{general_profile_space:i,general_tier_flag:a,general_profile_idc:o,general_profile_compatibility_flags:s,general_constraint_indicator_flags:c,general_level_idc:l}=ys(t,n);k(t);let u=k(t),d=0;u===3&&(d=t.readBits(1));let f=k(t),p=k(t),m=f,h=p;if(t.readBits(1)){let e=k(t),n=k(t),r=k(t),i=k(t),a=1,o=1,s=d===0?u:0;s===1?(a=2,o=2):s===2&&(a=2,o=1),m-=(e+n)*a,h-=(r+i)*o}if(m<=0||h<=0)return null;let g=k(t),_=k(t),v=k(t),y=t.readBits(1)?0:n,b=0;for(let e=y;e<=n;e++)k(t),b=k(t),k(t);k(t),k(t),k(t),k(t),k(t),k(t),t.readBits(1)&&t.readBits(1)&&bs(t),t.skipBits(1),t.skipBits(1),t.readBits(1)&&(t.skipBits(4),t.skipBits(4),k(t),k(t),t.skipBits(1));let x=k(t);if(xs(t,x),t.readBits(1)){let e=k(t);for(let n=0;n<e;n++)t.skipBits(v+4),t.skipBits(1)}t.skipBits(1),t.skipBits(1);let S=2,C=2,w=2,T=0,E=0,D={num:1,den:1};if(t.readBits(1)){let e=Cs(t,n);D=e.pixelAspectRatio,S=e.colourPrimaries,C=e.transferCharacteristics,w=e.matrixCoefficients,T=e.fullRangeFlag,E=e.minSpatialSegmentationIdc}return{displayWidth:m,displayHeight:h,pixelAspectRatio:D,colourPrimaries:S,transferCharacteristics:C,matrixCoefficients:w,fullRangeFlag:T,maxDecFrameBuffering:Math.min(b+1,16),spsMaxSubLayersMinus1:n,spsTemporalIdNestingFlag:r,generalProfileSpace:i,generalTierFlag:a,generalProfileIdc:o,generalProfileCompatibilityFlags:s,generalConstraintIndicatorFlags:c,generalLevelIdc:l,chromaFormatIdc:u,bitDepthLumaMinus8:g,bitDepthChromaMinus8:_,minSpatialSegmentationIdc:E}}catch(e){return L._error(`Error parsing HEVC SPS:`,e),null}},vs=e=>{try{let t=[],n=[],r=[],i=[],a=[],o=65535;for(let s of Xo(e)){let c=e.subarray(s.offset,s.offset+s.length),l=gs(c[0]);l===Z.VPS_NUT&&t.length<o?t.push(c):l===Z.SPS_NUT&&n.length<o?n.push(c):l===Z.PPS_NUT&&r.length<o?r.push(c):l===Z.PREFIX_SEI_NUT&&i.length<o?i.push(c):l===Z.SUFFIX_SEI_NUT&&a.length<o&&a.push(c)}if(n.length===0||r.length===0)return null;let s=_s(n[0]);if(!s)return null;let c=0;if(r.length>0){let e=r[0],t=new R(es(e));t.skipBits(16),k(t),k(t),t.skipBits(1),t.skipBits(1),t.skipBits(3),t.skipBits(1),t.skipBits(1),k(t),k(t),A(t),t.skipBits(1),t.skipBits(1),t.readBits(1)&&k(t),A(t),A(t),t.skipBits(1),t.skipBits(1),t.skipBits(1),t.skipBits(1);let n=t.readBits(1),i=t.readBits(1);c=!n&&!i?0:n&&!i?2:!n&&i?3:0}let l=[...t.length?[{arrayCompleteness:1,nalUnitType:Z.VPS_NUT,nalUnits:t}]:[],...n.length?[{arrayCompleteness:1,nalUnitType:Z.SPS_NUT,nalUnits:n}]:[],...r.length?[{arrayCompleteness:1,nalUnitType:Z.PPS_NUT,nalUnits:r}]:[],...i.length?[{arrayCompleteness:0,nalUnitType:Z.PREFIX_SEI_NUT,nalUnits:i}]:[],...a.length?[{arrayCompleteness:0,nalUnitType:Z.SUFFIX_SEI_NUT,nalUnits:a}]:[]];return{configurationVersion:1,generalProfileSpace:s.generalProfileSpace,generalTierFlag:s.generalTierFlag,generalProfileIdc:s.generalProfileIdc,generalProfileCompatibilityFlags:s.generalProfileCompatibilityFlags,generalConstraintIndicatorFlags:s.generalConstraintIndicatorFlags,generalLevelIdc:s.generalLevelIdc,minSpatialSegmentationIdc:s.minSpatialSegmentationIdc,parallelismType:c,chromaFormatIdc:s.chromaFormatIdc,bitDepthLumaMinus8:s.bitDepthLumaMinus8,bitDepthChromaMinus8:s.bitDepthChromaMinus8,avgFrameRate:0,constantFrameRate:0,numTemporalLayers:s.spsMaxSubLayersMinus1+1,temporalIdNested:s.spsTemporalIdNestingFlag,lengthSizeMinusOne:3,arrays:l}}catch(e){return L._error(`Error building HEVC Decoder Configuration Record:`,e),null}},ys=(e,t)=>{let n=e.readBits(2),r=e.readBits(1),i=e.readBits(5),a=0;for(let t=0;t<32;t++)a=a<<1|e.readBits(1);let o=/* @__PURE__ */ new Uint8Array(6);for(let t=0;t<6;t++)o[t]=e.readBits(8);let s=e.readBits(8),c=[],l=[];for(let n=0;n<t;n++)c.push(e.readBits(1)),l.push(e.readBits(1));if(t>0)for(let n=t;n<8;n++)e.skipBits(2);for(let n=0;n<t;n++)c[n]&&e.skipBits(88),l[n]&&e.skipBits(8);return{general_profile_space:n,general_tier_flag:r,general_profile_idc:i,general_profile_compatibility_flags:a,general_constraint_indicator_flags:o,general_level_idc:s}},bs=e=>{for(let t=0;t<4;t++)for(let n=0;n<(t===3?2:6);n++)if(!e.readBits(1))k(e);else{let n=Math.min(64,1<<4+(t<<1));t>1&&A(e);for(let t=0;t<n;t++)A(e)}},xs=(e,t)=>{let n=[];for(let r=0;r<t;r++)n[r]=Ss(e,r,t,n)},Ss=(e,t,n,r)=>{let i=0,a=0,o=0;if(t!==0&&(a=e.readBits(1)),a){o=t===n?t-(k(e)+1):t-1,e.readBits(1),k(e);let a=r[o]??0;for(let t=0;t<=a;t++)(e.readBits(1)||e.readBits(1))&&i++}else{let t=k(e),n=k(e);for(let n=0;n<t;n++)k(e),e.readBits(1);for(let t=0;t<n;t++)k(e),e.readBits(1);i=t+n}return i},Cs=(e,t)=>{let n=2,r=2,i=2,a=0,o=0,s={num:1,den:1};if(e.readBits(1)){let t=e.readBits(8);if(t===255)s={num:e.readBits(16),den:e.readBits(16)};else{let e=us[t];e&&(s=e)}}return e.readBits(1)&&e.readBits(1),e.readBits(1)&&(e.readBits(3),a=e.readBits(1),e.readBits(1)&&(n=e.readBits(8),r=e.readBits(8),i=e.readBits(8))),e.readBits(1)&&(k(e),k(e)),e.readBits(1),e.readBits(1),e.readBits(1),e.readBits(1)&&(k(e),k(e),k(e),k(e)),e.readBits(1)&&(e.readBits(32),e.readBits(32),e.readBits(1)&&k(e),e.readBits(1)&&ws(e,!0,t)),e.readBits(1)&&(e.readBits(1),e.readBits(1),e.readBits(1),o=k(e),k(e),k(e),k(e),k(e)),{pixelAspectRatio:s,colourPrimaries:n,transferCharacteristics:r,matrixCoefficients:i,fullRangeFlag:a,minSpatialSegmentationIdc:o}},ws=(e,t,n)=>{let r=!1,i=!1,a=!1;t&&(r=e.readBits(1)===1,i=e.readBits(1)===1,(r||i)&&(a=e.readBits(1)===1,a&&(e.readBits(8),e.readBits(5),e.readBits(1),e.readBits(5)),e.readBits(4),e.readBits(4),a&&e.readBits(4),e.readBits(5),e.readBits(5),e.readBits(5)));for(let t=0;t<=n;t++){let t=e.readBits(1)===1,n=!0;t||(n=e.readBits(1)===1);let o=!1;n?k(e):o=e.readBits(1)===1;let s=1;o||(s=k(e)+1),r&&Ts(e,s,a),i&&Ts(e,s,a)}},Ts=(e,t,n)=>{for(let r=0;r<t;r++)k(e),k(e),n&&(k(e),k(e)),e.readBits(1)},Es=e=>{try{let t=M(e),n=0,r=t.getUint8(n++),i=t.getUint8(n++),a=i>>6&3,o=i>>5&1,s=i&31,c=t.getUint32(n,!1);n+=4;let l=e.subarray(n,n+6);n+=6;let u=t.getUint8(n++),d=(t.getUint8(n++)&15)<<8|t.getUint8(n++),f=t.getUint8(n++)&3,p=t.getUint8(n++)&3,m=t.getUint8(n++)&7,h=t.getUint8(n++)&7,g=t.getUint16(n,!1);n+=2;let _=t.getUint8(n++),v=_>>6&3,y=_>>3&7,b=_>>2&1,x=_&3,S=t.getUint8(n++),C=[];for(let r=0;r<S;r++){let r=t.getUint8(n++),i=r>>7&1,a=r&63,o=t.getUint16(n,!1);n+=2;let s=[];for(let r=0;r<o;r++){let r=t.getUint16(n,!1);n+=2,s.push(e.subarray(n,n+r)),n+=r}C.push({arrayCompleteness:i,nalUnitType:a,nalUnits:s})}return{configurationVersion:r,generalProfileSpace:a,generalTierFlag:o,generalProfileIdc:s,generalProfileCompatibilityFlags:c,generalConstraintIndicatorFlags:l,generalLevelIdc:u,minSpatialSegmentationIdc:d,parallelismType:f,chromaFormatIdc:p,bitDepthLumaMinus8:m,bitDepthChromaMinus8:h,avgFrameRate:g,constantFrameRate:v,numTemporalLayers:y,temporalIdNested:b,lengthSizeMinusOne:x,arrays:C}}catch(e){return L._error(`Error deserializing HEVC Decoder Configuration Record:`,e),null}};var Ds;(function(e){e[e.audAllowed=0]=`audAllowed`,e[e.beforeFirstVcl=1]=`beforeFirstVcl`,e[e.afterFirstVcl=2]=`afterFirstVcl`,e[e.eoBitstreamAllowed=3]=`eoBitstreamAllowed`,e[e.noMoreDataAllowed=4]=`noMoreDataAllowed`})(Ds||={});const Os=(e,t)=>{let n=/* @__PURE__ */ new Set,r=Ds.audAllowed;for(let i of hs(e,t)){if(r===Ds.noMoreDataAllowed){n.add(i.offset);continue}let t=gs(e[i.offset]);if(r===Ds.eoBitstreamAllowed&&t!==37){n.add(i.offset);continue}let a=!1;t===35?r>Ds.audAllowed?a=!0:r=Ds.beforeFirstVcl:t<=31?r>Ds.afterFirstVcl?a=!0:r=Ds.afterFirstVcl:t===36?r===Ds.afterFirstVcl?r=Ds.eoBitstreamAllowed:a=!0:t===37?r<Ds.afterFirstVcl?a=!0:r=Ds.noMoreDataAllowed:t===32||t===33||t===34||t===39||t>=41&&t<=44||t>=48&&t<=55?r>Ds.beforeFirstVcl?a=!0:r=Ds.beforeFirstVcl:(t===38||t===40||t>=45&&t<=47||t>=56&&t<=63)&&r<Ds.afterFirstVcl&&(a=!0),a&&n.add(i.offset)}if(n.size===0)return null;let i=[];for(let r of hs(e,t))n.has(r.offset)||i.push(e.subarray(r.offset,r.offset+r.length));return ms(i,t)},ks={1:{colourPrimaries:5,transferCharacteristics:6,matrixCoefficients:5},2:{colourPrimaries:1,transferCharacteristics:1,matrixCoefficients:1},3:{colourPrimaries:6,transferCharacteristics:6,matrixCoefficients:6},4:{colourPrimaries:7,transferCharacteristics:7,matrixCoefficients:7},5:{colourPrimaries:9,transferCharacteristics:14,matrixCoefficients:9},7:{colourPrimaries:1,transferCharacteristics:13,matrixCoefficients:0}},As=e=>{let t=new R(e);if(t.readBits(2)!==2)return null;let n=t.readBits(1),r=(t.readBits(1)<<1)+n;if(r===3&&t.skipBits(1),t.readBits(1)===1||t.readBits(1)!==0||(t.skipBits(2),t.readBits(24)!==4817730))return null;let i=8;r>=2&&(i=t.readBits(1)?12:10);let a=t.readBits(3),o=0,s=0;if(a!==7){if(s=t.readBits(1),r===1||r===3){let e=t.readBits(1),n=t.readBits(1);o=!e&&!n?3:e&&!n?2:1,t.skipBits(1)}else o=1}else o=3,s=1,(r===1||r===3)&&t.skipBits(1);let c=t.readBits(16),l=t.readBits(16),u=(c+1)*(l+1),d=O(Sc).level;for(let e of Sc)if(u<=e.maxPictureSize){d=e.level;break}let f=ks[a],p=f?.colourPrimaries??2,m=f?.transferCharacteristics??2,h=f?.matrixCoefficients??2;return{profile:r,level:d,bitDepth:i,chromaSubsampling:o,videoFullRangeFlag:s,colourPrimaries:p,transferCharacteristics:m,matrixCoefficients:h}},js=e=>e.colourPrimaries!==2||e.transferCharacteristics!==2||e.matrixCoefficients!==2,Ms=function*(e){let t=new R(e),n=()=>{let e=0;for(let n=0;n<8;n++){let r=t.readAlignedByte();if(e+=(r&127)*2**(n*7),!(r&128))break;if(n===7&&r&128)return null}return e>2**32-1?null:e};for(;t.getBitsLeft()>=8;){t.skipBits(1);let r=t.readBits(4),i=t.readBits(1),a=t.readBits(1);t.skipBits(1),i&&t.skipBits(8);let o;if(a){let e=n();if(e===null)return;o=e}else o=Math.floor(t.getBitsLeft()/8);C(t.pos%8==0),yield{type:r,data:e.subarray(t.pos/8,t.pos/8+o)},t.skipBits(o*8)}},Ns=e=>{for(let{type:t,data:n}of Ms(e)){if(t!==1)continue;let e=new R(n),r=e.readBits(3);e.readBits(1);let i=e.readBits(1),a=0,o=0,s=0;if(i)a=e.readBits(5);else{let t=e.readBits(1),n=0;if(t){if(e.skipBits(32),e.skipBits(32),e.readBits(1)){let t=0;for(;t<32&&!e.readBits(1);)t++;t<32&&e.skipBits(t)}n=e.readBits(1),n&&(s=e.readBits(5),e.skipBits(32),e.skipBits(5),e.skipBits(5))}let r=e.readBits(1),i=e.readBits(5);for(let t=0;t<=i;t++){e.skipBits(12);let i=e.readBits(5);if(t===0&&(a=i),i>7){let n=e.readBits(1);t===0&&(o=n)}if(n&&e.readBits(1)){let t=s+1;e.skipBits(t),e.skipBits(t),e.skipBits(1)}r&&e.readBits(1)&&e.skipBits(4)}}let c=e.readBits(4),l=e.readBits(4),u=c+1;e.skipBits(u);let d=l+1;e.skipBits(d);let f=0;if(f=i?0:e.readBits(1),f&&(e.skipBits(4),e.skipBits(3)),e.skipBits(1),e.skipBits(1),e.skipBits(1),!i){e.skipBits(1),e.skipBits(1),e.skipBits(1),e.skipBits(1);let t=e.readBits(1);t&&(e.skipBits(1),e.skipBits(1));let n=e.readBits(1),r=0;r=n?2:e.readBits(1),r>0&&(e.readBits(1)||e.skipBits(1)),t&&e.skipBits(3)}e.skipBits(1),e.skipBits(1),e.skipBits(1);let p=e.readBits(1),m=8;r===2&&p?m=e.readBits(1)?12:10:r<=2&&(m=p?10:8);let h=0;r!==1&&(h=e.readBits(1));let g=2,_=2,v=2;e.readBits(1)&&(g=e.readBits(8),_=e.readBits(8),v=e.readBits(8));let y=0,b=1,x=1,S=0;return h?y=e.readBits(1):g===1&&_===13&&v===0?(y=1,b=0,x=0):(y=e.readBits(1),r===0?(b=1,x=1):r===1?(b=0,x=0):m===12?(b=e.readBits(1),x=b?e.readBits(1):0):(b=1,x=0),b&&x&&(S=e.readBits(2))),{profile:r,level:a,tier:o,bitDepth:m,monochrome:h,chromaSubsamplingX:b,chromaSubsamplingY:x,chromaSamplePosition:S,videoFullRangeFlag:y,colourPrimaries:g,transferCharacteristics:_,matrixCoefficients:v}}return null},Ps=e=>e.colourPrimaries!==2||e.transferCharacteristics!==2||e.matrixCoefficients!==2,Fs=e=>{if(e.length<28)return null;let t=M(e);return t.getUint32(4)!==1768124518||t.getUint16(8)<20?null:{fullRange:!1,colourPrimaries:t.getUint8(22),transferCharacteristics:t.getUint8(23),matrixCoefficients:t.getUint8(24)}},Is=e=>{if(e.byteLength<19)throw Error(`Invalid Opus identification header: too short.`);let t=M(e),n=t.getUint8(9),r=t.getUint16(10,!0),i=t.getUint32(12,!0),a=t.getInt16(16,!0),o=t.getUint8(18),s=null;return o&&(s=e.subarray(19)),{outputChannelCount:n,preSkip:r,inputSampleRate:i,outputGain:a,channelMappingFamily:o,channelMappingTable:s}},Ls=[480,960,1920,2880,480,960,1920,2880,480,960,1920,2880,480,960,480,960,120,240,480,960,120,240,480,960,120,240,480,960,120,240,480,960],Rs=e=>{let t=e[0]>>3,n=e[0]&3,r;return r=n===0?1:n===1||n===2?2:e[1]&63,{durationInSamples:Ls[t]*r}},zs=e=>{if(e.length<7)throw Error(`Setup header is too short.`);if(e[0]!==5)throw Error(`Wrong packet type in Setup header.`);if(String.fromCharCode(...e.slice(1,7))!==`vorbis`)throw Error(`Invalid packet signature in Setup header.`);let t=e.length,n=new Uint8Array(t);for(let r=0;r<t;r++)n[r]=e[t-1-r];let r=new R(n),i=0;for(;r.getBitsLeft()>97;)if(r.readBits(1)===1){i=r.pos;break}if(i===0)throw Error(`Invalid Setup header: framing bit not found.`);let a=0,o=!1,s=0;for(;r.getBitsLeft()>=97;){let e=r.pos,t=r.readBits(8),n=r.readBits(16),i=r.readBits(16);if(t>63||n!==0||i!==0){r.pos=e;break}if(r.skipBits(1),a++,a>64)break;r.clone().readBits(6)+1===a&&(o=!0,s=a)}if(!o)throw Error(`Invalid Setup header: mode header not found.`);if(s>63)throw Error(`Unsupported mode count: ${s}.`);let c=s;r.pos=0,r.skipBits(i);let l=Array(c).fill(0);for(let e=c-1;e>=0;e--)r.skipBits(40),l[e]=r.readBits(1);return{modeBlockflags:l}},Bs=(e,t,n)=>{switch(e){case`avc`:for(let e of Qo(n,t)){let t=n[e.offset],r=$o(t);if(r>=X.NON_IDR_SLICE&&r<=X.SLICE_DPC)return`delta`;if(r===X.IDR)return`key`;if(r===X.SEI&&!$e()){let t=n.subarray(e.offset,e.offset+e.length),r=es(t),i=1;do{let e=0;for(;;){let t=r[i++];if(t===void 0||(e+=t,t<255))break}let t=0;for(;;){let e=r[i++];if(e===void 0||(t+=e,e<255))break}if(e===6){let e=new R(r);e.pos=8*i;let t=-1;try{t=k(e)}catch{}let n=e.readBits(1);if(t===0&&n===1)return`key`}i+=t}while(i<r.length-1)}}return`delta`;case`hevc`:for(let e of hs(n,t)){let t=gs(n[e.offset]);if(t<Z.BLA_W_LP)return`delta`;if(t<=Z.RSV_IRAP_VCL23)return`key`}return`delta`;case`vp8`:return n[0]&1?`delta`:`key`;case`vp9`:{let e=new R(n);if(e.readBits(2)!==2)return null;let t=e.readBits(1);return(e.readBits(1)<<1)+t===3&&e.skipBits(1),e.readBits(1)?null:e.readBits(1)===0?`key`:`delta`}case`av1`:{let e=!1;for(let{type:t,data:r}of Ms(n))if(t===1){let t=new R(r);t.skipBits(4),e=!!t.readBits(1)}else if(t===3||t===6||t===7){if(e)return`key`;let t=new R(r);if(t.readBits(1))return null;let n=t.readBits(2),i=t.readBits(1);return n===0&&i===1?`key`:`delta`}return null}case`prores`:return`key`;default:Ne(e),C(!1)}},Vs=(e,t)=>{if(e===`vp8`)return t[0]>>4&1;if(e===`vp9`){let e=e=>{let t=new R(e);t.skipBits(2);let n=t.readBits(1),r=t.readBits(1);return n===1&&r===1&&t.skipBits(1),t.readBits(1)===1||(t.skipBits(1),t.readBits(1)===1)},n=t[t.length-1];if((n&224)==192){let r=(n&7)+1,i=(n>>3&3)+1,a=t.length-(2+r*i);if(t[a]===n){let n=0,o=0;for(let s=0;s<r;s++){let r=0;for(let e=0;e<i;e++)r+=t[a+1+s*i+e]*2**(8*e);e(t.subarray(o,o+r))&&n++,o+=r}return n}}return+!!e(t)}return 1},Hs=(e,t)=>e===`truehd`?(t.byteLength>=8?M(t).getUint32(4):null)===4168249274?`key`:`delta`:`key`,Us=(e,t,n,r)=>{let{sampleRate:i,numberOfChannels:a}=t;if(n.length===0)return 0;switch(e){case`aac`:{if(t.description){let e=jt(j(t.description));if(e.coreSampleRate===null)throw Error(`Invalid AAC sampling frequency index.`);return e.frameLength/e.coreSampleRate}if(n.length<7||n[0]!==255||n[1]>>4!=15)throw Error(`Invalid ADTS frame header.`);let e=Ot[n[2]>>2&15];if(e===void 0)throw Error(`Invalid AAC sampling frequency index.`);return 1024*((n[6]&3)+1)/e}case`opus`:return Rs(n).durationInSamples/Ac;case`mp3`:{if(n.length<4)throw Error(`Invalid MP3 frame header.`);let e=M(n).getUint32(0),{header:t}=Jt(e,null);if(!t)throw Error(`Invalid MP3 frame header.`);return t.audioSamplesInFrame/t.sampleRate}case`vorbis`:{C(t.description);let e=j(t.description),i=1,a=[];for(let t=0;t<2;t++){let t=0;for(;;){let n=e[i++];if(t+=n,n<255)break}a.push(t)}let o=M(e).getUint32(i+12,!0),s=e[i+28],c=e.subarray(i+a[0]+a[1]),l={codec:`vorbis`,vorbisInfo:{blocksizes:[1<<(s&15),1<<(s>>4)],modeBlockflags:zs(c).modeBlockflags},opusInfo:null},u=r?Lr(r,l,null).vorbisBlockSize:null,{durationInSamples:d}=Lr(n,l,u);return d/o}case`flac`:{if(n.length<4||(n[0]<<8|n[1])>>1!=32764)throw Error(`Invalid FLAC frame header.`);let e=Qr(n[2]>>4);if(e===null)throw Error(`Invalid FLAC block size.`);C(t.description);let r=j(t.description),i=r[18]<<12|r[19]<<4|r[20]>>4,a=$r(n[2]&15,i);if(a===null)throw Error(`Invalid FLAC sample rate.`);let o=Mo.tempFromBytes(n);o.skip(4),ei(o);let s=ti(o,e),c=ni(o,a);if(!c)throw Error(`Invalid FLAC sample rate.`);return s/c}case`ac3`:{let e=0,t=0;for(;t<n.length;){if(t+5>n.length||n[t]!==11||n[t+1]!==119)throw Error(`Invalid AC-3 syncframe.`);let r=n[t+4]>>6,i=n[t+4]&63;if(r===3||3*i>=Js.length)throw Error(`Invalid AC-3 syncframe.`);e+=Ys/Qt[r],t+=Js[3*i+r]}return e}case`eac3`:{let e=Qs(n);if(!e)throw Error(`Invalid E-AC-3 syncframes.`);let t=n[4]>>6,r=t===3?$t[n[4]>>4&3]:Qt[t];if(r===void 0)throw Error(`Invalid E-AC-3 sample rate.`);return 256*e.reduce((e,t)=>e+t.blockCount,0)/r}case`dts`:{if(n.length>=9&&M(n).getUint32(0)===2147385345){let e=((n[4]&1)<<6|n[5]>>2)+1,t=rc[n[8]>>2&15];if(t===0)throw Error(`Invalid DTS sample rate.`);return 32*e/t}let e=dc(n);if(!e)throw Error(`Invalid DTS frame.`);return e.sampleCount/e.sampleRate}case`truehd`:{let e=i%44100==0?44100:48e3,t=0,r=0;for(;r<n.length;){let i=r+2<=n.length?2*((n[r]&15)<<8|n[r+1]):0;if(i<4||r+i>n.length)throw Error(`Invalid TrueHD access unit.`);t+=40/e,r+=i}return t}case`pcm-s16`:case`pcm-s16be`:case`pcm-s24`:case`pcm-s24be`:case`pcm-s32`:case`pcm-s32be`:case`pcm-f32`:case`pcm-f32be`:case`pcm-f64`:case`pcm-f64be`:case`pcm-u8`:case`pcm-s8`:case`ulaw`:case`alaw`:return Math.floor(n.length/(Nc(e).sampleSize*a))/i;default:Ne(e),C(!1)}};var Ws;(function(e){e[e.STREAMINFO=0]=`STREAMINFO`,e[e.VORBIS_COMMENT=4]=`VORBIS_COMMENT`,e[e.PICTURE=6]=`PICTURE`})(Ws||={});const Gs=(e,t)=>{let n=M(e),r=0;if(e.length<4)return;let i=n.getUint32(r,!0);r+=4;let a=N.decode(e.subarray(r,r+i));if(r+=i,i>0&&(t.raw??={},t.raw.vendor??=a),r+4>e.length)return;let o=n.getUint32(r,!0);r+=4;for(let i=0;i<o&&!(r+4>e.length);i++){let i=n.getUint32(r,!0);r+=4;let a=N.decode(e.subarray(r,r+i));r+=i;let o=a.indexOf(`=`);if(o===-1)continue;let s=a.slice(0,o).toUpperCase(),c=a.slice(o+1);switch(t.raw??={},Array.isArray(t.raw[s])?t.raw[s].push(c):typeof t.raw[s]==`string`?t.raw[s]=[t.raw[s],c]:t.raw[s]??=c,s){case`TITLE`:t.title??=c;break;case`DESCRIPTION`:t.description??=c;break;case`ARTIST`:t.artist??=c;break;case`ALBUM`:t.album??=c;break;case`ALBUMARTIST`:t.albumArtist??=c;break;case`COMMENT`:t.comment??=c;break;case`LYRICS`:t.lyrics??=c;break;case`TRACKNUMBER`:{let e=c.split(`/`),n=Number.parseInt(e[0],10),r=e[1]&&Number.parseInt(e[1],10);Number.isInteger(n)&&n>0&&(t.trackNumber??=n),r&&Number.isInteger(r)&&r>0&&(t.tracksTotal??=r)}break;case`TRACKTOTAL`:{let e=Number.parseInt(c,10);Number.isInteger(e)&&e>0&&(t.tracksTotal??=e)}break;case`DISCNUMBER`:{let e=c.split(`/`),n=Number.parseInt(e[0],10),r=e[1]&&Number.parseInt(e[1],10);Number.isInteger(n)&&n>0&&(t.discNumber??=n),r&&Number.isInteger(r)&&r>0&&(t.discsTotal??=r)}break;case`DISCTOTAL`:{let e=Number.parseInt(c,10);Number.isInteger(e)&&e>0&&(t.discsTotal??=e)}break;case`DATE`:{let e=Ct(c);e&&(t.date??=e)}break;case`BPM`:{let e=Number.parseInt(c,10);Number.isInteger(e)&&e>0&&(t.beatsPerMinute??=e)}break;case`GENRE`:t.genre??=c;break;case`METADATA_BLOCK_PICTURE`:try{let e=ot(c),n=M(e),r=n.getUint32(0,!1),i=n.getUint32(4,!1),a=N.decode(e.subarray(8,8+i)),o=n.getUint32(8+i,!1),s=N.decode(e.subarray(12+i,12+i+o)),l=n.getUint32(i+o+28),u=e.subarray(i+o+32,i+o+32+l);t.images??=[],t.images.push({data:u,mimeType:a,kind:r===3?`coverFront`:r===4?`coverBack`:`unknown`,name:void 0,description:s||void 0})}catch{}}}},Ks=[2,1,2,3,3,4,4,5],qs=e=>{if(e.length<7||e[0]!==11||e[1]!==119)return null;let t=new R(e);t.skipBits(16),t.skipBits(16);let n=t.readBits(2);if(n===3)return null;let r=t.readBits(6),i=t.readBits(5);if(i>8)return null;let a=t.readBits(3),o=t.readBits(3);return o&1&&o!==1&&t.skipBits(2),o&4&&t.skipBits(2),o===2&&t.skipBits(2),{fscod:n,bsid:i,bsmod:a,acmod:o,lfeon:t.readBits(1),bitRateCode:Math.floor(r/2)}},Js=[128,138,192,128,140,192,160,174,240,160,176,240,192,208,288,192,210,288,224,242,336,224,244,336,256,278,384,256,280,384,320,348,480,320,350,480,384,416,576,384,418,576,448,486,672,448,488,672,512,556,768,512,558,768,640,696,960,640,698,960,768,834,1152,768,836,1152,896,974,1344,896,976,1344,1024,1114,1536,1024,1116,1536,1280,1392,1920,1280,1394,1920,1536,1670,2304,1536,1672,2304,1792,1950,2688,1792,1952,2688,2048,2228,3072,2048,2230,3072,2304,2506,3456,2304,2508,3456,2560,2786,3840,2560,2788,3840],Ys=1536;new Uint8Array([5,4,65,67,45,51]),new Uint8Array([5,4,69,65,67,51]);const Xs=[1,2,3,6],Zs=e=>{if(e.length<6||e[0]!==11||e[1]!==119)return null;let t=new R(e);t.skipBits(16);let n=t.readBits(2);if(t.skipBits(3),n!==0&&n!==2)return null;let r=t.readBits(11),i=t.readBits(2),a=0,o;i===3?(a=t.readBits(2),o=3):o=t.readBits(2);let s=t.readBits(3),c=t.readBits(1),l=t.readBits(5);if(l<11||l>16)return null;let u=Xs[o],d;d=i<3?Qt[i]/1e3:$t[a]/1e3;let f=Math.round((r+1)*d/(u*16)),p=0,m=0,h=2*(r+1);for(;h+2<=e.length&&(t.seekToByte(h),t.readBits(16)===2935&&t.readBits(2)===1);){t.skipBits(3);let e=t.readBits(11);t.skipBits(4);let n=t.readBits(3);if(t.skipBits(11),t.readBits(1)&&t.skipBits(8),n===0&&(t.skipBits(5),t.readBits(1)&&t.skipBits(8)),t.readBits(1)){let e=t.readBits(16);for(let t=0;t<8;t++)e&1<<10-t&&(m|=1<<t);e&2&&(m|=256)}p++,h+=2*(e+1)}return{dataRate:f,substreams:[{fscod:i,fscod2:a,bsid:l,bsmod:0,acmod:s,lfeon:c,numDepSub:p,chanLoc:m}]}},Qs=e=>{let t=[],n=0;for(;n<e.length;){if(n+6>e.length||e[n]!==11||e[n+1]!==119)return null;let r=e[n+2]>>6,i=(e[n+2]&7)<<8|e[n+3],a=e[n+4]>>6==3?3:e[n+4]>>4&3,o=e[n+5]>>3,s=2*(i+1);if(o<=10||n+s>e.length)return null;if(r===1){let e=O(t);if(!e)return null;e.size+=s}else t.push({offset:n,size:s,blockCount:Xs[a]});n+=s}return t},$s=e=>{if(e.length<2)return null;let t=new R(e),n=t.readBits(13),r=t.readBits(3),i=[];for(let n=0;n<=r&&!(Math.ceil(t.pos/8)+3>e.length);n++){let e=t.readBits(2),n=t.readBits(5);t.skipBits(1),t.skipBits(1);let r=t.readBits(3),a=t.readBits(3),o=t.readBits(1);t.skipBits(3);let s=t.readBits(4),c=0;s>0?c=t.readBits(9):t.skipBits(1),i.push({fscod:e,fscod2:null,bsid:n,bsmod:r,acmod:a,lfeon:o,numDepSub:s,chanLoc:c})}return i.length===0?null:{dataRate:n,substreams:i}},ec=e=>{let t=e.substreams[0];return C(t),t.fscod<3?Qt[t.fscod]:t.fscod2!==null&&t.fscod2<3?$t[t.fscod2]:null},tc=e=>{let t=e.substreams[0];C(t);let n=Ks[t.acmod]+t.lfeon;if(t.numDepSub>0){let e=[2,2,1,1,2,2,2,1,1];for(let r=0;r<9;r++)t.chanLoc&1<<r&&(n+=e[r])}return n},nc=4096,rc=[0,8e3,16e3,32e3,0,0,11025,22050,44100,0,0,12e3,24e3,48e3,96e3,192e3],ic=[32e3,56e3,64e3,96e3,112e3,128e3,192e3,224e3,256e3,32e4,384e3,448e3,512e3,576e3,64e4,768e3,96e4,1024e3,1152e3,128e4,1344e3,1408e3,1411200,1472e3,1536e3,192e4,2048e3,3072e3,384e4,0,0,0],ac=[16,16,20,20,0,24,24,0],oc=[1,2,2,2,2,3,3,4,4,5,6,6,6,7,8,8],sc=[1,2,2,2,2,3,18,19,6,7,518,323,83,519,582,535],cc=[32e3,44100,48e3,0],lc=[8e3,16e3,32e3,64e3,128e3,22050,44100,88200,176400,352800,12e3,24e3,48e3,96e3,192e3,384e3],uc=[512,1024,2048,4096],dc=e=>{let t=pc(e),n=M(e),r=t?Math.ceil(t.frameSize/4)*4:0,i=null;for(;r+4<=e.length&&n.getUint32(r)===1683496997;){let t=mc(e.subarray(r));if(!t)break;i??=t,r+=t.frameSize}if(t)return{frameSize:i?r:t.frameSize,sampleRate:t.sampleRate,numberOfChannels:t.numberOfChannels,sampleCount:t.sampleCount,channelLayout:t.channelLayout,pcmResolution:t.pcmResolution,bitRate:t.bitRate,core:t,hasExtensions:i!==null};if(!i?.asset)return null;let{asset:a}=i;return{frameSize:r,sampleRate:a.sampleRate,numberOfChannels:a.numberOfChannels,sampleCount:a.sampleCount,channelLayout:a.channelLayout,pcmResolution:a.pcmResolution,bitRate:0,core:null,hasExtensions:!0}},fc=e=>{let t=dc(e);return t?.core?t.hasExtensions?`dtsh`:`dtsc`:null},pc=e=>{if(e.length<18||e[0]!==127||e[1]!==254||e[2]!==128||e[3]!==1)return null;let t=new R(e);if(t.skipBits(32),t.skipBits(1),t.readBits(5)!==31)return null;let n=t.readBits(1),r=t.readBits(7)+1;if(r%8!=0)return null;let i=t.readBits(14)+1;if(i<96)return null;let a=t.readBits(6);if(a>=oc.length)return null;let o=rc[t.readBits(4)];if(o===0)return null;let s=ic[t.readBits(5)];if(t.readBits(1)!==0)return null;t.skipBits(4);let c=t.readBits(3),l=t.readBits(1);t.skipBits(1);let u=t.readBits(2);if(u===3)return null;t.skipBits(1),n&&t.skipBits(16),t.skipBits(7);let d=ac[t.readBits(3)];if(d===0)return null;let f=u!==0;return{frameSize:i,sampleRate:o,numberOfChannels:oc[a]+ +!!f,sampleCount:r*32,channelLayout:sc[a]|(f?8:0),amode:a,lfePresent:f,bitRate:s,pcmResolution:d,extAudioId:l?c:null}},mc=e=>{if(e.length<10||e[0]!==100||e[1]!==88||e[2]!==32||e[3]!==37)return null;let t=new R(e);t.skipBits(32),t.skipBits(8);let n=t.readBits(2),r=t.readBits(1),i=8+4*r,a=16+4*r;t.skipBits(i);let o=t.readBits(a)+1,s={frameSize:o,asset:null};if(!t.readBits(1))return s;let c=cc[t.readBits(2)],l=512*(t.readBits(3)+1);t.readBits(1)&&t.skipBits(36);let u=t.readBits(3)+1,d=t.readBits(3)+1,f=[];for(let e=0;e<u;e++)f.push(t.readBits(n+1));for(let e of f)t.skipBits(8*Ue(e));if(t.readBits(1)){t.skipBits(2);let e=t.readBits(2)+1<<2,n=t.readBits(2)+1;t.skipBits(n*e)}for(let e=0;e<d;e++)t.skipBits(a);t.skipBits(9),t.skipBits(3),t.readBits(1)&&t.skipBits(4),t.readBits(1)&&t.skipBits(24),t.readBits(1)&&t.skipBits(8*(t.readBits(10)+1));let p=t.readBits(5)+1,m=lc[t.readBits(4)],h=t.readBits(8)+1,g=0;if(t.readBits(1)&&(h>2&&t.skipBits(1),h>6&&t.skipBits(1),t.readBits(1))){let e=t.readBits(2)+1<<2;g=t.readBits(e)}return c===0||t.getBitsLeft()<0?s:{frameSize:o,asset:{sampleRate:m,numberOfChannels:h,sampleCount:Math.round(l*m/c),channelLayout:g,pcmResolution:p}}},hc=e=>{if(e.length<20)return null;let t=M(e),n=t.getUint32(0);if(n===0)return null;let r=new R(e);r.seekToByte(13);let i=r.readBits(2);r.skipBits(5);let a=r.readBits(1),o=r.readBits(6);r.skipBits(14),r.skipBits(1),r.skipBits(3);let s=r.readBits(16),c=null;return s===0?o<oc.length&&(c=oc[o]+a):c=gc(s),{sampleRate:n,maxBitrate:t.getUint32(4),avgBitrate:t.getUint32(8),pcmSampleDepth:e[12],sampleCount:uc[i],channelLayout:s,numberOfChannels:c}},gc=e=>Ue(e)+Ue(e&44646),_c=[`avc`,`hevc`,`vp9`,`av1`,`vp8`,`prores`],vc=[`pcm-s16`,`pcm-s16be`,`pcm-s24`,`pcm-s24be`,`pcm-s32`,`pcm-s32be`,`pcm-f32`,`pcm-f32be`,`pcm-f64`,`pcm-f64be`,`pcm-u8`,`pcm-s8`,`ulaw`,`alaw`],yc=[`aac`,`opus`,`mp3`,`vorbis`,`flac`,`ac3`,`eac3`,`dts`,`truehd`,...vc],bc=[`truehd`],xc=[{maxMacroblocks:99,maxBitrate:64e3,maxDpbMbs:396,level:10},{maxMacroblocks:396,maxBitrate:192e3,maxDpbMbs:900,level:11},{maxMacroblocks:396,maxBitrate:384e3,maxDpbMbs:2376,level:12},{maxMacroblocks:396,maxBitrate:768e3,maxDpbMbs:2376,level:13},{maxMacroblocks:396,maxBitrate:2e6,maxDpbMbs:2376,level:20},{maxMacroblocks:792,maxBitrate:4e6,maxDpbMbs:4752,level:21},{maxMacroblocks:1620,maxBitrate:4e6,maxDpbMbs:8100,level:22},{maxMacroblocks:1620,maxBitrate:1e7,maxDpbMbs:8100,level:30},{maxMacroblocks:3600,maxBitrate:14e6,maxDpbMbs:18e3,level:31},{maxMacroblocks:5120,maxBitrate:2e7,maxDpbMbs:20480,level:32},{maxMacroblocks:8192,maxBitrate:2e7,maxDpbMbs:32768,level:40},{maxMacroblocks:8192,maxBitrate:5e7,maxDpbMbs:32768,level:41},{maxMacroblocks:8704,maxBitrate:5e7,maxDpbMbs:34816,level:42},{maxMacroblocks:22080,maxBitrate:135e6,maxDpbMbs:110400,level:50},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:51},{maxMacroblocks:36864,maxBitrate:24e7,maxDpbMbs:184320,level:52},{maxMacroblocks:139264,maxBitrate:24e7,maxDpbMbs:696320,level:60},{maxMacroblocks:139264,maxBitrate:48e7,maxDpbMbs:696320,level:61},{maxMacroblocks:139264,maxBitrate:8e8,maxDpbMbs:696320,level:62}],Sc=[{maxPictureSize:36864,maxBitrate:2e5,level:10},{maxPictureSize:73728,maxBitrate:8e5,level:11},{maxPictureSize:122880,maxBitrate:18e5,level:20},{maxPictureSize:245760,maxBitrate:36e5,level:21},{maxPictureSize:552960,maxBitrate:72e5,level:30},{maxPictureSize:983040,maxBitrate:12e6,level:31},{maxPictureSize:2228224,maxBitrate:18e6,level:40},{maxPictureSize:2228224,maxBitrate:3e7,level:41},{maxPictureSize:8912896,maxBitrate:6e7,level:50},{maxPictureSize:8912896,maxBitrate:12e7,level:51},{maxPictureSize:8912896,maxBitrate:18e7,level:52},{maxPictureSize:35651584,maxBitrate:18e7,level:60},{maxPictureSize:35651584,maxBitrate:24e7,level:61},{maxPictureSize:35651584,maxBitrate:48e7,level:62}],Cc=[{maxPictureSize:147456,maxHSize:2048,maxVSize:1152,maxBitrate:15e5,tier:`M`,level:0},{maxPictureSize:278784,maxHSize:2816,maxVSize:1584,maxBitrate:3e6,tier:`M`,level:1},{maxPictureSize:665856,maxHSize:4352,maxVSize:2448,maxBitrate:6e6,tier:`M`,level:4},{maxPictureSize:1065024,maxHSize:5504,maxVSize:3096,maxBitrate:1e7,tier:`M`,level:5},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:12e6,tier:`M`,level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:3e7,tier:`H`,level:8},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:2e7,tier:`M`,level:9},{maxPictureSize:2359296,maxHSize:6144,maxVSize:3456,maxBitrate:5e7,tier:`H`,level:9},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:3e7,tier:`M`,level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:1e8,tier:`H`,level:12},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:4e7,tier:`M`,level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:16e7,tier:`H`,level:13},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:`M`,level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:`H`,level:14},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:6e7,tier:`M`,level:15},{maxPictureSize:8912896,maxHSize:8192,maxVSize:4352,maxBitrate:24e7,tier:`H`,level:15},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:6e7,tier:`M`,level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:24e7,tier:`H`,level:16},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:1e8,tier:`M`,level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:48e7,tier:`H`,level:17},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:`M`,level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:`H`,level:18},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:16e7,tier:`M`,level:19},{maxPictureSize:35651584,maxHSize:16384,maxVSize:8704,maxBitrate:8e8,tier:`H`,level:19}],wc=[`ap4x`,`ap4h`,`apch`,`apcn`,`apcs`,`apco`],Tc=[`dtsc`,`dtsh`,`dtsl`,`dtse`],Ec=e=>{
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
let{codec:t,codecDescription:n,colorSpace:r,avcCodecInfo:i,hevcCodecInfo:a,vp9CodecInfo:o,av1CodecInfo:s,proresFormat:c}=e;if(t===`avc`){if(C(e.avcType!==null),i){let t=new Uint8Array([i.avcProfileIndication,i.profileCompatibility,i.avcLevelIndication]);return`avc${e.avcType}.${Ce(t)}`}if(!n||n.byteLength<4)throw TypeError(`AVC decoder description is not provided or is not at least 4 bytes long.`);return`avc${e.avcType}.${Ce(n.subarray(1,4))}`}if(t===`hevc`){C(e.hevcType!==null);let t,r,i,o,s,c;if(a)t=a.generalProfileSpace,r=a.generalProfileIdc,i=Te(a.generalProfileCompatibilityFlags),o=a.generalTierFlag,s=a.generalLevelIdc,c=[...a.generalConstraintIndicatorFlags];else{if(!n||n.byteLength<23)throw TypeError(`HEVC decoder description is not provided or is not at least 23 bytes long.`);let e=M(n),a=e.getUint8(1);t=a>>6&3,r=a&31,i=Te(e.getUint32(2)),o=a>>5&1,s=e.getUint8(12),c=[];for(let t=0;t<6;t++)c.push(e.getUint8(6+t))}let l=`${e.hevcType}.`;for(l+=[``,`A`,`B`,`C`][t]+r,l+=`.`,l+=i.toString(16).toUpperCase(),l+=`.`,l+=o===0?`L`:`H`,l+=s;c.length>0&&c[c.length-1]===0;)c.pop();return c.length>0&&(l+=`.`,l+=c.map(e=>e.toString(16).toUpperCase()).join(`.`)),l}if(t===`vp8`)return`vp8`;if(t===`vp9`){let t=e.width*e.height,n=O(Sc).level;for(let e of Sc)if(t<=e.maxPictureSize){n=e.level;break}if(!o)return`vp09.00.${n.toString().padStart(2,`0`)}.08`;let r=o.profile.toString().padStart(2,`0`),i=(o.level===0?n:o.level).toString().padStart(2,`0`),a=o.bitDepth.toString().padStart(2,`0`),s=o.chromaSubsampling.toString().padStart(2,`0`),c=o.colourPrimaries.toString().padStart(2,`0`),l=o.transferCharacteristics.toString().padStart(2,`0`),u=o.matrixCoefficients.toString().padStart(2,`0`),d=o.videoFullRangeFlag.toString().padStart(2,`0`),f=`vp09.${r}.${i}.${a}.${s}`;return f+=`.${c}.${l}.${u}.${d}`,f.endsWith(`.01.01.01.01.00`)&&(f=f.slice(0,-15)),f}if(t===`av1`){if(!s){let t=e.width*e.height,n=O(Cc).level;for(let r of Cc)if(t<=r.maxPictureSize&&e.width<=r.maxHSize&&e.height<=r.maxVSize){n=r.level;break}return`av01.0.${n.toString().padStart(2,`0`)}M.08`}let t=s.profile,n=s.level.toString().padStart(2,`0`),i=s.tier?`H`:`M`,a=s.bitDepth.toString().padStart(2,`0`),o=s.monochrome?`1`:`0`,c=100*s.chromaSubsamplingX+10*s.chromaSubsamplingY+1*(s.chromaSubsamplingX&&s.chromaSubsamplingY?s.chromaSamplePosition:0),l,u,d,f;Ps(s)?(l=s.colourPrimaries,u=s.transferCharacteristics,d=s.matrixCoefficients,f=s.videoFullRangeFlag):(l=r?.primaries?fe[r.primaries]:1,u=r?.transfer?me[r.transfer]:1,d=r?.matrix?ge[r.matrix]:1,f=+!!r?.fullRange);let p=`av01.${t}.${n}${i}.${a}`;return p+=`.${o}.${c.toString().padStart(3,`0`)}`,p+=`.${l.toString().padStart(2,`0`)}`,p+=`.${u.toString().padStart(2,`0`)}`,p+=`.${d.toString().padStart(2,`0`)}`,p+=`.${f}`,p.endsWith(`.0.110.01.01.01.0`)&&(p=p.slice(0,-17)),p}if(t===`prores`)return c??`apch`;throw t!==null&&Ne(t),TypeError(`Unhandled codec '${t}'.`)},Dc=e=>{switch(e.codec){case`avc`:{let t=e.avcCodecInfo?.sequenceParameterSets[0];if(!t&&e.codecDescription&&(t=cs(e.codecDescription)?.sequenceParameterSets[0]),t){let e=ds(t);if(e)return{primaries:pe[e.colourPrimaries],transfer:he[e.transferCharacteristics],matrix:_e[e.matrixCoefficients],fullRange:!!e.fullRangeFlag}}}break;case`hevc`:{let t=e.hevcCodecInfo?.arrays.find(e=>e.nalUnitType===Z.SPS_NUT)?.nalUnits[0];if(!t&&e.codecDescription&&(t=Es(e.codecDescription)?.arrays.find(e=>e.nalUnitType===Z.SPS_NUT)?.nalUnits[0]),t){let e=_s(t);if(e)return{primaries:pe[e.colourPrimaries],transfer:he[e.transferCharacteristics],matrix:_e[e.matrixCoefficients],fullRange:!!e.fullRangeFlag}}}break;case`vp8`:break;case`vp9`:if(e.vp9CodecInfo)return{primaries:pe[e.vp9CodecInfo.colourPrimaries],transfer:he[e.vp9CodecInfo.transferCharacteristics],matrix:_e[e.vp9CodecInfo.matrixCoefficients],fullRange:!!e.vp9CodecInfo.videoFullRangeFlag};break;case`av1`:if(e.av1CodecInfo)return{primaries:pe[e.av1CodecInfo.colourPrimaries],transfer:he[e.av1CodecInfo.transferCharacteristics],matrix:_e[e.av1CodecInfo.matrixCoefficients],fullRange:!!e.av1CodecInfo.videoFullRangeFlag};break;case`prores`:if(e.proresCodecInfo)return{primaries:pe[e.proresCodecInfo.colourPrimaries],transfer:he[e.proresCodecInfo.transferCharacteristics],matrix:e.proresCodecInfo.matrixCoefficients===0?void 0:_e[e.proresCodecInfo.matrixCoefficients],fullRange:e.proresCodecInfo.fullRange}}return{primaries:void 0,transfer:void 0,matrix:void 0,fullRange:void 0}},Oc=e=>{let{codec:t,codecDescription:n,aacCodecInfo:r,dtsFormat:i}=e;if(t===`aac`){if(!r)throw TypeError(`AAC codec info must be provided.`);if(r.isMpeg2)return`mp4a.67`;{let e;return e=r.objectType===null?jt(n).objectType:r.objectType,`mp4a.40.${e}`}}if(t===`mp3`)return`mp3`;if(t===`opus`)return`opus`;if(t===`vorbis`)return`vorbis`;if(t===`flac`)return`flac`;if(t===`ac3`)return`ac-3`;if(t===`eac3`)return`ec-3`;if(t===`dts`)return i??`dtsc`;if(t===`truehd`)return`mlpa`;if(t&&vc.includes(t))return t;throw TypeError(`Unhandled codec '${t}'.`)},kc=(e,t)=>{switch(e){case`aac`:{if(!t.description)return 1024/t.sampleRate;let e=jt(j(t.description));if(e.coreSampleRate===null)throw Error(`Invalid AAC sampling frequency index.`);return(e.sbrPresent?3:1)*e.frameLength/e.coreSampleRate}case`opus`:return jc;case`mp3`:{let{sampleRate:e,numberOfChannels:n}=t,r=e>=32e3,i=r?1152:576,a=r?32e3:8e3,o=r?511:255,s=r?n===1?17:32:n===1?9:17,c=Math.floor(i/8*a/e)-4-s;return(1+Math.ceil(o/c))*i/e}case`vorbis`:{C(t.description);let e=j(t.description),n=1,r=2;for(;r>0;)e[n++]<255&&r--;return(1<<(e[n+28]>>4))/2/t.sampleRate}case`ac3`:case`eac3`:return 256/t.sampleRate;case`dts`:return 512/t.sampleRate;case`flac`:case`truehd`:case`pcm-s16`:case`pcm-s16be`:case`pcm-s24`:case`pcm-s24be`:case`pcm-s32`:case`pcm-s32be`:case`pcm-f32`:case`pcm-f32be`:case`pcm-f64`:case`pcm-f64be`:case`pcm-u8`:case`pcm-s8`:case`ulaw`:case`alaw`:return 0;default:Ne(e),C(!1)}},Ac=48e3,jc=.4,Mc=/^pcm-([usf])(\d+)(be)?$/,Nc=e=>{if(C(vc.includes(e)),e===`ulaw`)return{dataType:`ulaw`,sampleSize:1,littleEndian:!0,silentValue:255};if(e===`alaw`)return{dataType:`alaw`,sampleSize:1,littleEndian:!0,silentValue:213};let t=Mc.exec(e);C(t);let n;n=t[1]===`u`?`unsigned`:t[1]===`s`?`signed`:`float`;let r=Number(t[2])/8,i=t[3]!==`be`;return{dataType:n,sampleSize:r,littleEndian:i,silentValue:e===`pcm-u8`?128:0}},Pc=e=>e.startsWith(`avc1`)||e.startsWith(`avc3`)?`avc`:e.startsWith(`hev1`)||e.startsWith(`hvc1`)?`hevc`:e===`vp8`?`vp8`:e.startsWith(`vp09`)?`vp9`:e.startsWith(`av01`)?`av1`:wc.includes(e)?`prores`:e===`mp3`||e===`mp4a.69`||e===`mp4a.6B`||e===`mp4a.6b`||e===`mp4a.40.34`?`mp3`:e.startsWith(`mp4a.40.`)||e===`mp4a.67`?`aac`:e===`opus`||e===`Opus`?`opus`:e===`vorbis`?`vorbis`:e===`flac`||e===`fLaC`?`flac`:e===`ac-3`||e===`ac3`?`ac3`:e===`ec-3`||e===`eac3`?`eac3`:Tc.includes(e)?`dts`:e===`mlpa`?`truehd`:e===`ulaw`?`ulaw`:e===`alaw`?`alaw`:Mc.test(e)?e:e===`webvtt`?`webvtt`:null;[...wc];
/*!
* Copyright (c) 2026-present, Vanilagy and contributors
*
* This Source Code Form is subject to the terms of the Mozilla Public
* License, v. 2.0. If a copy of the MPL was not distributed with this
* file, You can obtain one at https://mozilla.org/MPL/2.0/.
*/
const Fc=Symbol.for(`mediabunny loaded`);globalThis[Fc]&&L._error(`[WARNING]
Mediabunny was loaded twice. This will likely cause Mediabunny not to work correctly. Check if multiple dependencies are importing different versions of Mediabunny, or if something is being bundled incorrectly.`),globalThis[Fc]=!0;const Ic=[96,160,160],Lc=128*Ic[0]*Ic[1]*Ic[2];async function Rc(e,t){let n=Ic,r=await navigator.gpu.requestAdapter(),i=r.limits,a=Lc,o=await r.requestDevice({requiredFeatures:[`shader-f16`],requiredLimits:{maxStorageBufferBindingSize:Math.min(a,i.maxStorageBufferBindingSize),maxBufferSize:Math.max(268435456,Math.min(a,i.maxBufferSize))}}),s={};o.lost.then(e=>s.why=e.message||e.reason),o.onuncapturederror=e=>{s.err??=e.error.message.slice(0,600)};let c=GPUBufferUsage,l=(e,t=c.STORAGE|c.COPY_DST|c.COPY_SRC)=>o.createBuffer({size:e,usage:t}),u=n=>{let[r,i]=e[n],a=l(i);return o.queue.writeBuffer(a,0,t,r,i),a},d=[n];for(let e=1;e<6;e++)d.push(d[e-1].map((t,n)=>e===5&&n===0?t:t/2));let f=(e,t)=>l(Math.ceil(e/4)*8*d[t][0]*d[t][1]*d[t][2]),p=e=>o.createComputePipeline({layout:`auto`,compute:{module:o.createShaderModule({code:e}),entryPoint:`main`}}),m=(e,t)=>o.createBindGroup({layout:e.getBindGroupLayout(0),entries:t.map((e,t)=>({binding:t,resource:{buffer:e}}))}),h=[],g=e=>{let t=l(16,c.UNIFORM|c.COPY_DST);return o.queue.writeBuffer(t,0,new Uint32Array(e)),t},_=(t,n,r,i,a,o)=>{let{i:s,o:c}=e[t],l=Math.ceil(s/4),f=Math.ceil(c/4),_=d[r],v=d[i],y=v.map((e,t)=>_[t]/e),b=``;for(let e=0;e<3;e++)for(let t=0;t<3;t++)b+=`{let r=b+rz[${e}]+ry[${t}]; let m=mz[${e}]*my[${t}]; a+=m*(mx0*(w[k+${e*9+t*3}]*X[r+x0])+w[k+${e*9+t*3+1}]*X[r+x1]+mx2*(w[k+${e*9+t*3+2}]*X[r+x2]));}\n`;let x=p(`enable f16;
@group(0)@binding(0) var<storage,read> X:array<vec4<f16>>;@group(0)@binding(1) var<storage,read> w:array<mat4x4<f16>>;@group(0)@binding(2) var<storage,read> B:array<vec4<f32>>;@group(0)@binding(3) var<storage,read_write> Y:array<vec4<f16>>;@group(0)@binding(4) var<uniform> u:vec4<u32>;
const D=${_[0]};const H=${_[1]};const Wd=${_[2]};
@compute @workgroup_size(8,8,4) fn main(@builtin(global_invocation_id) g:vec3<u32>){
 let q=g.z+u.x; let o=q/${v[0]}u; let oz=q%${v[0]}u; if(g.x>=${v[2]}u||g.y>=${v[1]}u||g.z>=u.y){return;}
 let c=vec3<i32>(i32(g.x)*${y[2]},i32(g.y)*${y[1]},i32(oz)*${y[0]});
 let rz=array<u32,3>(u32(max(c.z-1,0)*H*Wd),u32(c.z*H*Wd),u32(min(c.z+1,D-1)*H*Wd)); let ry=array<u32,3>(u32(max(c.y-1,0)*Wd),u32(c.y*Wd),u32(min(c.y+1,H-1)*Wd));
 let mz=array<f16,3>(f16(c.z>0),1.0h,f16(c.z<D-1)); let my=array<f16,3>(f16(c.y>0),1.0h,f16(c.y<H-1)); let mx0=f16(c.x>0); let mx2=f16(c.x<Wd-1);
 let x0=u32(max(c.x-1,0)); let x1=u32(c.x); let x2=u32(min(c.x+1,Wd-1));
 var a=vec4<f16>(); var k=o*${l*27}u; var b=0u;
 for(var s=0u;s<${l}u;s++){\n${b} k+=27u; b+=u32(D*H*Wd);}
 Y[((o*${v[0]}u+oz)*${v[1]}u+g.y)*${v[2]}u+g.x]=a+vec4<f16>(B[o]);}`),S=f*v[0],C=l*4*27*4*v[1]*v[2],w=Math.max(4,Math.floor(12e9/C/4)*4),T=u(t+`.w`),E=u(t+`.b`);for(let e=0;e<S;e+=w){let r=Math.min(w,S-e);h.push({n:t,p:x,g:m(x,[n,T,E,a,g([e,r,0,0])]),d:[Math.ceil(v[2]/8),Math.ceil(v[1]/8),Math.ceil(r/4)]})}},v=(e,t,n,r)=>{let[i,a,o]=d[n],s=l(r*i*a*32),c=l(r*i*32),f=l(r*32),g=`array<vec4<f32>>`,_=p(`enable f16;
@group(0)@binding(0) var<storage,read> Y:array<vec4<f16>>;@group(0)@binding(1) var<storage,read_write> R:${g};
@compute @workgroup_size(8,8) fn main(@builtin(global_invocation_id) g:vec3<u32>){ if(g.x>=${a}u||g.y>=${r*i}u){return;} let r=g.y*${a}u+g.x; var s=vec4<f32>(); var q=vec4<f32>(); for(var i=0u;i<${o}u;i++){let v=vec4<f32>(Y[r*${o}u+i]); s+=v; q+=v*v;} R[2u*r]=s/${o}.0; R[2u*r+1u]=q/${o}.0;}`),v=e=>p(`@group(0)@binding(0) var<storage,read> R:${g};@group(0)@binding(1) var<storage,read_write> Q:${g};
@compute @workgroup_size(8) fn main(@builtin(global_invocation_id) g:vec3<u32>){ if(2u*g.x>=arrayLength(&Q)){return;} var s=vec4<f32>(); var q=vec4<f32>(); for(var i=0u;i<${e}u;i++){let r=g.x*${e}u+i; s+=R[2u*r]; q+=R[2u*r+1u];} Q[2u*g.x]=s/${e}.0; Q[2u*g.x+1u]=q/${e}.0;}`),y=v(a),b=v(i),x=p(`enable f16;
@group(0)@binding(0) var<storage,read_write> Y:array<vec4<f16>>;@group(0)@binding(1) var<storage,read> M:${g};@group(0)@binding(2) var<storage,read> N:${g};
@compute @workgroup_size(8,8,4) fn main(@builtin(global_invocation_id) g:vec3<u32>){ if(g.x>=${o}u||g.y>=${a}u||g.z>=${r*i}u){return;} let o=g.z/${i}u; let i=(g.z*${a}u+g.y)*${o}u+g.x; let m=M[2u*o]; let sd=inverseSqrt(max(M[2u*o+1u]-m*m,vec4<f32>())+1e-5); let v=(vec4<f32>(Y[i])-m)*sd*N[2u*o]+N[2u*o+1u]; Y[i]=vec4<f16>(select(v*0.01,v,v>=vec4<f32>()));}`);h.push({n:`norm`,p:_,g:m(_,[t,s]),d:[Math.ceil(a/8),Math.ceil(r*i/8)]},{n:`norm`,p:y,g:m(y,[s,c]),d:[Math.ceil(r*i/8)]},{n:`norm`,p:b,g:m(b,[c,f]),d:[Math.ceil(r/8)]},{n:`norm`,p:x,g:m(x,[t,f,u(e+`.n`)]),d:[Math.ceil(o/8),Math.ceil(a/8),Math.ceil(r*i/4)]})},y=(t,n,r,i,a)=>{let{i:o,o:s}=e[t],c=o/4,l=s/4,f=d[r],g=d[i],_=g.map((e,t)=>e/f[t]),v=p(`enable f16;
@group(0)@binding(0) var<storage,read> X:array<vec4<f16>>;@group(0)@binding(1) var<storage,read> w:array<mat4x4<f16>>;@group(0)@binding(2) var<storage,read> B:array<vec4<f32>>;@group(0)@binding(3) var<storage,read_write> Y:array<vec4<f16>>;
@compute @workgroup_size(8,8,4) fn main(@builtin(global_invocation_id) g:vec3<u32>){ if(g.x>=${g[2]}u||g.y>=${g[1]}u||g.z>=${l*g[0]}u){return;} let o=g.z/${g[0]}u; let z=g.z%${g[0]}u; let r=((z/${_[0]}u)*${f[1]}u+g.y/${_[1]}u)*${f[2]}u+g.x/${_[2]}u; let q=((z%${_[0]}u)*${_[1]}u+g.y%${_[1]}u)*${_[2]}u+g.x%${_[2]}u; var a=vec4<f16>(); for(var s=0u;s<${c}u;s++){a+=w[(o*${c}u+s)*${_[0]*_[1]*_[2]}u+q]*X[s*${f[0]*f[1]*f[2]}u+r];} Y[(g.z*${g[1]}u+g.y)*${g[2]}u+g.x]=a+vec4<f16>(B[o]);}`);h.push({n:t,p:v,g:m(v,[n,u(t+`.w`),u(t+`.b`),a]),d:[Math.ceil(g[2]/8),Math.ceil(g[1]/8),Math.ceil(l*g[0]/4)]})},b=[32,64,128,256,320,320],x=b.map((e,t)=>f(e,t)),S=b.map((e,t)=>f(e,t)),C=f(4,0),w=C;for(let e=0;e<6;e++)_(`e${e}0`,w,e?e-1:0,e,x[e]),v(`e${e}0`,x[e],e,b[e]/4),_(`e${e}1`,x[e],e,e,S[e]),v(`e${e}1`,S[e],e,b[e]/4),w=S[e];for(let e=0;e<5;e++){let t=4-e,n=f(2*b[t],t),r=f(b[t],t);y(`t${e}`,w,t+1,t,n),h.push({copy:[S[t],n,n.size/2]}),_(`d${e}0`,n,t,t,x[t]),v(`d${e}0`,x[t],t,b[t]/4),_(`d${e}1`,x[t],t,t,r),v(`d${e}1`,r,t,b[t]/4),w=r}let T=n[0]*n[1]*n[2],E=l(T*4),D=l(T*4,c.MAP_READ|c.COPY_DST);{let e=p(`enable f16;
@group(0)@binding(0) var<storage,read> X:array<vec4<f16>>;@group(0)@binding(1) var<storage,read> w:array<mat4x4<f16>>;@group(0)@binding(2) var<storage,read> B:array<vec4<f32>>;@group(0)@binding(3) var<storage,read_write> Y:array<f32>;
@compute @workgroup_size(8,8,4) fn main(@builtin(global_invocation_id) g:vec3<u32>){ if(g.x>=${n[2]}u||g.y>=${n[1]}u||g.z>=${n[0]}u){return;} let r=(g.z*${n[1]}u+g.y)*${n[2]}u+g.x; var a=B[0]; var b=B[1]; for(var s=0u;s<8u;s++){let v=X[s*${T}u+r]; a+=vec4<f32>(w[s]*v); b+=vec4<f32>(w[8u+s]*v);} Y[r]=a.y-max(max(a.x,a.z),max(a.w,b.x));}`);h.push({n:`seg`,p:e,g:m(e,[w,u(`seg.w`),u(`seg.b`),E]),d:[n[2]/8,n[1]/8,n[0]/4]})}return await o.queue.onSubmittedWorkDone(),{run:async e=>{let t=new Float16Array(T*4);for(let n=0;n<T;n++)t[4*n]=e[n];o.queue.writeBuffer(C,0,t);let n=0;for(let e of h){let t=o.createCommandEncoder();if(e.copy)t.copyBufferToBuffer(e.copy[0],0,e.copy[1],e.copy[2],e.copy[2]);else{let n=t.beginComputePass();n.setPipeline(e.p),n.setBindGroup(0,e.g),n.dispatchWorkgroups(...e.d),n.end()}o.queue.submit([t.finish()]),++n%12==0&&await o.queue.onSubmittedWorkDone()}let r=o.createCommandEncoder();r.copyBufferToBuffer(E,0,D,0,T*4),o.queue.submit([r.finish()]),await D.mapAsync(GPUMapMode.READ);let i=new Float32Array(D.getMappedRange().slice(0));return D.unmap(),i},lost:s,dev:o,P:n}}async function zc(e,t,n,r,i){let a=await Rc(n,r),o=Ic;try{let n=t.map((e,t)=>{let n=e<=o[t]?1:Math.ceil((e-o[t])/(o[t]*.75))+1;return Array.from({length:n},(r,i)=>n===1?0:Math.round(i*(e-o[t])/(n-1)))}),r=new Float32Array(t[0]*t[1]*t[2]),s=o.map(e=>Float32Array.from({length:e},(t,n)=>Math.max(.001,Math.exp(-.5*((n-(e-1)/2)/(e/8))**2)))),c=n[0].length*n[1].length*n[2].length,l=0,u=new Float16Array(o[0]*o[1]*o[2]);i(0,c);for(let d of n[0])for(let f of n[1])for(let p of n[2]){for(let n=0,r=0;n<o[0];n++)for(let i=0;i<o[1];i++,r+=o[2]){let a=((d+n)*t[1]+f+i)*t[2]+p;u.set(e.subarray(a,a+o[2]),r)}let n=await a.run(u).catch(e=>{throw Error(a.lost.why??a.lost.err??e)});if(a.lost.why||a.lost.err)throw Error(a.lost.why??a.lost.err);for(let e=0,i=0;e<o[0];e++)for(let a=0;a<o[1];a++){let c=s[0][e]*s[1][a],l=((d+e)*t[1]+f+a)*t[2]+p;for(let e=0;e<o[2];e++,i++)r[l+e]+=c*s[2][e]*n[i]}i(++l,c)}let d=new Uint8Array(r.length);for(let e=0;e<d.length;e++)d[e]=+(r[e]>0);return d}finally{a.dev.destroy()}}
/*! dicom-parser - 1.8.12 - 2023-02-20 | (c) 2017 Chris Hafey | https://github.com/cornerstonejs/dicomParser */
var Bc=/* @__PURE__ */ c((/* @__PURE__ */ o(((e,t,n)=>{(function(n,r){typeof e==`object`&&typeof t==`object`?t.exports=r(Bi()):typeof define==`function`&&define.amd?define(`dicom-parser`,[`zlib`],r):typeof e==`object`?e["dicom-parser"]=r(Bi()):n.dicomParser=r(n.zlib)})(n,function(e){return n=[function(t,n){t.exports=e},function(e,t,n){n.r(t),n.d(t,`isStringVr`,function(){return i}),n.d(t,`isPrivateTag`,function(){return a}),n.d(t,`parsePN`,function(){return o}),n.d(t,`parseTM`,function(){return s}),n.d(t,`parseDA`,function(){return l}),n.d(t,`explicitElementToString`,function(){return u}),n.d(t,`explicitDataSetToJS`,function(){return d}),n.d(t,`createJPEGBasicOffsetTable`,function(){return m}),n.d(t,`parseDicomDataSetExplicit`,function(){return ie}),n.d(t,`parseDicomDataSetImplicit`,function(){return ae}),n.d(t,`readFixedString`,function(){return v}),n.d(t,`alloc`,function(){return oe}),n.d(t,`version`,function(){return se}),n.d(t,`bigEndianByteArrayParser`,function(){return O}),n.d(t,`ByteStream`,function(){return A}),n.d(t,`sharedCopy`,function(){return k}),n.d(t,`DataSet`,function(){return x}),n.d(t,`findAndSetUNElementLength`,function(){return _}),n.d(t,`findEndOfEncapsulatedElement`,function(){return g}),n.d(t,`findItemDelimitationItemAndSetElementLength`,function(){return S}),n.d(t,`littleEndianByteArrayParser`,function(){return j}),n.d(t,`parseDicom`,function(){return N}),n.d(t,`readDicomElementExplicit`,function(){return re}),n.d(t,`readDicomElementImplicit`,function(){return w}),n.d(t,`readEncapsulatedImageFrame`,function(){return me}),n.d(t,`readEncapsulatedPixelData`,function(){return ge}),n.d(t,`readEncapsulatedPixelDataFromFragments`,function(){return de}),n.d(t,`readPart10Header`,function(){return M}),n.d(t,`readSequenceItemsExplicit`,function(){return te}),n.d(t,`readSequenceItemsImplicit`,function(){return D}),n.d(t,`readSequenceItem`,function(){return T}),n.d(t,`readTag`,function(){return h});var r={AE:!0,AS:!0,AT:!1,CS:!0,DA:!0,DS:!0,DT:!0,FL:!1,FD:!1,IS:!0,LO:!0,LT:!0,OB:!1,OD:!1,OF:!1,OW:!1,PN:!0,SH:!0,SL:!1,SQ:!1,SS:!1,ST:!0,TM:!0,UI:!0,UL:!1,UN:void 0,UR:!0,US:!1,UT:!0},i=function(e){return r[e]},a=function(e){if(e=parseInt(e[4],16),isNaN(e))throw`dicomParser.isPrivateTag: cannot parse last character of group`;return e%2==1},o=function(e){if(e!==void 0)return e=e.split(`^`),{familyName:e[0],givenName:e[1],middleName:e[2],prefix:e[3],suffix:e[4]}};function s(e,t){if(2<=e.length){var n=parseInt(e.substring(0,2),10),r=4<=e.length?parseInt(e.substring(2,4),10):void 0,i=6<=e.length?parseInt(e.substring(4,6),10):void 0,a=8<=e.length?e.substring(7,13):void 0,a=a?parseInt(a,10)*10**(6-a.length):void 0;if(t&&(isNaN(n)||r!==void 0&&isNaN(r)||i!==void 0&&isNaN(i)||a!==void 0&&isNaN(a)||n<0||23<n||r&&(r<0||59<r)||i&&(i<0||59<i)||a&&(a<0||999999<a)))throw`invalid TM '${e}'`;return{hours:n,minutes:r,seconds:i,fractionalSeconds:a}}if(t)throw`invalid TM '${e}'`}function c(e,t,n){return!isNaN(n)&&0<t&&t<=12&&0<e&&e<=function(e,t){switch(e){case 2:return t%4==0&&t%100||t%400==0?29:28;case 9:case 4:case 6:case 11:return 30;default:return 31}}(t,n)}function l(e,t){if(e&&e.length===8){var n=parseInt(e.substring(0,4),10),r=parseInt(e.substring(4,6),10),i=parseInt(e.substring(6,8),10);if(t&&!0!==c(i,r,n))throw`invalid DA '${e}'`;return{year:n,month:r,day:i}}if(t)throw`invalid DA '${e}'`}function u(e,t){if(e===void 0||t===void 0)throw`dicomParser.explicitElementToString: missing required parameters`;if(t.vr===void 0)throw`dicomParser.explicitElementToString: cannot convert implicit element to string`;var n,r=t.vr,a=t.tag;function o(t,n){for(var r=``,i=0;i<t;i++)i!==0&&(r+=`/`),r+=n.call(e,a,i).toString();return r}if(!0===i(r))n=e.string(a);else{if(r===`AT`){var s=e.uint32(a);return s===void 0?void 0:`x${(s=s<0?4294967295+s+1:s).toString(16).toUpperCase()}`}r===`US`?n=o(t.length/2,e.uint16):r===`SS`?n=o(t.length/2,e.int16):r===`UL`?n=o(t.length/4,e.uint32):r===`SL`?n=o(t.length/4,e.int32):r===`FD`?n=o(t.length/8,e.double):r===`FL`&&(n=o(t.length/4,e.float))}return n}function d(e,t){if(e===void 0)throw`dicomParser.explicitDataSetToJS: missing required parameter dataSet`;t||={omitPrivateAttibutes:!0,maxElementLength:128};var n,r={};for(n in e.elements){var i=e.elements[n];if(!0!==t.omitPrivateAttibutes||!a(n)){if(i.items){for(var o=[],s=0;s<i.items.length;s++)o.push(d(i.items[s].dataSet,t));r[n]=o}else{var c=void 0;i.length<t.maxElementLength&&(c=u(e,i)),r[n]=c===void 0?{dataOffset:i.dataOffset,length:i.length}:c}}}return r}function f(e,t){return e.byteArray[t]===255&&e.byteArray[t+1]===217}function p(e,t,n){for(var r,i,a=n;a<t.fragments.length;a++)if(r=e,i=a,i=t.fragments[i],f(r,i.position+i.length-2)||f(r,i.position+i.length-3))return a}function m(e,t,n){if(e===void 0)throw`dicomParser.createJPEGBasicOffsetTable: missing required parameter dataSet`;if(t===void 0)throw`dicomParser.createJPEGBasicOffsetTable: missing required parameter pixelDataElement`;if(t.tag!==`x7fe00010`)throw`dicomParser.createJPEGBasicOffsetTable: parameter 'pixelDataElement' refers to non pixel data tag (expected tag = x7fe00010'`;if(!0!==t.encapsulatedPixelData||!0!==t.hadUndefinedLength||t.basicOffsetTable===void 0||t.fragments===void 0||t.fragments.length<=0)throw`dicomParser.createJPEGBasicOffsetTable: parameter 'pixelDataElement' refers to pixel data element that does not have encapsulated pixel data`;if(n&&n.length<=0)throw`dicomParser.createJPEGBasicOffsetTable: parameter 'fragments' must not be zero length`;n||=t.fragments;for(var r=[],i=0;;){r.push(t.fragments[i].offset);var a=p(e,t,i);if(a===void 0||a===t.fragments.length-1)return r;i=a+1}}function h(e){if(e===void 0)throw`dicomParser.readTag: missing required parameter 'byteStream'`;var t=256*e.readUint16()*256,e=e.readUint16();return`x${`00000000${(t+e).toString(16)}`.substr(-8)}`}function g(e,t,n){if(e===void 0)throw`dicomParser.findEndOfEncapsulatedElement: missing required parameter 'byteStream'`;if(t===void 0)throw`dicomParser.findEndOfEncapsulatedElement: missing required parameter 'element'`;if(t.encapsulatedPixelData=!0,t.basicOffsetTable=[],t.fragments=[],h(e)!==`xfffee000`)throw`dicomParser.findEndOfEncapsulatedElement: basic offset table not found`;for(var r=e.readUint32()/4,i=0;i<r;i++){var a=e.readUint32();t.basicOffsetTable.push(a)}for(var o=e.position;e.position<e.byteArray.length;){var s=h(e),c=e.readUint32();if(s===`xfffee0dd`)return e.seek(c),void(t.length=e.position-t.dataOffset);if(s!==`xfffee000`)return n&&n.push(`unexpected tag ${s} while searching for end of pixel data element with undefined length`),c>e.byteArray.length-e.position&&(c=e.byteArray.length-e.position),t.fragments.push({offset:e.position-o-8,position:e.position,length:c}),e.seek(c),void(t.length=e.position-t.dataOffset);t.fragments.push({offset:e.position-o-8,position:e.position,length:c}),e.seek(c)}n&&n.push(`pixel data element ${t.tag} missing sequence delimiter tag xfffee0dd`)}function _(e,t){if(e===void 0)throw`dicomParser.findAndSetUNElementLength: missing required parameter 'byteStream'`;for(var n=e.byteArray.length-8;e.position<=n;)if(e.readUint16()===65534&&e.readUint16()===57565)return e.readUint32()!==0&&e.warnings(`encountered non zero length following item delimiter at position ${e.position-4} while reading element of undefined length with tag ${t.tag}`),void(t.length=e.position-t.dataOffset);t.length=e.byteArray.length-t.dataOffset,e.seek(e.byteArray.length-e.position)}function v(e,t,n){if(n<0)throw`dicomParser.readFixedString - length cannot be less than 0`;if(t+n>e.length)throw`dicomParser.readFixedString: attempt to read past end of buffer`;for(var r,i=``,a=0;a<n;a++){if((r=e[t+a])===0)return t+=n,i;i+=String.fromCharCode(r)}return i}function y(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}function b(e,t){return e.parser===void 0?t:e.parser}var x=function(){function e(t,n,r){(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)})(this,e),this.byteArrayParser=t,this.byteArray=n,this.elements=r}var t=e,n,r;return(n=[{key:`uint16`,value:function(e,t){if(e=this.elements[e],t=t===void 0?0:t,e&&e.length!==0)return b(e,this.byteArrayParser).readUint16(this.byteArray,e.dataOffset+2*t)}},{key:`int16`,value:function(e,t){if(e=this.elements[e],t=t===void 0?0:t,e&&e.length!==0)return b(e,this.byteArrayParser).readInt16(this.byteArray,e.dataOffset+2*t)}},{key:`uint32`,value:function(e,t){if(e=this.elements[e],t=t===void 0?0:t,e&&e.length!==0)return b(e,this.byteArrayParser).readUint32(this.byteArray,e.dataOffset+4*t)}},{key:`int32`,value:function(e,t){if(e=this.elements[e],t=t===void 0?0:t,e&&e.length!==0)return b(e,this.byteArrayParser).readInt32(this.byteArray,e.dataOffset+4*t)}},{key:`float`,value:function(e,t){if(e=this.elements[e],t=t===void 0?0:t,e&&e.length!==0)return b(e,this.byteArrayParser).readFloat(this.byteArray,e.dataOffset+4*t)}},{key:`double`,value:function(e,t){if(e=this.elements[e],t=t===void 0?0:t,e&&e.length!==0)return b(e,this.byteArrayParser).readDouble(this.byteArray,e.dataOffset+8*t)}},{key:`numStringValues`,value:function(e){if(e=this.elements[e],e&&0<e.length)return e=v(this.byteArray,e.dataOffset,e.length).match(/\\/g),e===null?1:e.length+1}},{key:`string`,value:function(e,t){if(e=this.elements[e],e&&e.Value)return e.Value;if(e&&0<e.length)return e=v(this.byteArray,e.dataOffset,e.length),0<=t?e.split(`\\`)[t].trim():e.trim()}},{key:`text`,value:function(e,t){if(e=this.elements[e],e&&0<e.length)return e=v(this.byteArray,e.dataOffset,e.length),0<=t?e.split(`\\`)[t].replace(/ +$/,``):e.replace(/ +$/,``)}},{key:`floatString`,value:function(e,t){var n=this.elements[e];if(n&&0<n.length&&(t=this.string(e,t=t===void 0?0:t),t!==void 0))return parseFloat(t)}},{key:`intString`,value:function(e,t){var n=this.elements[e];if(n&&0<n.length&&(t=this.string(e,t=t===void 0?0:t),t!==void 0))return parseInt(t)}},{key:`attributeTag`,value:function(e){var t=this.elements[e];if(t&&t.length===4){var n=b(t,this.byteArrayParser).readUint16,e=this.byteArray,t=t.dataOffset;return`x${`00000000${(256*n(e,t)*256+n(e,t+2)).toString(16)}`.substr(-8)}`}}}])&&y(t.prototype,n),r&&y(t,r),Object.defineProperty(t,"prototype",{writable:!1}),e}();function S(e,t){if(e===void 0)throw`dicomParser.readDicomElementImplicit: missing required parameter 'byteStream'`;for(var n=e.byteArray.length-8;e.position<=n;)if(e.readUint16()===65534&&e.readUint16()===57357)return e.readUint32()!==0&&e.warnings(`encountered non zero length following item delimiter at position ${e.position-4} while reading element of undefined length with tag ${t.tag}`),void(t.length=e.position-t.dataOffset);t.length=e.byteArray.length-t.dataOffset,e.seek(e.byteArray.length-e.position)}var C=function(e,t){return e.vr===void 0?t.position+4<=t.byteArray.length?(e=h(t),t.seek(-4),e===`xfffee000`||e===`xfffee0dd`):(t.warnings.push(`eof encountered before finding sequence item tag or sequence delimiter tag in peeking to determine VR`),!1):e.vr===`SQ`};function w(e,t,n){if(e===void 0)throw`dicomParser.readDicomElementImplicit: missing required parameter 'byteStream'`;var r=h(e),r={tag:r,vr:n===void 0?void 0:n(r),length:e.readUint32(),dataOffset:e.position};return r.length===4294967295&&(r.hadUndefinedLength=!0),r.tag===t||(!C(r,e)||a(r.tag)&&!r.hadUndefinedLength?r.hadUndefinedLength?S(e,r):e.seek(r.length):(D(e,r,n),a(r.tag)&&(r.items=void 0))),r}function T(e){if(e===void 0)throw`dicomParser.readSequenceItem: missing required parameter 'byteStream'`;var t={tag:h(e),length:e.readUint32(),dataOffset:e.position};if(t.tag!==`xfffee000`)throw`dicomParser.readSequenceItem: item tag (FFFE,E000) not found at offset ${e.position}`;return t}function E(e,t){var n=T(e);return n.length===4294967295?(n.hadUndefinedLength=!0,n.dataSet=function(e,t){for(var n={};e.position<e.byteArray.length;){var r=w(e,void 0,t);if((n[r.tag]=r).tag===`xfffee00d`)return new x(e.byteArrayParser,e.byteArray,n)}return e.warnings.push(`eof encountered before finding sequence item delimiter in sequence item of undefined length`),new x(e.byteArrayParser,e.byteArray,n)}(e,t),n.length=e.position-n.dataOffset):(n.dataSet=new x(e.byteArrayParser,e.byteArray,{}),ae(n.dataSet,e,e.position+n.length,{vrCallback:t})),n}function D(e,t,n){if(e===void 0)throw`dicomParser.readSequenceItemsImplicit: missing required parameter 'byteStream'`;if(t===void 0)throw`dicomParser.readSequenceItemsImplicit: missing required parameter 'element'`;t.items=[],(t.length===4294967295?function(e,t,n){for(;e.position+4<=e.byteArray.length;){var r=h(e);if(e.seek(-4),r===`xfffee0dd`)return t.length=e.position-t.dataOffset,e.seek(8);r=E(e,n),t.items.push(r)}e.warnings.push(`eof encountered before finding sequence delimiter in sequence of undefined length`),t.length=e.byteArray.length-t.dataOffset}:function(e,t,n){for(var r=t.dataOffset+t.length;e.position<r;){var i=E(e,n);t.items.push(i)}})(e,t,n)}function ee(e,t){var n=T(e);return n.length===4294967295?(n.hadUndefinedLength=!0,n.dataSet=function(e,t){for(var n={};e.position<e.byteArray.length;){var r=re(e,t);if((n[r.tag]=r).tag===`xfffee00d`)return new x(e.byteArrayParser,e.byteArray,n)}return t.push(`eof encountered before finding item delimiter tag while reading sequence item of undefined length`),new x(e.byteArrayParser,e.byteArray,n)}(e,t),n.length=e.position-n.dataOffset):(n.dataSet=new x(e.byteArrayParser,e.byteArray,{}),ie(n.dataSet,e,e.position+n.length)),n}function te(e,t,n){if(e===void 0)throw`dicomParser.readSequenceItemsExplicit: missing required parameter 'byteStream'`;if(t===void 0)throw`dicomParser.readSequenceItemsExplicit: missing required parameter 'element'`;t.items=[],(t.length===4294967295?function(e,t,n){for(;e.position+4<=e.byteArray.length;){var r=h(e);if(e.seek(-4),r===`xfffee0dd`)return t.length=e.position-t.dataOffset,e.seek(8);r=ee(e,n),t.items.push(r)}n.push(`eof encountered before finding sequence delimitation tag while reading sequence of undefined length`),t.length=e.position-t.dataOffset}:function(e,t,n){for(var r=t.dataOffset+t.length;e.position<r;){var i=ee(e,n);t.items.push(i)}})(e,t,n)}var ne=function(e){return e===`OB`||e===`OD`||e===`OL`||e===`OW`||e===`SQ`||e===`OF`||e===`UC`||e===`UR`||e===`UT`||e===`UN`?4:2};function re(e,t,n){if(e===void 0)throw`dicomParser.readDicomElementExplicit: missing required parameter 'byteStream'`;var r={tag:h(e),vr:e.readFixedString(2)};return ne(r.vr)===2?r.length=e.readUint16():(e.seek(2),r.length=e.readUint32()),r.dataOffset=e.position,r.length===4294967295&&(r.hadUndefinedLength=!0),r.tag===n||(r.vr===`SQ`?te(e,r,t):r.length===4294967295?r.tag===`x7fe00010`?g(e,r,t):(r.vr===`UN`?D:S)(e,r):e.seek(r.length)),r}function ie(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:{};if(n=n===void 0?t.byteArray.length:n,t===void 0)throw`dicomParser.parseDicomDataSetExplicit: missing required parameter 'byteStream'`;if(n<t.position||n>t.byteArray.length)throw`dicomParser.parseDicomDataSetExplicit: invalid value for parameter 'maxP osition'`;for(var i=e.elements;t.position<n;){var a=re(t,e.warnings,r.untilTag);if((i[a.tag]=a).tag===r.untilTag)return}if(t.position>n)throw`dicomParser:parseDicomDataSetExplicit: buffer overrun`}function ae(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:{};if(n=n===void 0?e.byteArray.length:n,t===void 0)throw`dicomParser.parseDicomDataSetImplicit: missing required parameter 'byteStream'`;if(n<t.position||n>t.byteArray.length)throw`dicomParser.parseDicomDataSetImplicit: invalid value for parameter 'maxPosition'`;for(var i=e.elements;t.position<n;){var a=w(t,r.untilTag,r.vrCallback);if((i[a.tag]=a).tag===r.untilTag)return}}function oe(e,t){if(typeof Buffer<`u`&&e instanceof Buffer)return Buffer.alloc(t);if(e instanceof Uint8Array)return new Uint8Array(t);throw`dicomParser.alloc: unknown type for byteArray`}var se=`1.8.12`,O={readUint16:function(e,t){if(t<0)throw`bigEndianByteArrayParser.readUint16: position cannot be less than 0`;if(t+2>e.length)throw`bigEndianByteArrayParser.readUint16: attempt to read past end of buffer`;return(e[t]<<8)+e[t+1]},readInt16:function(e,t){if(t<0)throw`bigEndianByteArrayParser.readInt16: position cannot be less than 0`;if(t+2>e.length)throw`bigEndianByteArrayParser.readInt16: attempt to read past end of buffer`;return t=(e[t]<<8)+e[t+1],t=32768&t?t-65535-1:t},readUint32:function(e,t){if(t<0)throw`bigEndianByteArrayParser.readUint32: position cannot be less than 0`;if(t+4>e.length)throw`bigEndianByteArrayParser.readUint32: attempt to read past end of buffer`;return 256*(256*(256*e[t]+e[t+1])+e[t+2])+e[t+3]},readInt32:function(e,t){if(t<0)throw`bigEndianByteArrayParser.readInt32: position cannot be less than 0`;if(t+4>e.length)throw`bigEndianByteArrayParser.readInt32: attempt to read past end of buffer`;return(e[t]<<24)+(e[t+1]<<16)+(e[t+2]<<8)+e[t+3]},readFloat:function(e,t){if(t<0)throw`bigEndianByteArrayParser.readFloat: position cannot be less than 0`;if(t+4>e.length)throw`bigEndianByteArrayParser.readFloat: attempt to read past end of buffer`;var n=/* @__PURE__ */ new Uint8Array(4);return n[3]=e[t],n[2]=e[t+1],n[1]=e[t+2],n[0]=e[t+3],new Float32Array(n.buffer)[0]},readDouble:function(e,t){if(t<0)throw`bigEndianByteArrayParser.readDouble: position cannot be less than 0`;if(t+8>e.length)throw`bigEndianByteArrayParser.readDouble: attempt to read past end of buffer`;var n=/* @__PURE__ */ new Uint8Array(8);return n[7]=e[t],n[6]=e[t+1],n[5]=e[t+2],n[4]=e[t+3],n[3]=e[t+4],n[2]=e[t+5],n[1]=e[t+6],n[0]=e[t+7],new Float64Array(n.buffer)[0]}};function k(e,t,n){if(typeof Buffer<`u`&&e instanceof Buffer)return e.slice(t,t+n);if(e instanceof Uint8Array)return new Uint8Array(e.buffer,e.byteOffset+t,n);throw`dicomParser.from: unknown type for byteArray`}function ce(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}var A=function(){function e(t,n,r){if(function(e,t){if(!(e instanceof t))throw TypeError(`Cannot call a class as a function`)}(this,e),t===void 0)throw`dicomParser.ByteStream: missing required parameter 'byteArrayParser'`;if(n===void 0)throw`dicomParser.ByteStream: missing required parameter 'byteArray'`;if(n instanceof Uint8Array==0&&(typeof Buffer>`u`||n instanceof Buffer==0))throw`dicomParser.ByteStream: parameter byteArray is not of type Uint8Array or Buffer`;if(r<0)throw`dicomParser.ByteStream: parameter 'position' cannot be less than 0`;if(r>=n.length)throw`dicomParser.ByteStream: parameter 'position' cannot be greater than or equal to 'byteArray' length`;this.byteArrayParser=t,this.byteArray=n,this.position=r||0,this.warnings=[]}var t=e,n,r;return(n=[{key:`seek`,value:function(e){if(this.position+e<0)throw`dicomParser.ByteStream.prototype.seek: cannot seek to position < 0`;this.position+=e}},{key:`readByteStream`,value:function(t){if(this.position+t>this.byteArray.length)throw`dicomParser.ByteStream.prototype.readByteStream: readByteStream - buffer overread`;var n=k(this.byteArray,this.position,t);return this.position+=t,new e(this.byteArrayParser,n)}},{key:`getSize`,value:function(){return this.byteArray.length}},{key:`readUint16`,value:function(){var e=this.byteArrayParser.readUint16(this.byteArray,this.position);return this.position+=2,e}},{key:`readUint32`,value:function(){var e=this.byteArrayParser.readUint32(this.byteArray,this.position);return this.position+=4,e}},{key:`readFixedString`,value:function(e){var t=v(this.byteArray,this.position,e);return this.position+=e,t}}])&&ce(t.prototype,n),r&&ce(t,r),Object.defineProperty(t,"prototype",{writable:!1}),e}(),j={readUint16:function(e,t){if(t<0)throw`littleEndianByteArrayParser.readUint16: position cannot be less than 0`;if(t+2>e.length)throw`littleEndianByteArrayParser.readUint16: attempt to read past end of buffer`;return e[t]+256*e[t+1]},readInt16:function(e,t){if(t<0)throw`littleEndianByteArrayParser.readInt16: position cannot be less than 0`;if(t+2>e.length)throw`littleEndianByteArrayParser.readInt16: attempt to read past end of buffer`;return t=e[t]+(e[t+1]<<8),t=32768&t?t-65535-1:t},readUint32:function(e,t){if(t<0)throw`littleEndianByteArrayParser.readUint32: position cannot be less than 0`;if(t+4>e.length)throw`littleEndianByteArrayParser.readUint32: attempt to read past end of buffer`;return e[t]+256*e[t+1]+256*e[t+2]*256+256*e[t+3]*256*256},readInt32:function(e,t){if(t<0)throw`littleEndianByteArrayParser.readInt32: position cannot be less than 0`;if(t+4>e.length)throw`littleEndianByteArrayParser.readInt32: attempt to read past end of buffer`;return e[t]+(e[t+1]<<8)+(e[t+2]<<16)+(e[t+3]<<24)},readFloat:function(e,t){if(t<0)throw`littleEndianByteArrayParser.readFloat: position cannot be less than 0`;if(t+4>e.length)throw`littleEndianByteArrayParser.readFloat: attempt to read past end of buffer`;var n=/* @__PURE__ */ new Uint8Array(4);return n[0]=e[t],n[1]=e[t+1],n[2]=e[t+2],n[3]=e[t+3],new Float32Array(n.buffer)[0]},readDouble:function(e,t){if(t<0)throw`littleEndianByteArrayParser.readDouble: position cannot be less than 0`;if(t+8>e.length)throw`littleEndianByteArrayParser.readDouble: attempt to read past end of buffer`;var n=/* @__PURE__ */ new Uint8Array(8);return n[0]=e[t],n[1]=e[t+1],n[2]=e[t+2],n[3]=e[t+3],n[4]=e[t+4],n[5]=e[t+5],n[6]=e[t+6],n[7]=e[t+7],new Float64Array(n.buffer)[0]}};function M(e){var t=1<arguments.length&&arguments[1]!==void 0?arguments[1]:{};if(e===void 0)throw`dicomParser.readPart10Header: missing required parameter 'byteArray'`;var n=t.TransferSyntaxUID,r=new A(j,e);return function(){var e=function(){if(r.getSize()<=132&&n)return!1;if(r.seek(128),r.readFixedString(4)===`DICM`)return!0;if(!(t||{}).TransferSyntaxUID)throw`dicomParser.readPart10Header: DICM prefix not found at location 132 - this is not a valid DICOM P10 file.`;return r.seek(0),!1}(),i=[],a={};if(!e)return r.position=0,{elements:{x00020010:{tag:`x00020010`,vr:`UI`,Value:n}},warnings:i};for(;r.position<r.byteArray.length;){var o=r.position,s=re(r,i);if(`x0002ffff`<s.tag){r.position=o;break}s.parser=j,a[s.tag]=s}return(e=new x(r.byteArrayParser,r.byteArray,a)).warnings=r.warnings,e.position=r.position,e}()}var le=`1.2.840.10008.1.2.2`;function N(e){var t=1<arguments.length&&arguments[1]!==void 0?arguments[1]:{};if(e===void 0)throw Error(`dicomParser.parseDicom: missing required parameter 'byteArray'`);var r,i=function(t){if(t.elements.x00020010===void 0)throw Error(`dicomParser.parseDicom: missing required meta header attribute 0002,0010`);return t=t.elements.x00020010,t&&t.Value||v(e,t.dataOffset,t.length)};function a(r){var a=i(r),o=a!==`1.2.840.10008.1.2`,a=function(r,i){var a=Object.prototype.toString.call(typeof process<`u`?process:0)===`[object process]`;if(r!==`1.2.840.10008.1.2.1.99`)return new A(r===le?O:j,e,i);if(t&&t.inflater)return r=t.inflater(e,i),new A(j,r,0);if(a==1){var o=n(0),s=k(e,i,e.length-i),o=o.inflateRawSync(s),s=oe(e,o.length+i);return e.copy(s,0,0,i),o.copy(s,i),new A(j,s,0)}if(typeof pako>`u`)throw`dicomParser.parseDicom: no inflater available to handle deflate transfer syntax`;return o=e.slice(i),s=pako.inflateRaw(o),(o=oe(e,s.length+i)).set(e.slice(0,i),0),o.set(s,i),new A(j,o,0)}(a,r.position),r=new x(a.byteArrayParser,a.byteArray,{});r.warnings=a.warnings;try{(o?ie:ae)(r,a,a.byteArray.length,t)}catch(e){throw{exception:e,dataSet:r}}return r}return function(e,t){for(var n in e.elements)e.elements.hasOwnProperty(n)&&(t.elements[n]=e.elements[n]);return e.warnings!==void 0&&(t.warnings=e.warnings.concat(t.warnings)),t}(r=M(e,t),a(r))}var ue=function(e,t,n){for(var r=0,i=t;i<t+n;i++)r+=e[i].length;return r};function de(e,t,n,r,i){if(i||=t.fragments,e===void 0)throw`dicomParser.readEncapsulatedPixelDataFromFragments: missing required parameter 'dataSet'`;if(t===void 0)throw`dicomParser.readEncapsulatedPixelDataFromFragments: missing required parameter 'pixelDataElement'`;if(n===void 0)throw`dicomParser.readEncapsulatedPixelDataFromFragments: missing required parameter 'startFragmentIndex'`;if((r||=1)===void 0)throw`dicomParser.readEncapsulatedPixelDataFromFragments: missing required parameter 'numFragments'`;if(t.tag!==`x7fe00010`)throw`dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'pixelDataElement' refers to non pixel data tag (expected tag = x7fe00010`;if(!0!==t.encapsulatedPixelData||!0!==t.hadUndefinedLength||t.basicOffsetTable===void 0||t.fragments===void 0||t.fragments.length<=0)throw`dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'pixelDataElement' refers to pixel data element that does not have encapsulated pixel data`;if(n<0)throw`dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'startFragmentIndex' must be >= 0`;if(n>=t.fragments.length)throw`dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'startFragmentIndex' must be < number of fragments`;if(r<1)throw`dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'numFragments' must be > 0`;if(n+r>t.fragments.length)throw`dicomParser.readEncapsulatedPixelDataFromFragments: parameter 'startFragment' + 'numFragments' < number of fragments`;var a=new A(e.byteArrayParser,e.byteArray,t.dataOffset),t=T(a);if(t.tag!==`xfffee000`)throw`dicomParser.readEncapsulatedPixelData: missing basic offset table xfffee000`;a.seek(t.length);var o=a.position;if(r===1)return k(a.byteArray,o+i[n].offset+8,i[n].length);for(var t=ue(i,n,r),s=oe(a.byteArray,t),c=0,l=n;l<n+r;l++)for(var u=o+i[l].offset+8,d=0;d<i[l].length;d++)s[c++]=a.byteArray[u++];return s}var fe=function(e,t){for(var n=0;n<e.length;n++)if(e[n].offset===t)return n},pe=function(e,t,n,r){if(e===t.length-1)return n.length-r;for(var i=t[e+1],a=r+1;a<n.length;a++)if(n[a].offset===i)return a-r;throw`dicomParser.calculateNumberOfFragmentsForFrame: could not find fragment with offset matching basic offset table`};function me(e,t,n,r,i){if(r||=t.basicOffsetTable,i||=t.fragments,e===void 0)throw`dicomParser.readEncapsulatedImageFrame: missing required parameter 'dataSet'`;if(t===void 0)throw`dicomParser.readEncapsulatedImageFrame: missing required parameter 'pixelDataElement'`;if(n===void 0)throw`dicomParser.readEncapsulatedImageFrame: missing required parameter 'frameIndex'`;if(r===void 0)throw`dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' does not have basicOffsetTable`;if(t.tag!==`x7fe00010`)throw`dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' refers to non pixel data tag (expected tag = x7fe00010)`;if(!0!==t.encapsulatedPixelData)throw`dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' refers to pixel data element that does not have encapsulated pixel data`;if(!0!==t.hadUndefinedLength)throw`dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' refers to pixel data element that does not have undefined length`;if(t.fragments===void 0)throw`dicomParser.readEncapsulatedImageFrame: parameter 'pixelDataElement' refers to pixel data element that does not have fragments`;if(r.length===0)throw`dicomParser.readEncapsulatedImageFrame: basicOffsetTable has zero entries`;if(n<0)throw`dicomParser.readEncapsulatedImageFrame: parameter 'frameIndex' must be >= 0`;if(n>=r.length)throw`dicomParser.readEncapsulatedImageFrame: parameter 'frameIndex' must be < basicOffsetTable.length`;var a=r[n],a=fe(i,a);if(a===void 0)throw`dicomParser.readEncapsulatedImageFrame: unable to find fragment that matches basic offset table entry`;return de(e,t,a,pe(n,r,i,a),i)}var he=!1;function ge(e,t,n){if(he||(he=!0,console&&console.log&&console.log(`WARNING: dicomParser.readEncapsulatedPixelData() has been deprecated`)),e===void 0)throw`dicomParser.readEncapsulatedPixelData: missing required parameter 'dataSet'`;if(t===void 0)throw`dicomParser.readEncapsulatedPixelData: missing required parameter 'element'`;if(n===void 0)throw`dicomParser.readEncapsulatedPixelData: missing required parameter 'frame'`;if(t.tag!==`x7fe00010`)throw`dicomParser.readEncapsulatedPixelData: parameter 'element' refers to non pixel data tag (expected tag = x7fe00010)`;if(!0!==t.encapsulatedPixelData||!0!==t.hadUndefinedLength||t.basicOffsetTable===void 0||t.fragments===void 0)throw`dicomParser.readEncapsulatedPixelData: parameter 'element' refers to pixel data element that does not have encapsulated pixel data`;if(n<0)throw`dicomParser.readEncapsulatedPixelData: parameter 'frame' must be >= 0`;return t.basicOffsetTable.length===0?de(e,t,0,t.fragments.length):me(e,t,n)}t.default={isStringVr:i,isPrivateTag:a,parsePN:o,parseTM:s,parseDA:l,explicitElementToString:u,explicitDataSetToJS:d,createJPEGBasicOffsetTable:m,parseDicomDataSetExplicit:ie,parseDicomDataSetImplicit:ae,readFixedString:v,alloc:oe,version:se,bigEndianByteArrayParser:O,ByteStream:A,sharedCopy:k,DataSet:x,findAndSetUNElementLength:_,findEndOfEncapsulatedElement:g,findItemDelimitationItemAndSetElementLength:S,littleEndianByteArrayParser:j,parseDicom:N,readDicomElementExplicit:re,readDicomElementImplicit:w,readEncapsulatedImageFrame:me,readEncapsulatedPixelData:ge,readEncapsulatedPixelDataFromFragments:de,readPart10Header:M,readSequenceItemsExplicit:te,readSequenceItemsImplicit:D,readSequenceItem:T,readTag:h,LEI:`1.2.840.10008.1.2`,LEE:`1.2.840.10008.1.2.1`}}],r={},t.m=n,t.c=r,t.d=function(e,n,r){t.o(e,n)||Object.defineProperty(e,n,{enumerable:!0,get:r})},t.r=function(e){typeof Symbol<`u`&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:`Module`}),Object.defineProperty(e,"__esModule",{value:!0})},t.t=function(e,n){if(1&n&&(e=t(e)),8&n||4&n&&typeof e==`object`&&e&&e.__esModule)return e;var r=Object.create(null);if(t.r(r),Object.defineProperty(r,"default",{enumerable:!0,value:e}),2&n&&typeof e!=`string`)for(var i in e)t.d(r,i,function(t){return e[t]}.bind(null,i));return r},t.n=function(e){var n=e&&e.__esModule?function(){return e.default}:function(){return e};return t.d(n,`a`,n),n},t.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},t.p=``,t(t.s=1);function t(e){if(r[e])return r[e].exports;var i=r[e]={i:e,l:!1,exports:{}};return n[e].call(i.exports,i,i.exports,t),i.l=!0,i.exports}var n,r})})))(),1);const Vc=Bc.default??Bc,Hc={"1.2.840.10008.1.2":`raw`,"1.2.840.10008.1.2.1":`raw`,"1.2.840.10008.1.2.2":`raw-be`,"1.2.840.10008.1.2.5":`rle`,"1.2.840.10008.1.2.4.57":`jpeg-lossless`,"1.2.840.10008.1.2.4.70":`jpeg-lossless`,"1.2.840.10008.1.2.4.80":`jpeg-ls`,"1.2.840.10008.1.2.4.81":`jpeg-ls`,"1.2.840.10008.1.2.4.90":`jpeg2000`,"1.2.840.10008.1.2.4.91":`jpeg2000`},Uc=(e,t)=>(e.string(t)??``).split(`\\`).map(e=>e.trim()===``?NaN:Number(e));function Wc(e,t){let n=t?{untilTag:`x7fe00010`}:{},r=e.length>132&&String.fromCharCode(...e.subarray(128,132))===`DICM`;return Vc.parseDicom(e,r?n:{...n,TransferSyntaxUID:`1.2.840.10008.1.2`})}function Gc(e,t){let n;try{n=Wc(e,!0)}catch{return`not-dicom`}let r=n.uint16(`x00280010`),i=n.uint16(`x00280011`);if(!r||!i)return n.string(`x00080016`)||n.string(`x00020002`)?`no-picture`:`not-dicom`;if((n.intString(`x00280008`)??1)>1)return`multiframe`;let a=Uc(n,`x00200037`),o=Uc(n,`x00200032`),s=Uc(n,`x00280030`);if(a.length!==6||o.length!==3||s.length!==2||[...a,...o,...s].some(e=>!Number.isFinite(e))||s[0]<=0||s[1]<=0||(n.uint16(`x00280002`)??1)!==1)return`no-picture`;let c=(e,t)=>e!==void 0&&Number.isFinite(e)?e:t,l=Uc(n,`x00180050`)[0],u=n.uint16(`x00280100`)??16;return{file:t,series:n.string(`x0020000e`)??``,acquisition:n.string(`x00200012`)??``,description:n.string(`x0008103e`)??``,modality:n.string(`x00080060`)??``,localizer:(n.string(`x00080008`)??``).toUpperCase().includes(`LOCALIZER`),syntax:n.string(`x00020010`)??`1.2.840.10008.1.2`,rows:r,cols:i,orientation:[a.slice(0,3),a.slice(3)],position:o,pixel:[s[0],s[1]],thickness:Number.isFinite(l)?l:null,bitsAllocated:u,bitsStored:n.uint16(`x00280101`)??u,signed:n.uint16(`x00280103`)===1,slope:c(n.floatString(`x00281053`),1),intercept:c(n.floatString(`x00281052`),0)}}const Kc=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],qc=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Jc=e=>[...e].sort((e,t)=>e-t)[Math.floor(e.length/2)];function Yc(e){let t=/* @__PURE__ */ new Map,n=(e,n)=>(t.get(e)??t.set(e,[]).get(e)).push(n);for(let t of e)t.modality!==`CT`||t.localizer||n([t.series,t.rows,t.cols,...t.pixel,...t.orientation.flat().map(e=>e.toFixed(3))].join(`|`),t);for(let[e,r]of[...t])if(!(new Set(r.map(e=>Xc(e).toFixed(2))).size===r.length||new Set(r.map(e=>e.acquisition)).size<2)){t.delete(e);for(let t of r)n(`${e}|${t.acquisition}`,t)}let r=[];for(let e of t.values()){let t=[...e].sort((e,t)=>Xc(e)-Xc(t)),n=t.filter((e,n)=>n===0||Xc(e)-Xc(t[n-1])>.01);if(n.length<40)continue;let i=Xc(n[n.length-1])-Xc(n[0]);if(i<120)continue;let a=Kc(...n[0].orientation).map(Math.abs);r.push({id:String(r.length),description:n[0].description,plane:a[2]>=a[0]&&a[2]>=a[1]?`axial`:a[1]>=a[0]?`coronal`:`sagittal`,thickness:n[0].thickness,spacing:Jc(n.slice(1).map((e,t)=>Xc(e)-Xc(n[t]))),lengthMm:i,syntax:n[0].syntax,slices:n,duplicates:t.length-n.length})}let i=e=>(e.plane===`axial`?0:10)+Math.max(e.spacing,e.thickness??0,1)-(/lung|lng|pulm/i.test(e.description)?.5:0)+(e.syntax in Hc?0:100);return r.sort((e,t)=>i(e)-i(t))}function Xc(e){return qc(e.position,Kc(...e.orientation))}function Zc(e,t){let n=new Int16Array(t.rows*t.cols);if(e.length<n.length)throw Error(`A picture in this series is incomplete.`);let r=32-t.bitsStored;for(let i=0;i<n.length;i++){let a=t.signed?e[i]<<r>>r:e[i]<<r>>>r;n[i]=Math.max(-1024,Math.min(3071,Math.round(a*t.slope+t.intercept)))}return n}function Qc(e,t,n){let r=new DataView(e.buffer,e.byteOffset,e.byteLength),i=new Uint8Array(t*n),a=r.getUint32(0,!0);if(a!==n)throw Error(`A compressed picture in this series could not be read.`);for(let t=0;t<a;t++){let o=r.getUint32(4+4*t,!0),s=t+1<a?r.getUint32(8+4*t,!0):e.length,c=n-1-t;for(;o<s&&c<i.length;){let t=r.getInt8(o++);if(t>=0)for(let r=0;r<=t&&c<i.length;r++,c+=n)i[c]=e[o++];else if(t!==-128){for(let r=0;r<1-t&&c<i.length;r++,c+=n)i[c]=e[o];o++}}}return i}const $c=Bc.default??Bc;let el=null,tl=null;const nl=()=>el??=Promise.all([import(`./openjpegwasm_decode-PPiF0Jz0.js`).then(e=>/* @__PURE__ */ c(e.default,1)),import(`./openjpegwasm_decode-W29zgoCp.js`)]).then(([e,t])=>e.default({locateFile:()=>t.default})),rl=()=>tl??=Promise.all([import(`./charlswasm_decode-CEFxYm9c.js`).then(e=>/* @__PURE__ */ c(e.default,1)),import(`./charlswasm_decode-9-2ZW6kF.js`)]).then(([e,t])=>e.default({locateFile:()=>t.default}));function il(e,t){let n=t.fragments.length===1?$c.readEncapsulatedPixelDataFromFragments(e,t,0):$c.readEncapsulatedPixelDataFromFragments(e,t,0,t.fragments.length);return new Uint8Array(n)}function al(e,t,n=!1){if(t===8)return e;let r=e.length>>1,i=new Uint16Array(r),[a,o]=n?[1,0]:[0,1];for(let t=0;t<r;t++)i[t]=e[2*t+a]|e[2*t+o]<<8;return i}function ol(e,t){try{return e.getEncodedBuffer(t.length).set(t),e.decode(),new Uint8Array(e.getDecodedBuffer())}finally{e.delete()}}async function sl(e,t){let n=Hc[t.syntax];if(!n)throw Error(`This scan uses a type of compression that cannot be read here. Export it again as uncompressed DICOM.`);if(t.bitsAllocated!==8&&t.bitsAllocated!==16)throw Error(`This scan stores ${t.bitsAllocated}-bit pictures, which cannot be read here.`);let r=Wc(e,!1),i=r.elements.x7fe00010;if(!i)throw Error(`A file in this series has no picture in it.`);let a=t.bitsAllocated;if(n===`raw`||n===`raw-be`)return Zc(al(e.subarray(i.dataOffset,i.dataOffset+i.length),a,n===`raw-be`),t);let o=il(r,i);if(n===`rle`)return Zc(al(Qc(o,t.rows*t.cols,a/8),a),t);if(n===`jpeg-lossless`){let{Decoder:e}=await import(`./lossless-D2DqLS6f.js`),n=new e().decode(o.buffer,o.byteOffset,o.length,a/8);return Zc(al(new Uint8Array(n.buffer??n),a),t)}let s=await(n===`jpeg2000`?nl():rl());return Zc(al(ol(n===`jpeg2000`?new s.J2KDecoder:new s.JpegLSDecoder,o),a),t)}const cl=(e,t)=>e.localeCompare(t,`en`,{numeric:!0,sensitivity:`base`}),ll=/* #__PURE__ */ Object.assign({"../../../../../schemas/anatomy.json":l,"../../../../../schemas/tree.schema.json":u,"../../../../../src/bronchmap/__init__.py":d,"../../../../../src/bronchmap/browser.py":f,"../../../../../src/bronchmap/export/__init__.py":p,"../../../../../src/bronchmap/export/web.py":m,"../../../../../src/bronchmap/paths.py":h,"../../../../../src/bronchmap/schema.py":g,"../../../../../src/bronchmap/stages/__init__.py":_,"../../../../../src/bronchmap/stages/_ocr.py":v,"../../../../../src/bronchmap/stages/frames.py":y,"../../../../../src/bronchmap/stages/label.py":b,"../../../../../src/bronchmap/stages/tree.py":x,"../../../../../src/bronchmap/stages/volume.py":S});let ul=null,Q=null,dl=null,$=[0,0],fl=``,pl=()=>{},ml=null;async function hl(e){let t=await fetch(fl+e);if(!t.ok)throw Error(`Could not download a program file (${e}: ${t.status}).`);return t}const gl=()=>ml??=hl(`engine.json`).then(e=>e.json());async function _l(){if(ul)return;pl({text:`Loading the image tools (the first time downloads about 60 MB)`,fraction:null});let e=await gl(),{loadPyodide:t}=await import(
/* @vite-ignore */
`${fl}pyodide/pyodide.mjs`),n=await t({indexURL:`${fl}pyodide/`});await n.loadPackage(e.packages.map(e=>`${fl}packages/${e}`),{checkIntegrity:!1,messageCallback:()=>{}});for(let[e,t]of Object.entries(ll)){let r=`/app/${e.slice(e.search(/(src|schemas)\//))}`;n.FS.mkdirTree(r.slice(0,r.lastIndexOf(`/`))),n.FS.writeFile(r,t)}n.FS.writeFile(`/app/cases.toml`,``),n.runPython(`import sys; sys.path.insert(0, '/app/src'); from bronchmap.browser import Session`),ul=n}function vl(){Q?.destroy(),ul.runPython(`import shutil, gc; shutil.rmtree('/work', ignore_errors=True); gc.collect()`),Q=ul.runPython(`Session('/work')`)}async function yl(e){let t=new ko({source:new Ji(e),formats:Oa}),n;try{n=await t.getPrimaryVideoTrack()}catch{throw Error(`This file could not be read as a video. MP4, MOV and WebM recordings work.`)}if(!n)throw Error(`This file has no video in it.`);if(!await n.canDecode())throw Error(`This browser cannot play this type of video. Re-save it as MP4 (H.264) and try again.`);let r=n,i=await r.getFirstTimestamp(),a=await r.computeDuration(),o=e=>({draw:(t,n,r,i,a)=>e.draw(t,n,r,i,a),close:()=>e.close(),at:e.timestamp/a});return{size:[await r.getDisplayWidth(),await r.getDisplayHeight()],seconds:a,source:{kind:`video`,async*sample(e){let t=Array.from({length:e},(t,n)=>i+(a-i)*(n+.5)/e);for await(let e of new ho(r).samplesAtTimestamps(t))yield e&&o(e)},async*all(){for await(let e of new ho(r).samples())yield o(e)}}}}async function bl(e){let t=null,n=async n=>{let r=await createImageBitmap(e[n]).catch(()=>{throw Error(`${e[n].name} could not be read as a picture. JPG, PNG, WebP and BMP work.`)});if(t??=[r.width,r.height],r.width!==t[0]||r.height!==t[1])throw Error(`The pictures are not all the same size (${e[n].name} differs). Choose only the slices of one series.`);return{draw:(e,t,n,i,a)=>e.drawImage(r,t,n,i,a),close:()=>r.close(),at:n/e.length}};return(await n(0)).close(),{size:t,seconds:0,source:{kind:`pictures`,async*sample(t){let r=Math.min(t,e.length);for(let t=0;t<r;t++)yield n(Math.floor((t+.5)*e.length/r))},async*all(){for(let t=0;t<e.length;t++)yield n(t)}}}}var xl=class{rect;canvas;ctx;constructor(e){this.rect=e,this.canvas=new OffscreenCanvas(e[2],e[3]),this.ctx=this.canvas.getContext(`2d`,{willReadFrequently:!0})}read(e,t){let[n,r,i,a]=this.rect;e.draw(this.ctx,-n,-r,$[0],$[1]);let o=this.ctx.getImageData(0,0,i,a).data;for(let e=0,n=0;e<t.length;e++,n+=4)t[e]=o[n]*4899+o[n+1]*9617+o[n+2]*1868+8192>>14}};const Sl=(e,t)=>{let n=ul.runPython(`lambda b, s: __import__('numpy').frombuffer(b.to_bytes() if hasattr(b, 'to_bytes') else b, 'uint8').reshape(tuple(s))`),r=n(e,t);return n.destroy(),r},Cl=e=>{if(e==null)return null;let t=e.toJs({dict_converter:Object.fromEntries});return e.destroy(),t};async function wl(e){let t=new xl(e),n=e[2]*e[3],r=[],i=null,a=0;for await(let e of dl.sample(40)){if(e){let o=new Uint8Array(n);if(t.read(e,o),r.push(o),!i&&a>=20){let t=new OffscreenCanvas($[0],$[1]);e.draw(t.getContext(`2d`),0,0,$[0],$[1]),i=t.transferToImageBitmap()}e.close()}pl({text:`Looking at the pictures`,fraction:++a/40})}let o=new Uint8Array(n*r.length);return r.forEach((e,t)=>o.set(e,t*n)),{stack:o,n:r.length,middle:i}}async function Tl({kind:e,files:t}){let n=null;if(e===`pictures`){if(t=t.filter(e=>/^image\//.test(e.type)).sort((e,t)=>cl(e.webkitRelativePath||e.name,t.webkitRelativePath||t.name)),t.length<40)throw Error(`${t.length} pictures were found. A whole chest needs at least 40 slices, one picture each. JPG and PNG work.`);n={count:t.length,first:t[0].name,last:t[t.length-1].name}}let r=e===`video`?await yl(t[0]):await bl(t);await _l(),dl=r.source,$=r.size;let{stack:i,n:a,middle:o}=await wl([0,0,$[0],$[1]]);if(a<10||!o)throw Error(`This recording is too short to hold a whole chest CT.`);vl();let s=Sl(i,[a,$[1],$[0]]),c=Cl(Q.detect(s));s.destroy();let l=e===`pictures`&&!c.bar&&c.rect[2]*c.rect[3]>.4*$[0]*$[1];return{kind:e,files:n,width:$[0],height:$[1],seconds:r.seconds,frame:o,rect:l?[0,0,$[0],$[1]]:c.rect,rectFound:c.found,bar:c.bar}}async function El(e){let t=Math.max(0,Math.round(e[0])),n=Math.max(0,Math.round(e[1])),r=[t,n,Math.min($[0]-t,Math.round(e[2])),Math.min($[1]-n,Math.round(e[3]))];vl();let{stack:i,n:a}=await wl(r),o=Sl(i,[a,r[3],r[2]]);Q.begin(o),o.destroy();let s=new xl(r),c=new Uint8Array(r[2]*r[3]),l=0,u=Q.add;for await(let e of dl.all()){s.read(e,c);let t=Sl(c,[r[3],r[2]]);if(u(t),t.destroy(),++l%15==0&&pl({text:`Finding the CT slices`,fraction:Math.min(.7,.7*e.at)}),e.close(),l>2e4)throw Error(`This recording is too long. Record one scroll through the chest, under about 5 minutes.`)}u.destroy();let d=Cl(Q.choose(dl.kind===`pictures`)),f=new Map(d.frames.map((e,t)=>[e,t])),p=0,m=0;for await(let e of dl.all()){let t=f.get(p++);if(t!==void 0){s.read(e,c);let n=Sl(c,[r[3],r[2]]);Q.put_slice(t,n),n.destroy(),m++,m%10==0&&pl({text:`Reading the slices`,fraction:.7+.3*m/f.size})}e.close()}if(m!==f.size)throw Error(`The recording could not be read twice in the same way. Try re-saving it as MP4.`);pl({text:`Reading the text on the pictures`,fraction:null});let h=Cl(Q.positions()),g=Cl(Q.preview_bytes());return{report:d.report,positions:h,previewSize:d.preview_size,previews:g}}async function Dl(){let e=await gl(),t=await Promise.all(e.weights.map(async e=>(await hl(e)).arrayBuffer())),n=new Uint8Array(t.reduce((e,t)=>e+t.byteLength,0)),r=0;for(let e of t)n.set(new Uint8Array(e),r),r+=e.byteLength;return n.buffer}let Ol=[],kl=[];const Al=131072,jl=async e=>new Uint8Array(await Ol[e].arrayBuffer());async function Ml(e){Ol=e;let t=[],n=0,r=0;for(let i=0;i<e.length;i++){i%20==0&&pl({text:`Looking through the files`,fraction:i/e.length});let a=Gc(new Uint8Array(await e[i].slice(0,Al).arrayBuffer()),i);a===`not-dicom`&&e[i].size>Al&&e[i].size<5e7&&(a=Gc(await jl(i),i)),a!==`not-dicom`&&r++,a===`multiframe`?n++:typeof a==`object`&&t.push(a)}if(kl=Yc(t),!kl.length)throw e.some(e=>/\.(zip|7z|rar|gz)$/i.test(e.name))?Error(`These are compressed archives. Unpack them first, then choose the unpacked folder.`):Error(r?n?`This scan keeps all its slices in one file, which cannot be read here yet. Export it as one file per slice (classic CT).`:`No chest CT was found there: a series of at least 40 slices is needed.`:`No DICOM files were found there.`);return{series:kl.map(e=>({id:e.id,description:e.description,plane:e.plane,thickness:e.thickness,spacing:e.spacing,lengthMm:e.lengthMm,slices:e.slices.length,readable:e.syntax in Hc}))}}const Nl=e=>kl.find(t=>t.id===e);async function Pl(e){let{slices:t}=Nl(e),n=t[Math.floor(t.length/2)],r=await sl(await jl(n.file),n);return{width:n.cols,height:n.rows,pixels:Uint8Array.from(r,e=>Math.max(0,Math.min(255,(e+1350)/1500*255)))}}async function Fl(e){let t=performance.now(),{slices:n}=Nl(e.series);await _l();let r=Dl();r.catch(()=>{}),vl();let i=n[0],a=[n.map(e=>e.position),i.orientation.flat(),i.pixel].map(e=>ul.toPy(e));Q.ct_begin(i.rows,i.cols,...a),a.forEach(e=>e.destroy());for(let e=0;e<n.length;e++)e%10==0&&pl({text:`Reading the slices`,fraction:e/n.length}),Q.ct_put(e,await sl(await jl(n[e].file),n[e]));return pl({text:`Building the CT from the slices`,fraction:null}),Ll(e,r,{trachea_mm:null,warnings:Cl(Q.ct_done()).warnings},t)}async function Il(e){let t=performance.now();pl({text:`Building the CT from the slices`,fraction:null});let n=Dl();return n.catch(()=>{}),Ll(e,n,Cl(Q.make_volume.callKwargs(e.mmPerPx,e.spacingMm??void 0,{feet_first:e.feetFirst,mirrored:e.mirrored,window:e.window?ul.toPy(e.window):void 0})),t)}async function Ll(e,t,n,r){pl({text:`Finding the lungs`,fraction:null});let i=Cl(Q.model_input()),a=new globalThis.Float16Array(i.data.slice().buffer);pl({text:`Loading the airway model (the first time downloads 62 MB)`,fraction:null});let o=await zc(a,i.shape,(await gl()).index,await t,(e,t)=>pl({text:`Finding the airways`,fraction:e/t}));if(Q.set_mask(o)<5e3)throw Error(`No airways were found. Check that this is a chest CT and, for recordings and pictures, the crop, lung window and scale.`);pl({text:`Building the airway tree`,fraction:null});let s=Cl(Q.tree(e.id));return pl({text:`Making the 3D model`,fraction:null}),{files:Cl(Q.finish(e.id,e.title)),summary:s,tracheaMm:n.trachea_mm,warnings:n.warnings,seconds:(performance.now()-r)/1e3}}const Rl={open:Tl,read:El,process:Il,scan:Ml,preview:Pl,processDicom:Fl},zl=e=>{let t=(e instanceof Error?e.message:String(e)).trim().split(`
`);return t[t.length-1].replace(/^\w*(Error|Exit): /,``)};self.onmessage=async e=>{let{id:t,op:n,args:r}=e.data;fl=e.data.engineUrl;let i=(e,t=[])=>self.postMessage(e,t);pl=e=>i({id:t,progress:e});try{i({id:t,result:await Rl[n](r)})}catch(e){console.error(e),i({id:t,error:zl(e)})}};export{o as n,Bi as t};