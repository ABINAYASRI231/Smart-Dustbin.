function scanRFID(type) {
  let waste = document.createElement("div");
  waste.classList.add("waste", type);
  waste.innerText = type === "dry" ? "Dry" : "Wet";

  let binBody = document.querySelector(".bin-body");
  binBody.appendChild(waste);

  setTimeout(() => {
    waste.remove();
  }, 2000);

  document.getElementById("log").innerText =
    "RFID scanned: " + (type === "dry" ? "Dry Waste sent to Dry section" : "Wet Waste sent to Wet section");
}
