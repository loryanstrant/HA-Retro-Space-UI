"""Verify the HACS download against this checkout before attaching a release asset."""

import argparse
import json
import re
from pathlib import Path
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
COMPONENT = ROOT / "custom_components/retro_space_ui"


def validate_tag(tag: str, version: str) -> None:
    """Permit a base-version tag or a clearly marked test candidate of that version."""
    pattern = rf"v{re.escape(version)}(?:-test\.[1-9][0-9]*)?"
    if re.fullmatch(pattern, tag) is None:
        raise ValueError(f"Release tag must be v{version} or v{version}-test.<positive integer>")


def validate_archive(path: Path, component: Path = COMPONENT) -> None:
    """Require the complete runtime tree at the zip root, with no unexpected bytes."""
    expected = {
        str(source.relative_to(component)): source.read_bytes()
        for source in component.rglob("*")
        if source.is_file()
        and "__pycache__" not in source.parts
        and source.suffix not in {".pyc", ".pyo"}
    }
    with ZipFile(path) as archive:
        names = archive.namelist()
        if len(names) != len(set(names)) or set(names) != set(expected):
            raise ValueError("Archive must contain exactly the integration files at its root")
        for name, content in expected.items():
            if archive.read(name) != content:
                raise ValueError(f"Archive file differs from the release checkout: {name}")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--tag", help="Published release tag to compare with the manifest")
    parser.add_argument("--archive", type=Path, default=ROOT / "dist/retro_space_ui.zip")
    args = parser.parse_args()
    manifest = json.loads((COMPONENT / "manifest.json").read_text())
    if args.tag:
        validate_tag(args.tag, manifest["version"])
    hacs = json.loads((ROOT / "hacs.json").read_text())
    if not hacs.get("zip_release") or hacs.get("filename") != args.archive.name:
        raise ValueError("HACS filename must match the release archive")
    validate_archive(args.archive)
    print("Verified HACS archive contents" + (" and release tag" if args.tag else ""))


if __name__ == "__main__":
    main()
