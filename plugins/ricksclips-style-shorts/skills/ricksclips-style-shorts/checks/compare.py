"""Audit 150 full 1080p PNG pairs, named 000.png ... 149.png in both directories.
Usage: python compare.py starter_frames real_frames out
"""
import csv
import sys
from pathlib import Path

import cv2 as cv
import numpy as np


SAMPLES = (0, 30, 60, 90, 120, 149)
NAMES = ("L50", "C90", "L05", "warm_pct", "wood_deg")


def read_frame(folder, frame):
    image = cv.imread(str(folder / f"{frame:03}.png"))
    if image is None or image.shape != (1920, 1080, 3):
        raise ValueError(f"Expected 1080x1920 image at {folder}, frame {frame}")
    return image


def colour(image):
    small = cv.resize(image, (180, 320), interpolation=cv.INTER_AREA)
    light, a, b = cv.split(cv.cvtColor(small, cv.COLOR_BGR2LAB).astype(float))
    h, s, v = cv.split(cv.cvtColor(small[160:].astype(np.float32) / 255, cv.COLOR_BGR2HSV))
    warm = ((h < 60) | (h > 345)) & (s > .25) & (v > .15)
    # A colour proxy for midtone wood, including other brown/orange surfaces.
    wood = (s > .25) & (v > .25) & (v < .85) & (h < 50)
    return np.array([np.median(light) / 2.55, np.percentile(np.hypot(a-128, b-128), 90),
                     np.percentile(light, 5) / 2.55, 100 * warm.mean(),
                     h[wood].mean() if wood.any() else np.nan])


def ssim(left, right):
    def grey(im):
        return cv.resize(cv.cvtColor(im, cv.COLOR_BGR2GRAY), (270, 480),
                         interpolation=cv.INTER_AREA).astype(float)

    def smooth(x):
        return cv.GaussianBlur(x, (11, 11), 1.5)

    x, y = grey(left), grey(right)
    u, v = smooth(x), smooth(y)
    var_x, var_y, cov = smooth(x*x) - u*u, smooth(y*y) - v*v, smooth(x*y) - u*v
    c1, c2 = (255*.01)**2, (255*.03)**2
    score = ((2*u*v+c1)*(2*cov+c2)) / ((u*u+v*v+c1)*(var_x+var_y+c2))
    return score[5:-5, 5:-5].mean()


def sheet_row(left, right, f, score):
    panel = np.full((1020, 1104, 3), (35, 25, 16), np.uint8)
    for x, label, im in [(8, f"HOOK    /    f{f:03}", left), (556, f"REAL    /    f{f:03}", right)]:
        panel[52:1012, x:x+540] = cv.resize(im, (540, 960), interpolation=cv.INTER_AREA)
        cv.putText(panel, label, (x+10, 35), cv.FONT_HERSHEY_DUPLEX, .78,
                   (235, 239, 248), 1, cv.LINE_AA)
    cv.putText(panel, f"SSIM  {score:.4f}", (889, 35), cv.FONT_HERSHEY_DUPLEX,
               .72, (134, 211, 255), 1, cv.LINE_AA)
    return panel


def compare(render, real, out):
    out.mkdir(exist_ok=True, parents=True)
    scores, errors, rows = [], [], []
    print("Hook / real    " + "          ".join(NAMES) + "     SSIM")
    with (out / "v13_frames.csv").open("w", newline="") as stream:
        writer = csv.writer(stream)
        writer.writerow(["frame", "ssim"] + [f"{name}_{suffix}" for name in NAMES
                                              for suffix in ("hook", "real", "error_pct")])
        for f in range(150):
            left, right = read_frame(render, f), read_frame(real, f)
            score = ssim(left, right)
            x, y = colour(left), colour(right)
            error = 100 * np.abs(x-y) / np.maximum(y, 1e-12)
            scores.append(score)
            errors.append(error)
            writer.writerow([f, round(score, 6)] + np.column_stack((x, y, error)).ravel().round(5).tolist())
            if f in SAMPLES:
                rows.append(sheet_row(left, right, f, score))
                print(f"{f:03}   " + "  ".join(f"{i:5.2f}/{j:5.2f}" for i, j in zip(x,y)) + f"  {score:.5f}")
    if not cv.imwrite(str(out / "v13_vs_real.jpg"), np.vstack(rows), [cv.IMWRITE_JPEG_QUALITY, 96]):
        raise IOError("Cannot write comparison sheet")
    errors = np.array(errors)
    print(f"SSIM min {min(scores):.5f} at f{np.argmin(scores)}, mean {np.mean(scores):.5f}")
    print("Max errors (%) on the six pairs", errors[list(SAMPLES)].max(axis=0).round(3))
    print("Max errors (%) on all 150 frames", errors.max(axis=0).round(3))
    bad = np.where((np.array(scores) < .80) | ~(errors <= 8).all(axis=1))[0]
    print("Frames outside tolerance", bad.tolist())
    return int(bool(len(bad)))


if __name__ == "__main__":
    sys.exit(compare(*map(Path, sys.argv[1:])))
