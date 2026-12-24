const status = document.querySelector("#status");
const canvas = document.querySelector("#screen");

function report(message) {
  status.textContent = message;
}

async function runRustWasm() {
  const response = await fetch("./horizon_wasm_smoke.wasm");
  if (!response.ok) throw new Error(`No se pudo descargar WASM (${response.status}).`);
  const bytes = await response.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const result = instance.exports.horizon_wasm_smoke();
  if (result !== 42) throw new Error(`Resultado inesperado de Rust: ${result}.`);
  return result;
}

async function start() {
  const results = [];

  try {
    const rustResult = await runRustWasm();
    results.push(`Rust/WASM funciona: la función devolvió ${rustResult}`);
  } catch (error) {
    results.push(`Rust/WASM no se pudo ejecutar: ${error.message}`);
  }

  if (!("gpu" in navigator)) {
    report(`${results.join(" · ")} · WebGPU no está disponible en este navegador.`);
    return;
  }

  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) {
      report(`${results.join(" · ")} · Chrome no encontró un adaptador WebGPU.`);
      return;
    }

    const device = await adapter.requestDevice();
    const context = canvas.getContext("webgpu");
    if (!context) {
      report(`${results.join(" · ")} · No se pudo crear el contexto WebGPU.`);
      device.destroy();
      return;
    }

    const format = navigator.gpu.getPreferredCanvasFormat();
    context.configure({ device, format, alphaMode: "opaque" });

    const encoder = device.createCommandEncoder();
    const pass = encoder.beginRenderPass({
      colorAttachments: [{
        view: context.getCurrentTexture().createView(),
        clearValue: { r: 0.035, g: 0.12, b: 0.20, a: 1 },
        loadOp: "clear",
        storeOp: "store"
      }]
    });
    pass.end();
    device.queue.submit([encoder.finish()]);

    results.push(`WebGPU funciona: adaptador disponible, formato ${format}, primer fotograma dibujado`);
    report(results.join(" · "));
    device.lost.then((info) => {
      report(`El dispositivo WebGPU se ha perdido: ${info.message || info.reason}.`);
    });
  } catch (error) {
    report(`${results.join(" · ")} · Error al iniciar WebGPU: ${error.message}`);
  }
}

start();
