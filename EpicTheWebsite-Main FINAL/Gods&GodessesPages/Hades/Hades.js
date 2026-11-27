
cereberus = document.getElementById("Cereberus_img")


cereberus.addEventListener("click", function () {
    console.log("mews")
    var sound = new Audio("cereberus_bark.wav");
    sound.play();
})