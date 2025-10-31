// cuacaChecker.js
function cekCuaca(weatherData) {
    const { temperature, humidity, windSpeed } = weatherData;

    const cocok = (
        temperature >= 20 &&
        temperature <= 30 &&
        humidity > 50 &&
        windSpeed < 15
    );

    if (cocok) {
        return "Cuaca cocok untuk bercocok tanam.";
    } else {
        return "Cuaca tidak cocok untuk bercocok tanam.";
    }
}

module.exports = { cekCuaca };
