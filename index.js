let btn = document.querySelector("button");
let main = document.querySelector("main");

let arr = [
  "Happiness is a choice.",
  "A light heart lives long.",
  "Wake up and live.",
  "Don't worry, be happy.",
  "Wisdom begins in wonder",
  "Earth laughs in flowers",
  "Courage doesn't always roar.",
  "Happiness depends upon ourselves.",
];

btn.addEventListener("click", function () {
  let a = Math.floor(Math.random() * arr.length);
  let x = Math.floor(Math.random() * 100);
  let y = Math.floor(Math.random() * 100);
  let r = Math.floor(Math.random() * 360);
  let s = Math.floor(Math.random() * 3) + 1;
  let c1 = Math.floor(Math.random() * 256);
  let c2 = Math.floor(Math.random() * 256);
  let c3 = Math.floor(Math.random() * 256);

  let h1 = document.createElement("h1");
  h1.innerHTML = arr[a];
  h1.style.position = "absolute";
  h1.style.left = x + "%";
  h1.style.top = y + "%";
  h1.style.rotate = r + "deg";
  h1.style.scale = s;
  h1.style.color = `rgb(${c1},${c2},${c3})`;
  main.appendChild(h1);
});
main.addEventListener("mousemove", function () {
  let div = document.createElement("div");
  let x = Math.floor(Math.random() * 100);
  let y = Math.floor(Math.random() * 100);
  let c1 = Math.floor(Math.random() * 256);
  let c2 = Math.floor(Math.random() * 256);
  let c3 = Math.floor(Math.random() * 256);
  div.style.height = "40px";
  div.style.width = "40px";
  div.style.borderRadius = "50px";
  div.style.position = "absolute";
  div.style.left = x + "%";
  div.style.top = y + "%";
  div.style.border = `5px solid rgb(${c1},${c2},${c3})`;
  div.style.filter = `blur(4px)`;
  div.style.backgroundColor = `transparent`;
  main.appendChild(div);
});
