const button = document.getElementById("flip-btn");
const colorName = document.getElementById("color-code");

// CSS color names, written the way they should appear on screen
const colors = [
  "Alice Blue", "Antique White", "Aqua", "Aquamarine", "Azure", "Beige", "Bisque",
  "Blanched Almond", "Blue", "Blue Violet", "Brown", "Burly Wood", "Cadet Blue",
  "Chartreuse", "Chocolate", "Coral", "Cornflower Blue", "Cornsilk", "Crimson",
  "Cyan", "Dark Blue", "Dark Cyan", "Dark Golden Rod", "Dark Gray", "Dark Green",
  "Dark Khaki", "Dark Magenta", "Dark Olive Green", "Dark Orange", "Dark Orchid",
  "Dark Red", "Dark Salmon", "Dark Sea Green", "Dark Slate Blue", "Dark Slate Gray",
  "Dark Turquoise", "Dark Violet", "Deep Pink", "Deep Sky Blue", "Dim Gray",
  "Dodger Blue", "Fire Brick", "Floral White", "Forest Green", "Fuchsia",
  "Gainsboro", "Ghost White", "Gold", "Golden Rod", "Gray", "Green", "Green Yellow",
  "Honey Dew", "Hot Pink", "Indian Red", "Indigo", "Ivory", "Khaki", "Lavender",
  "Lavender Blush", "Lawn Green", "Lemon Chiffon", "Light Blue", "Light Coral",
  "Light Cyan", "Light Golden Rod Yellow", "Light Gray", "Light Green", "Light Pink",
  "Light Salmon", "Light Sea Green", "Light Sky Blue", "Light Slate Gray",
  "Light Steel Blue", "Light Yellow", "Lime", "Lime Green", "Linen", "Magenta",
  "Maroon", "Medium Aqua Marine", "Medium Blue", "Medium Orchid", "Medium Purple",
  "Medium Sea Green", "Medium Slate Blue", "Medium Spring Green",
  "Medium Turquoise", "Medium Violet Red", "Midnight Blue", "Mint Cream",
  "Misty Rose", "Moccasin", "Navajo White", "Navy", "Old Lace", "Olive",
  "Olive Drab", "Orange", "Orange Red", "Orchid", "Pale Golden Rod", "Pale Green",
  "Pale Turquoise", "Pale Violet Red", "Papaya Whip", "Peach Puff", "Peru", "Pink",
  "Plum", "Powder Blue", "Purple", "Rebecca Purple", "Red", "Rosy Brown",
  "Royal Blue", "Saddle Brown", "Salmon", "Sandy Brown", "Sea Green", "Sea Shell",
  "Sienna", "Silver", "Sky Blue", "Slate Blue", "Slate Gray", "Snow",
  "Spring Green", "Steel Blue", "Tan", "Teal", "Thistle", "Tomato", "Turquoise",
  "Violet", "Wheat", "White Smoke", "Yellow", "Yellow Green"
];

// A hidden canvas turns any CSS color name into a hex value we can measure
const ctx = document.createElement("canvas").getContext("2d");

function toHex(cssName) {
  ctx.fillStyle = cssName;
  return ctx.fillStyle; // always returns "#rrggbb"
}

// Pick black or white text depending on how bright the background is
function readableTextColor(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 150 ? "#111111" : "#ffffff";
}

let current = "";

function flipColor() {
  let name;
  do {
    name = colors[Math.floor(Math.random() * colors.length)];
  } while (name === current); // never show the same color twice in a row
  current = name;

  const cssName = name.replace(/\s/g, "").toLowerCase(); // "Dark Orchid" -> "darkorchid"
  document.body.style.backgroundColor = cssName;
  document.body.style.color = readableTextColor(toHex(cssName));
  colorName.textContent = name;
}

button.addEventListener("click", flipColor);
