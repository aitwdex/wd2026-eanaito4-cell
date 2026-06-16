import { codeToText } from "./weatherText.js";

document.getElementById("getBtn").addEventListener("click", async () => {
  try {
    const url = document.getElementById("citySelect").value;
    const response = await fetch(url);
    const data = await response.json();
    
    const temp = data.current_weather.temperature;
    const code = data.current_weather.weathercode;
    const weather = codeToText(code);
    
    document.getElementById("temp").textContent = `${weather} / 気温 ${temp}°C`;
  } catch (error) {
    console.error("エラー:", error);
    document.getElementById("temp").textContent = "データの取得に失敗しました";
  }
});