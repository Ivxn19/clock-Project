let images = {
    nyc: ["images/nyc1.jpg", "images/nyc2.jpeg", "images/nyc3.jpeg","images/nyc4.jpeg", "images/nyc5.jpg", "images/nyc6.jpg"],
beijing: ["images/be1.jpeg", "images/be2.jpg", "images/be3.jpg", "images/be4.jpeg", "images/be5.jpg", "images/be6.jpg"],
france: ["images/fr1.jpg", "images/fr2.jpeg", "images/fr3.jpg", "images/fr4.jpg", "images/fr5.jpeg", "images/fr6.jpeg"],
brazil: ["images/br1.jpg", "images/br2.jpeg", "images/br3.jpg", "images/br4.jpg", "images/br5.jpeg", "images/br6.jpeg"]
};

function changePhoto() {
    let seconds = new Date().getSeconds();
    let rotate = Math.floor(seconds / 10);
    rotate = rotate % images.nyc.length;

    $("#nyc").attr("src", images.nyc[rotate]);
    $("#beijing").attr("src", images.beijing[rotate]);
    $("#france").attr("src", images.france[rotate]);
    $("#brazil").attr("src", images.brazil[rotate]);
}

setInterval(changePhoto, 1000);

function clocks() {
    let currentTime = new Date();

    let nycHours = currentTime.getHours() % 24;
    if (nycHours.toString().length == 1) {
        nycHours = "0" + nycHours;
    }
    let nycMinutes = currentTime.getMinutes();
    if (nycMinutes.toString().length == 1) {
        nycMinutes = "0" + nycMinutes;
    }
    let nycSeconds = currentTime.getSeconds();
    if (nycSeconds.toString().length == 1) {
        nycSeconds = "0" + nycSeconds;
    }
    $("#nyc_time").text(nycHours + ":" + nycMinutes + ":" + nycSeconds);

    let beijingHours = (currentTime.getHours() + 12) % 24;
    if (beijingHours.toString().length == 1) {
        beijingHours = "0" + beijingHours;
    }
    let beijingMinutes = currentTime.getMinutes();
    if (beijingMinutes.toString().length == 1) {
        beijingMinutes = "0" + beijingMinutes;
    }
    let beijingSeconds = currentTime.getSeconds();
    if (beijingSeconds.toString().length == 1) {
        beijingSeconds = "0" + beijingSeconds;
    }
    $("#beijing_time").text(beijingHours + ":" + beijingMinutes + ":" + beijingSeconds);

    let franceHours = (currentTime.getHours() + 5) % 24;
    if (franceHours.toString().length == 1) {
        franceHours = "0" + franceHours;
    }
    let franceMinutes = currentTime.getMinutes();
    if (franceMinutes.toString().length == 1) {
        franceMinutes = "0" + franceMinutes;
    }
    let franceSeconds = currentTime.getSeconds();
    if (franceSeconds.toString().length == 1) {
        franceSeconds = "0" + franceSeconds;
    }
    $("#france_time").text(franceHours + ":" + franceMinutes + ":" + franceSeconds);

    let brazilHours = (currentTime.getHours() + 1) % 24;
    if (brazilHours.toString().length == 1) {
        brazilHours = "0" + brazilHours;
    }
    let brazilMinutes = currentTime.getMinutes();
    if (brazilMinutes.toString().length == 1) {
        brazilMinutes = "0" + brazilMinutes;
    }
    let brazilSeconds = currentTime.getSeconds();
    if (brazilSeconds.toString().length == 1) {
        brazilSeconds = "0" + brazilSeconds;
    }
    $("#brazil_time").text(brazilHours + ":" + brazilMinutes + ":" + brazilSeconds);
}

setInterval(clocks, 1000);
clocks();