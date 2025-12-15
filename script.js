let device, server, service, txCharacteristic, rxCharacteristic;

const SERVICE_UUID = "12345678-1234-1234-1234-1234567890ab";
const CHARACTERISTIC_UUID_TX = "12345678-1234-1234-1234-1234567890ac";
const CHARACTERISTIC_UUID_RX = "12345678-1234-1234-1234-1234567890ad";

async function connect() {
  try {
    device = await navigator.bluetooth.requestDevice({
      filters: [{ name: "ESP32_LED_CTRL" }],
      optionalServices: [SERVICE_UUID],
    });

    server = await device.gatt.connect();
    const service = await server.getPrimaryService(SERVICE_UUID);

    txCharacteristic = await service.getCharacteristic(CHARACTERISTIC_UUID_TX);
    rxCharacteristic = await service.getCharacteristic(CHARACTERISTIC_UUID_RX);

    document.getElementById("status").textContent = "Conectado ✅";

    // Habilitar botões
    document.querySelectorAll("button").forEach((btn) => (btn.disabled = false));
  } catch (error) {
    console.error(error);
  }
}

async function sendCommand(command) {
  if (!rxCharacteristic) return;
  const encoder = new TextEncoder();
  await rxCharacteristic.writeValue(encoder.encode(command));
  console.log("Enviado:", command);
}

document.getElementById("btnConnect").addEventListener("click", connect);

document.getElementById("led1On").addEventListener("click", () => sendCommand("LED1_ON"));
document.getElementById("led1Off").addEventListener("click", () => sendCommand("LED1_OFF"));

document.getElementById("led2On").addEventListener("click", () => sendCommand("LED2_ON"));
document.getElementById("led2Off").addEventListener("click", () => sendCommand("LED2_OFF"));

document.getElementById("led3On").addEventListener("click", () => sendCommand("LED3_ON"));
document.getElementById("led3Off").addEventListener("click", () => sendCommand("LED3_OFF"));
