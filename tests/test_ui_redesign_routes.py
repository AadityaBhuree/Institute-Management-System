"""Tests for redesigned UI/UX routes (/welcome and /ui-suite)."""


def test_landing_page_renders(client):
    """Verify public landing page renders with role-based tabs."""
    response = client.get("/welcome")
    assert response.status_code == 200
    assert "Unified Campus Operations" in response.text
    assert 'data-role="admin"' in response.text
    assert 'data-role="faculty"' in response.text
    assert 'data-role="student"' in response.text


def test_ui_suite_preview_renders(client):
    """Verify reusable UI/UX template suite preview renders."""
    response = client.get("/ui-suite")
    assert response.status_code == 200
    assert "UI/UX Template Suite" in response.text
    assert "response-shell" in response.text
