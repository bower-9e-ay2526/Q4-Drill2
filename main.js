function checkHeat() {
    let temp = document.getElementById("temp").value;
    let humidity = document.getElementById("humidity").value;
    let error = document.getElementById("errorMsg");

    // Clear previous error
    error.innerHTML = "";

    // Validation
    if (temp === "" || humidity === "") {
        error.innerHTML = "Please enter temperature and humidity.";
        return;
    }

    temp = Number(temp);
    humidity = Number(humidity);

    // Heat Index Formula
    let heatIndex = temp + (0.33 * humidity) - 4;

    let status = "";

    // Conditions based on your table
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

    // Output (alert like your screenshot)
    alert(
        "Heat Index: " + heatIndex.toFixed(1) + "°C\n" +
        "Status: " + status
    );
}