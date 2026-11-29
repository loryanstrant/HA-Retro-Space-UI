"""Release workflow safety and the actual install archive contract."""

import json
import subprocess
import sys
from pathlib import Path
from zipfile import ZipFile

import pytest
import yaml

from scripts.check_release import validate_archive, validate_tag

ROOT = Path(__file__).resolve().parents[1]


@pytest.mark.parametrize("tag", ["v0.1.1", "v0.1.1-test.1", "v0.1.1-test.23"])
def test_release_tag_matches_manifest_base(tag):
    validate_tag(tag, "0.1.1")


@pytest.mark.parametrize(
    "tag",
    ["v0.1.0", "v0.1.10-test.1", "0.1.1", "v0.1.1-test.0", "v0.1.1-test.01", "v0.1.1;bad"],
)
def test_wrong_or_ambiguous_tag_is_rejected(tag):
    with pytest.raises(ValueError):
        validate_tag(tag, "0.1.1")


def test_actual_archive_is_complete_and_deterministic():
    subprocess.run([sys.executable, "scripts/package.py"], cwd=ROOT, check=True)
    archive = ROOT / "dist/retro_space_ui.zip"
    first = archive.read_bytes()
    validate_archive(archive)
    subprocess.run([sys.executable, "scripts/package.py"], cwd=ROOT, check=True)
    assert archive.read_bytes() == first
    with ZipFile(archive) as content:
        assert content.testzip() is None
        assert json.loads(content.read("manifest.json"))["domain"] == "retro_space_ui"
        assert {"LICENSE", "brand/icon.png", "frontend/retro-space-ui.js"} <= set(
            content.namelist()
        )
        assert not any(
            "__pycache__" in name or name.endswith(".pyc") for name in content.namelist()
        )


@pytest.mark.parametrize("fault", ["missing", "extra", "different", "nested", "duplicate"])
def test_bad_archive_is_rejected(tmp_path, fault):
    component = tmp_path / "component"
    component.mkdir()
    (component / "manifest.json").write_text('{"domain":"retro_space_ui"}')
    archive = tmp_path / "bad.zip"
    with ZipFile(archive, "w") as content:
        if fault == "nested":
            content.writestr(
                "retro_space_ui/manifest.json", (component / "manifest.json").read_bytes()
            )
        elif fault != "missing":
            content.writestr(
                "manifest.json",
                b"wrong" if fault == "different" else (component / "manifest.json").read_bytes(),
            )
        if fault == "extra":
            content.writestr("extra.txt", "not runtime")
        if fault == "duplicate":
            with pytest.warns(UserWarning, match="Duplicate name"):
                content.writestr("manifest.json", "duplicate")
    with pytest.raises(ValueError):
        validate_archive(archive, component)


def workflow(name):
    # BaseLoader retains the GitHub 'on' key rather than YAML 1.1's boolean conversion.
    return yaml.load((ROOT / ".github/workflows" / name).read_text(), Loader=yaml.BaseLoader)


def test_validation_is_read_only_and_does_not_skip_hacs_checks():
    config = workflow("validate.yml")
    assert set(config["on"]) == {"push", "pull_request", "workflow_dispatch", "schedule"}
    assert config["permissions"] == {"contents": "read"}
    action = config["jobs"]["hacs"]["steps"][0]
    assert action["uses"] == "hacs/action@main"
    assert action["with"] == {"category": "integration", "comment": "false"}
    assert any(
        step.get("uses") == "home-assistant/actions/hassfest@master"
        for step in config["jobs"]["hassfest"]["steps"]
    )
    for job in config["jobs"].values():
        assert "permissions" not in job
        assert "timeout-minutes" in job


def test_release_only_attaches_to_existing_published_release():
    config = workflow("release.yml")
    assert config["on"] == {"release": {"types": ["published"]}}
    assert config["permissions"] == {"contents": "read"}
    job = config["jobs"]["package"]
    assert job["permissions"] == {"contents": "write"}
    assert job["if"] == "github.repository == 'loryanstrant/HA-Retro-Space-UI'"
    steps = job["steps"]
    assert steps[0]["with"] == {"ref": "${{ github.sha }}", "persist-credentials": "false"}
    commands = "\n".join(step.get("run", "") for step in steps)
    for expected in [
        "python scripts/package.py", 'python scripts/check_release.py --tag "$RELEASE_TAG"',
        'gh release upload "$RELEASE_TAG"', "sha256sum --check", "cmp retro_space_ui.zip",
    ]:
        assert expected in commands
    for prohibited in ["--clobber", "release create", "release edit", "make_latest", "git tag"]:
        assert prohibited not in commands


def test_public_metadata_and_local_brand():
    manifest = json.loads((ROOT / "custom_components/retro_space_ui/manifest.json").read_text())
    public_url = "https://github.com/loryanstrant/HA-Retro-Space-UI"
    assert manifest["documentation"] == public_url
    assert manifest["issue_tracker"] == public_url + "/issues"
    hacs = json.loads((ROOT / "hacs.json").read_text())
    assert hacs["zip_release"] and hacs["filename"] == "retro_space_ui.zip"
    assert (ROOT / "custom_components/retro_space_ui/brand/icon.png").read_bytes().startswith(
        b"\x89PNG\r\n\x1a\n"
    )
    assert (ROOT / "LICENSE").read_bytes() == (
        ROOT / "custom_components/retro_space_ui/LICENSE"
    ).read_bytes()
