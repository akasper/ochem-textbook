document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".admonition.prompt").forEach(function (admonition) {
    var copyButton = document.createElement("button");
    copyButton.textContent = "Copy";
    copyButton.className = "copy-button";
    admonition.appendChild(copyButton);
    copyButton.addEventListener("click", function () {
      var promptText = Array.from(admonition.querySelectorAll("p:not(.admonition-title)"))
        .map(function (p) { return p.textContent.trim(); })
        .join("\n");
      if (promptText && navigator.clipboard) {
        navigator.clipboard.writeText(promptText).then(function () {
          copyButton.textContent = "Copied!";
          setTimeout(function () { copyButton.textContent = "Copy"; }, 1500);
        });
      }
    });
  });
});
