function checkHeat() {
    let temp = document.getElementById("temp").value;
    let humidity = document.getElementById("humidity").value;
    let error = document.getElementById("errorMsg");
    error.innerHTML = "";

    if (temp === "" || humidity === "") {
        error.innerHTML = "Please enter temperature and humidity.";
        return;
    }

    temp = Number(temp);
    humidity = Number(humidity);

    let heatIndex = temp + (0.33 * humidity) - 4;

    let status = "";


    if (heatIndex <= 27) {
        status = "Comfortable / Cool";
    } else if (heatIndex <= 32) {
        status = "Warm";
    } else if (heatIndex <= 37) {
        status = "Hot";
    } else if (heatIndex <= 41) {
        status = "Very Hot / Caution";
    } else {
        status = "Extreme / Danger";
    }

  
    alert(
        "Heat Index: " + heatIndex.toFixed(1) + "°C\n" +
        "Status: " + status
    );
}