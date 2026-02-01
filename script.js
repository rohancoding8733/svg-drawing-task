const svg = document.getElementById("svgBox");
const clearBtn = document.getElementById("clearBtn");
let isDrawing = false;
let currentPolyline = null;
svg.addEventListener("mousedown", (event) => {
    isDrawing = true;

    currentPolyline = document.createElementNS(
        "http://www.w3.org/2000/svg",
        "polyline"
    );
    currentPolyline.setAttribute("stroke", "black");
    currentPolyline.setAttribute("stroke-width", "2");
    currentPolyline.setAttribute("fill", "none");

    const x = event.offsetX;
    const y = event.offsetY;
    currentPolyline.setAttribute("points", `${x},${y}`);
    svg.appendChild(currentPolyline);
});
svg.addEventListener("mousemove", (event) => {
    if (!isDrawing) return;
    const x = event.offsetX;
    const y = event.offsetY;
    const points = currentPolyline.getAttribute("points");
    currentPolyline.setAttribute("points", `${points} ${x},${y}`);
});
svg.addEventListener("mouseup", () => {
    isDrawing = false;
});
svg.addEventListener("mouseleave", () => {
    isDrawing = false;
});
clearBtn.addEventListener("click", () => {
    svg.innerHTML = "";
});
