function saklar() {
  const toggle1 = document.getElementById("default-toggle1");
  const toggle2 = document.getElementById("default-toggle2");
  const toggle3 = document.getElementById("default-toggle3");

  const lampu1 = document.getElementById("lampu1");
  const lampu2 = document.getElementById("lampu2");
  const lampu3 = document.getElementById("lampu3");

  // EFEK LAMPU
  function efekLampu(lampu, status) {
    lampu.style.transition = "all 0.3s ease";

    if (status) {
      lampu.style.filter = "drop-shadow(0 0 25px yellow)";
      lampu.style.transform = "scale(1.1)";

      lampu.animate(
        [{ opacity: 0.6 }, { opacity: 1 }, { opacity: 0.8 }, { opacity: 1 }],
        {
          duration: 300,
          iterations: 1,
        },
      );
    } else {
      lampu.style.filter = "none";
      lampu.style.transform = "scale(1)";
    }
  }

  // LAMPU 1
  lampu1.src = toggle1.checked
    ? "assets/images/On.png"
    : "assets/images/Off.png";
  efekLampu(lampu1, toggle1.checked);

  // LAMPU 2
  lampu2.src = toggle2.checked
    ? "assets/images/On.png"
    : "assets/images/Off.png";
  efekLampu(lampu2, toggle2.checked);

  // LAMPU 3
  lampu3.src = toggle3.checked
    ? "assets/images/On.png"
    : "assets/images/Off.png";
  efekLampu(lampu3, toggle3.checked);
}
