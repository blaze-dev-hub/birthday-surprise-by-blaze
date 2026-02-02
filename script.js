// Show cake base after 2 sec
setTimeout(() => {
  let base = document.getElementById("base");
  base.style.opacity = "1";
  base.style.transform = "scaleX(1)";
  base.style.transition = "2s";
}, 2000);

// Show cream after 4 sec
setTimeout(() => {
  let cream = document.getElementById("cream");
  cream.style.opacity = "1";
  cream.style.transform = "scaleX(1)";
  cream.style.transition = "2s";
}, 4000);

// Show candle after 6 sec
setTimeout(() => {
  let candle = document.getElementById("candle");
  candle.style.opacity = "1";
  candle.style.transition = "2s";
}, 6000);

// Show flame after 7 sec
setTimeout(() => {
  let flame = document.getElementById("flame");
  flame.style.opacity = "1";
}, 7000);

// Final Birthday Text after 9 sec
setTimeout(() => {
  document.getElementById("final").style.opacity = "1";
  document.getElementById("final").style.transition = "2s";
}, 9000);

