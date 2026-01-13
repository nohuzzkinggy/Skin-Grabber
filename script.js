function getSkin() {
  const username = document.getElementById("username").value.trim();
  const skinImg = document.getElementById("skin");
  const download = document.getElementById("download");
  const result = document.getElementById("result");
  const error = document.getElementById("error");

  if (!username) {
    error.textContent = "Please enter a username.";
    result.classList.add("hidden");
    return;
  }

  error.textContent = "";

  const skinUrl = `https://mc-heads.net/skin/${username}`;

  // Test if skin exists
  fetch(skinUrl)
    .then(res => {
      if (!res.ok) throw new Error("Skin not found");
      skinImg.src = skinUrl;
      download.href = skinUrl;
      download.download = `${username}-skin.png`;
      result.classList.remove("hidden");
    })
    .catch(() => {
      error.textContent = "Skin not found or invalid username.";
      result.classList.add("hidden");
    });
}