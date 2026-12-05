document.addEventListener("click", function (event) {
  var copyBtn = event.target.closest("[data-suite-copy]");
  if (copyBtn) {
    var block = copyBtn.closest(".suite-code-block");
    var codeEl = block ? block.querySelector("code") : null;
    if (codeEl && navigator.clipboard) {
      navigator.clipboard.writeText(codeEl.innerText).then(function () {
        var orig = copyBtn.textContent;
        copyBtn.textContent = "Copied \u2713";
        setTimeout(function () {
          copyBtn.textContent = orig;
        }, 2000);
      });
    }
    return;
  }

  var chip = event.target.closest("[data-suite-chip]");
  if (chip) {
    var query = chip.getAttribute("data-query") || chip.textContent;
    var output = document.getElementById("suite-chip-feedback");
    if (output) {
      output.textContent = "Selected action: " + query;
    }
  }
});

function toggleSuiteTheme() {
  var shell = document.getElementById("ui-suite-shell");
  if (!shell) return;
  var current = shell.getAttribute("data-theme") || "dark";
  var next = current === "dark" ? "light" : "dark";
  shell.setAttribute("data-theme", next);
  var btn = document.getElementById("suite-theme-toggle");
  if (btn) {
    btn.textContent = next === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
  }
}
