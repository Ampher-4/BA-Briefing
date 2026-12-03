"""Build the shared replay soundbank from decoded FMOD WAVs and the approved UI studies."""
import argparse
from collections import defaultdict
import json
from pathlib import Path
import subprocess
import tempfile

import numpy as np
from scipy.io import wavfile
from render import RATE, audition_level, band, edges, mode, pan, read_source, time, write


# Name, source clip, duration, pass band, noise decay, start/end resonance, body decay, mix level.
VOICES = [
    ("rifle", "SFX_SH_SC_5.56x45_M16A4_Close1", .13, (450, 2900), .018, (550, 275), .022, -25),
    ("machineGun", "SFX_SH_MachineGun_MC_7.62x54_RU_Close2", .21, (315, 2350), .017, (470, 232), .021, -23),
    ("autocannon", "SFX_SH_Autocannon_30mm_RU_2A42_Close2", .23, (205, 2300), .024, (330, 155), .037, -21),
    ("artillery", "SFX_SH_Howitzer_203mm_Malka_Close1", .65, (90, 1880), .063, (150, 59), .135, -17),
    ("mortar", "SFX_SH_Mortar_82mm_Generic_Close1", .29, (180, 1250), .046, (345, 142), .062, -21),
    ("launch", "SFX_SH_AIR_AAM_Close5", .65, (210, 2850), .145, (245, 124), .067, -19),
    ("ground", "SFX_Impact_120-130_Ground_1", .46, (80, 1250), .073, (189, 72), .089, -20),
    ("hit", "SFX_Impact_120-130_Unit_5", .24, (380, 2450), .026, (695, 345), .038, -22),
    ("airburst", "SFX_Expl_MISSILE_AA_A2A_A2G_Large_Close1", .36, (310, 2600), .060, (302, 132), .058, -20),
    ("destroy", "SFX_UnitExplosion_Metal_Close5", .79, (105, 2050), .085, (177, 63), .145, -16),
]


def delay(x, seconds):
    count = round(seconds * RATE)
    return np.pad(x, (count, 0))[:len(x)]


def shape(sources, spec):
    key, name, seconds, bounds, decay, (high, low), tail, db = spec
    t = time(seconds)
    raw = read_source(sources / (name + ".wav")).mean(axis=1)
    active = np.flatnonzero(abs(raw) > abs(raw).max() * .045)
    start = max(0, active[0] - round(.002 * RATE))
    grain = band(raw[start:start + len(t)], *bounds)
    grain = np.pad(grain, (0, len(t) - len(grain)))
    grain /= max(np.percentile(abs(grain), 96), 1e-7)
    body = mode(t, low + (high - low) * np.exp(-t / .024), .003, tail)
    dry = .65 * grain * np.exp(-t / decay) + .81 * body
    if key == "machineGun":
        # Three quiet, uneven contacts read as one short burst at map scale.
        dry = dry + .76 * delay(dry, .047) + .60 * delay(dry, .101)
    elif key == "autocannon":
        dry += .34 * delay(dry, .084)
    elif key == "launch":
        breath = band(grain, 750, 2450)
        dry += .85 * breath * (1 - np.exp(-t / .060)) * np.exp(-t / .20)
    elif key == "hit":
        dry += .22 * mode(t, 987, .0025, .036) + .14 * mode(t, 1431, .004, .021)
    elif key == "ground":
        dry += .36 * delay(grain * np.exp(-t / .061), .047)
    elif key == "destroy":
        debris = mode(t, 292, .003, .066) + .43 * mode(t, 673, .002, .042)
        dry += .46 * delay(debris, .072) + .28 * delay(debris, .150)
    stereo = edges(pan(dry), .002, .028)
    return stereo * min(10 ** (db / 20) / audition_level(stereo), .65 / np.max(abs(stereo)))


def weapon_groups(database):
    data = json.loads(database.read_bytes())
    weapons = {w["Id"]: str(w["AudioPreset"]).upper() for w in data["Weapons"]}
    groups = defaultdict(set)
    for link in data["WeaponAmmunitions"]:
        name = weapons[link["WeaponId"]]
        for kind, tokens in [
            ("machineGun", ("MACHINEGUN", "MINIGUN", "AUTORIFLE")),
            ("autocannon", ("AUTOCANNON", "AAG", "PLANEGUN", "PLAINGUN")),
            ("mortar", ("GRENADELAUNCHER", "AGL_", "MORTAR")),
            ("mainGun", ("MAINGUN",)), ("artillery", ("HOWITZER",)),
        ]:
            if any(token in name for token in tokens):
                groups[kind].add(link["AmmunitionId"])
                break
    return {kind: sorted(ids) for kind, ids in groups.items()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for name in ("sources", "approved", "database", "out"):
        parser.add_argument(name, type=Path)
    args = parser.parse_args()
    args.out.mkdir(exist_ok=True, parents=True)
    clips = {key: read_source(args.approved / (stem + ".wav")) for key, stem in
             [("select", "01-unit-select"), ("mainGun", "03-main-gun"), ("capture", "04-capture")]}
    clips.update((spec[0], shape(args.sources, spec)) for spec in VOICES)
    audio, regions, cursor = [], {}, 0
    pad = np.zeros((round(.05 * RATE), 2))
    for key, samples in clips.items():
        audio.extend([pad, samples, pad])
        regions[key] = [round((cursor + len(pad)) / RATE, 5), round(len(samples) / RATE, 5)]
        cursor += len(samples) + 2 * len(pad)
    with tempfile.TemporaryDirectory() as tmp:
        wav = Path(tmp) / "combat.wav"
        write(wav, np.concatenate(audio))
        subprocess.run(["ffmpeg", "-v", "error", "-nostdin", "-y", "-i", str(wav), "-map_metadata", "-1",
                        "-c:a", "libopus", "-b:a", "104k", "-vbr", "on", "-frame_duration", "10",
                        str(args.out / "combat.ogg")], check=True)
    descriptor = {"clips": regions, "ammo": weapon_groups(args.database)}
    (args.out / "bank.json").write_text(json.dumps(descriptor, separators=(",", ":")) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
