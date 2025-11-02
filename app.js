let currentTop= 10;
let currentLeft= 10;
const move = (event) =>{
    console.log(event.key);
    let image=document.getElementById("img");
    // Right (d)
    if (event.key === "d") {
    currentLeft += 10;
    image.style.marginLeft = currentLeft + "px";
  }
  // Left (a)
  else if (event.key === "a") {
    currentLeft -= 10;
    image.style.marginLeft = currentLeft + "px";
  }
    // Up (w)
  else if (event.key === "w") {
    currentTop -= 10;
    image.style.marginTop = currentTop + "px";
  }
  // Down (s)
  else if (event.key === "s") {
    currentTop += 10;
    image.style.marginTop = currentTop + "px";
  };
}
// Keyboard key press event listener
document.addEventListener("keydown", move);