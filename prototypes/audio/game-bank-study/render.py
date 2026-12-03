"""Render the four BA-Briefing A/B studies from locally decoded game WAVs."""
import argparse
import math
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile


RATE = 48_000


def read_source(path):
    rate, data = wavfile.read(path)
    if data.dtype.kind == "i":
        data = data.astype(float) / -float(np.iinfo(data.dtype).min)
    elif data.dtype.kind == "u" and data.dtype.itemsize == 1:
        data = (data.astype(float) - 128) / 128
    elif data.dtype.kind != "f":
        raise ValueError(f"Unsupported WAV format: {data.dtype}")
    if data.ndim == 1:
        data = np.column_stack([data, data])
    if data.shape[1] != 2:
        raise ValueError(f"Expected mono or stereo in {path}")
    divisor = math.gcd(rate, RATE)
    return signal.resample_poly(data.astype(float), RATE // divisor, rate // divisor, axis=0)


def time(seconds):
    return np.arange(round(seconds * RATE)) / RATE


def band(samples, low, high):
    sos = signal.butter(3, (low, high), fs=RATE, btype="bandpass", output="sos")
    return signal.sosfilt(sos, samples)


def pan(samples, position=0):
    angle = (1 + position) * np.pi / 4
    return np.column_stack([samples * np.cos(angle), samples * np.sin(angle)])


def edges(samples, attack, release):
    result = samples.copy()
    for section, seconds in [(result, attack), (result[::-1], release)]:
        n = min(len(result), round(seconds * RATE))
        if n:
            fade = np.sin(np.linspace(0, np.pi / 2, n)) ** 2
            section[:n] *= fade.reshape((n,) + (1,) * (result.ndim - 1))
    return result


def strong_level(samples):
    # A short, strong part of the sound sets the mix level, even for very short clicks.
    return max(np.percentile(abs(samples), 97), 1e-8)


def mode(t, frequency, attack, decay):
    phase = 2 * np.pi * np.cumsum(np.broadcast_to(frequency, t.shape)) / RATE
    return np.sin(phase) * -np.expm1(-t / attack) * np.exp(-t / decay)


def unit_select(source):
    t = time(0.19)
    # Keep the weight of a small switch while rounding off the contact noise.
    contact = np.interp(t * 0.53 * RATE, np.arange(len(source)), source.mean(axis=1))
    contact = band(contact, 260, 1550) * np.exp(-t / 0.014)
    contact /= strong_level(contact)
    shell = mode(t, 420 + 105 * np.exp(-t / 0.012), 0.004, 0.030)
    shell += 0.16 * mode(t, 790, 0.004, 0.017)
    latch = mode(np.maximum(t - 0.034, 0), 625, 0.0035, 0.019)
    return edges(pan(0.13 * contact + shell) + 0.19 * pan(latch, 0.12), 0.004, 0.015)


def rotor_pass(source):
    t = time(2.48)
    # Use the same region as the reference. Read it slightly faster on approach.
    progress = (1 + np.tanh((t - 1.11) / 0.42)) / 2
    speed = 1.05 - 0.12 * progress
    pos = RATE + np.cumsum(speed)
    original = np.interp(pos, np.arange(len(source)), source.mean(axis=1))
    body = band(original, 54, 455)
    edge = band(original, 470, 1350)
    body /= strong_level(body)
    edge /= strong_level(edge)
    # An audible blade pulse next to the recording's own roughly 17 Hz modulation.
    phase = 2 * np.pi * 17.2 * (pos - RATE) / RATE
    blade = (0.5 + 0.5 * np.cos(phase)) ** 4
    hub = np.sin(2 * np.pi * 79 * (pos - RATE) / RATE) * (0.22 + 0.78 * blade)
    grain = 0.79 * body + (0.47 - 0.30 * progress) * edge + 0.34 * hub
    distance = np.interp(t, [0, 0.35, 0.95, 1.22, 1.58, 2.13, 2.48],
                         [0.04, 0.27, 0.85, 1, 0.65, 0.24, 0.04])
    return edges(pan(grain * distance, 1.16 * progress - 0.58), 0.12, 0.18)


def main_gun(source):
    t = time(0.49)
    original = source[:len(t)].mean(axis=1)
    crack = band(original, 155, 3800) * np.exp(-t / 0.037)
    crack /= strong_level(crack)
    body = mode(t, 81 + 96 * np.exp(-t / 0.030), 0.004, 0.080)
    body += 0.48 * mode(t, 186 + 48 * np.exp(-t / 0.040), 0.003, 0.045)
    slap = np.zeros_like(t)
    delay = round(0.073 * RATE)
    slap[delay:] = band(crack, 290, 920)[:-delay]
    return edges(pan(0.66 * crack + 1.34 * body) + 0.26 * pan(slap, 0.24), 0.002, 0.038)


def capture(source):
    t = time(0.90)
    # Measure the strongest line in each of the two bright parts of this sample.
    def quarter_pitch(start):
        excerpt = source[round(start * RATE):round((start + 0.085) * RATE)].mean(axis=1)
        amplitude = abs(np.fft.rfft(excerpt * np.hanning(len(excerpt)), 32768))
        freq = np.fft.rfftfreq(32768, 1 / RATE)
        region = (freq >= 3000) & (freq <= 5000)
        return freq[region][np.argmax(amplitude[region])] / 4

    first, second = quarter_pitch(0.02), quarter_pitch(0.50)
    key = mode(t, first, 0.005, 0.068) + 0.27 * mode(t, first / 2, 0.007, 0.093)
    answer_t = np.maximum(t - 0.224, 0)
    answer = mode(answer_t, second, 0.008, 0.098)
    answer += 0.56 * mode(answer_t, second / 2, 0.012, 0.147)
    edge = mode(np.maximum(t - 0.254, 0), second * 1.502, 0.013, 0.122)
    return edges(pan(key, -0.12) + pan(0.87 * answer, 0.10) + pan(0.18 * edge, 0.33), 0.002, 0.05)


def audition_level(stereo):
    # K-weighting at 48 kHz, followed by the loudest 80 ms. The long rotor and
    # the short UI click both have a meaningful A/B reference with this window.
    k = signal.lfilter([1.53512486, -2.69169619, 1.19839281],
                       [1, -1.69065929, 0.73248077], stereo, axis=0)
    k = signal.lfilter([1, -2, 1], [1, -1.99004745, 0.99007225], k, axis=0)
    power = np.sum(k * k, axis=1)
    total = np.r_[0, np.cumsum(power)]
    n = min(round(0.08 * RATE), len(power))
    return np.sqrt(np.max(total[n:] - total[:-n]) / n)


def write(path, samples):
    if not np.isfinite(samples).all() or np.max(abs(samples)) >= 1:
        raise ValueError(f"Invalid render: {path}")
    wavfile.write(path, RATE, np.rint(samples * 32767).astype("<i2"))


CASES = [
    # Filename, bank sample, reference start and duration, desired active level, redesign.
    ("01-unit-select", "UI_CHOSE_UNIT-001Y", 0, 0.747, -24, unit_select),
    ("02-rotor-pass", "BA_SFX_UH60_Rotor_Close", 1, 2.48, -18, rotor_pass),
    ("03-main-gun", "SFX_SH_MainGun_125mm_Generic_Close1", 0, 1.85, -16, main_gun),
    ("04-capture", "BA_Captured_Point", 0, 1.351, -20, capture),
]


def render(sources, out):
    out.mkdir(parents=True, exist_ok=True)
    reel = [np.zeros((round(0.24 * RATE), 2))]
    clips = []
    for stem, name, start, duration, db, redesign in CASES:
        source = read_source(sources / (name + ".wav"))
        reference = source[round(start * RATE):round((start + duration) * RATE)]
        reference = edges(reference, 0.015 if start else 0.001, 0.036)
        pair = [x * (10 ** (db / 20) / audition_level(x)) for x in [reference, redesign(source)]]
        gain = min(1, 10 ** (-3.5 / 20) / max(np.max(abs(x)) for x in pair))
        reference, designed = [x * gain for x in pair]
        print(f"{stem}: A {sum(map(len, reel))/RATE:.2f}s", end="  ")
        reel.extend([reference, np.zeros((round(0.35 * RATE), 2))])
        print(f"B {sum(map(len, reel))/RATE:.2f}s")
        reel.extend([designed, np.zeros((round(0.77 * RATE), 2))])
        write(out / (stem + ".wav"), designed)
        clips.append(designed)
    write(out / "00-ab-comparison.wav", np.concatenate(reel[:-1]))
    # An illustrative map edit, with the shot audible over the quieter receding rotor.
    scene = np.zeros((round(5.05 * RATE), 2))
    for clip, onset, gain in zip(clips, [0.22, 0.77, 2.65, 3.73], [1, 0.76, 1, 0.97]):
        index = round(onset * RATE)
        scene[index:index + len(clip)] += gain * clip
    write(out / "00-map-sequence.wav", scene)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sources", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    render(args.sources, args.output)
