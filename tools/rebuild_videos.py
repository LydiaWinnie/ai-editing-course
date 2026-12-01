#!/usr/bin/env python3
"""Restore course playback videos from the supplied original interview."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parent.parent
PLAN = json.loads((ROOT / "edit-plan.json").read_text(encoding="utf-8"))


def probe(path):
    result = subprocess.run(
        ["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(path)],
        check=True, capture_output=True, text=True,
    )
    return json.loads(result.stdout)


def render(source, destination, version):
    command = ["ffmpeg", "-nostdin", "-hide_banner", "-loglevel", "error", "-xerror",
               "-i", str(source)]
    if version == "original":
        command += ["-vf", "scale=854:-2", "-c:v", "libx264", "-preset", "fast",
                    "-b:v", "380k", "-maxrate", "430k", "-bufsize", "860k",
                    "-c:a", "aac", "-b:a", "64k"]
    else:
        filters = []
        selected = PLAN["versions"][version]
        for index, segment_index in enumerate(selected):
            segment = PLAN["segments"][segment_index]
            start = segment["start_frame"]
            end = segment["end_frame"]
            filters += [
                f"[0:v]trim=start_frame={start}:end_frame={end},setpts=PTS-STARTPTS[v{index}]",
                f"[0:a]atrim=start={start / PLAN['fps']:.9f}:end={end / PLAN['fps']:.9f},"
                f"asetpts=N/SR/TB[a{index}]",
            ]
        pairs = "".join(f"[v{i}][a{i}]" for i in range(len(selected)))
        filters += [
            f"{pairs}concat=n={len(selected)}:v=1:a=1[joinedv][joineda]",
            "[joinedv]scale=1280:-2,setsar=1[outv]",
            "[joineda]asetpts=N/SR/TB[outa]",
        ]
        command += [
            "-filter_complex", ";".join(filters), "-map", "[outv]", "-map", "[outa]",
            "-c:v", "libx264", "-preset", "fast", "-crf", "25",
            "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k",
        ]
    command += ["-movflags", "+faststart", "-n", str(destination)]
    subprocess.run(command, check=True)
    metadata = probe(destination)
    duration = float(metadata["format"]["duration"])
    expected = PLAN["source_duration_seconds"]
    if version != "original":
        expected = sum(
            PLAN["segments"][i]["end_frame"] - PLAN["segments"][i]["start_frame"]
            for i in PLAN["versions"][version]
        ) / PLAN["fps"]
    if abs(duration - expected) > 0.15:
        raise RuntimeError(f"Unexpected output duration: {duration:.3f}, expected {expected:.3f}")
    if not {"video", "audio"}.issubset({stream["codec_type"] for stream in metadata["streams"]}):
        raise RuntimeError("Output needs both video and audio")
    subprocess.run(
        ["ffmpeg", "-nostdin", "-v", "error", "-xerror", "-i", str(destination), "-f", "null", "-"],
        check=True,
    )
    return duration


def main():
    parser = argparse.ArgumentParser(description="從王正慧原片補回課程播放用的原片、v1、v2")
    parser.add_argument("--source", type=Path, default=ROOT / "source" / PLAN["source_filename"])
    parser.add_argument("--output", type=Path, default=ROOT / "assets" / "videos")
    parser.add_argument("--only", choices=["all", "original", "v1", "v2"], default="all")
    parser.add_argument("--force", action="store_true", help="重新產生已存在的播放檔")
    args = parser.parse_args()
    for tool in ["ffmpeg", "ffprobe"]:
        if not shutil.which(tool):
            parser.error(f"請先安裝 {tool}，並確認可從目前環境執行")
    versions = ["original", "v1", "v2"] if args.only == "all" else [args.only]
    args.output.mkdir(parents=True, exist_ok=True)
    missing = [
        version for version in versions
        if args.force or not (args.output / f"interview-{version}.mp4").exists()
    ]
    if not missing:
        print("播放用影片都已存在。需要重新產生時可加入 --force。")
        return
    if not args.source.is_file():
        parser.error(f"找不到原片 {args.source}，請依 source/README.md 下載，或用 --source 指定")
    source_info = probe(args.source)
    video = next(stream for stream in source_info["streams"] if stream["codec_type"] == "video")
    if video["r_frame_rate"] != "30/1":
        parser.error("本課剪輯計畫使用 30 fps 原片，請使用課程提供的王正慧訪談")
    if abs(float(source_info["format"]["duration"]) - PLAN["source_duration_seconds"]) > 0.5:
        parser.error("影片長度與本課原片不符，請核對來源")
    # Verify every requested file before moving the staged outputs into place.
    with tempfile.TemporaryDirectory(prefix=".rebuild-", dir=args.output) as temporary:
        staged = []
        for version in missing:
            path = Path(temporary) / f"interview-{version}.mp4"
            duration = render(args.source.resolve(), path, version)
            staged.append((path, args.output / path.name))
            print(f"已驗證 {path.name}，{duration:.2f} 秒", flush=True)
        for source, destination in staged:
            os.replace(source, destination)
    print(f"完成，播放用影片位於 {args.output.resolve()}")


if __name__ == "__main__":
    main()
