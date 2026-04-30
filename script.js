let img = document.querySelector("img");
let h2 = document.querySelector("h2");
let prevSrc = img.src;
let prevText = h2.innerText;

img.addEventListener("mouseover", () => {
  img.src =
    "https://images.pexels.com/photos/28749618/pexels-photo-28749618.jpeg";
  h2.innerText = "Taj Mahal";
  img.style.border = "2px white";
});

img.addEventListener("mouseleave", () => {
  img.src = prevSrc;
  h2.innerText = prevText;
  img.style.border = "2px solid rgb(70, 112, 228)";
});
