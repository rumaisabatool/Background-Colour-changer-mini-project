function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
}

document.getElementById("changeColorBtn").addEventListener("click", () => {
    const newColor = getRandomColor();
    document.body.style.backgroundColor = newColor;
});