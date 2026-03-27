(function () {
  let enabled = true;
  let lastJump = 0;

  const btn = document.createElement("div");
  const tooltip = document.createElement("div");

  const createSvg = (pathD) => {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "22");
    svg.setAttribute("height", "22");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.5");
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", pathD);
    svg.appendChild(path);
    return svg;
  };

  const iconPlay = createSvg("M7 13l5 5 5-5M7 6l5 5 5-5");
  const iconPause = createSvg("M10 4H6v16h4zm8 0h-4v16h4z");

  Object.assign(btn.style, {
    position: "fixed",
    bottom: "20px",
    right: "18px",
    zIndex: "999999",
    width: "40px",
    height: "40px",
    background: "#333",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    color: "#ccc",
    boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
    transition: "all 0.3s ease",
    opacity: "0.3",
    border: "1px solid #444",
  });

  Object.assign(tooltip.style, {
    position: "absolute",
    bottom: "50px",
    right: "0",
    background: "rgba(0,0,0,0.8)",
    color: "#fff",
    padding: "4px 10px",
    borderRadius: "4px",
    fontSize: "11px",
    whiteSpace: "nowrap",
    pointerEvents: "none",
    transition: "opacity 0.5s",
    opacity: "0",
    fontFamily: "Roboto, Arial, sans-serif",
  });

  btn.appendChild(iconPlay);
  btn.appendChild(tooltip);
  document.body.appendChild(btn);

  function reposition() {
    const navDown = document.querySelector("#navigation-button-down");
    if (navDown) {
      const rect = navDown.getBoundingClientRect();
      btn.style.right =
        window.innerWidth - rect.right + rect.width / 2 - 20 + "px";
      btn.style.bottom = window.innerHeight - rect.bottom - 55 + "px";
    }
  }

  function showTooltip(msg) {
    tooltip.textContent = msg;
    tooltip.style.opacity = "1";
    setTimeout(() => {
      tooltip.style.opacity = "0";
    }, 2000);
  }

  btn.onmouseenter = () => {
    btn.style.opacity = "1";
  };
  btn.onmouseleave = () => {
    btn.style.opacity = "0.3";
  };

  btn.onclick = () => {
    enabled = !enabled;
    const currentTip = tooltip;
    btn.innerHTML = "";
    btn.appendChild(currentTip);
    if (enabled) {
      btn.appendChild(iconPlay);
      btn.style.color = "#ccc";
      showTooltip("Auto: ON");
    } else {
      btn.appendChild(iconPause);
      btn.style.color = "#888";
      showTooltip("Auto: OFF");
    }
  };

  setInterval(reposition, 1000);
  setTimeout(() => {
    showTooltip("Auto: ON");
    reposition();
  }, 1500);

  setInterval(() => {
    if (!enabled) return;
    const v = document.querySelector("video");
    if (!v) return;
    if (v.loop) v.loop = false;

    const now = Date.now();
    if (v.ended || (v.currentTime > 0 && v.currentTime >= v.duration - 0.3)) {
      if (now - lastJump > 2500) {
        lastJump = now;
        const nextBtn = document.querySelector(
          "#navigation-button-down button",
        );
        if (nextBtn) {
          nextBtn.click();
        } else {
          window.dispatchEvent(
            new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true }),
          );
        }
      }
    }
  }, 400);
})();
