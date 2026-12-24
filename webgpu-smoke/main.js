const status = document.querySelector("#status");
const canvas = document.querySelector("#screen");

function report(message) {
  status.textContent = message;
}

async function start() {
  if (!("gpu" in navigator)) {
    report("WebGPU no está disponible. Comprueba que usas una versión reciente de Chrome y que la aceleración gráfica está habilitada.");
    return;
  }

  try {
    const adapter = await navigator.gpu.requestAdapter();
    if (!adapter) {
      report("Chrome reconoce WebGPU, pero no encontró un adaptador gráfico compatible.");
      return;
    }

    const device = await adapter.requestDevice();
    const context = canvas.getContext("webgpu");
    if (!context) {
      report("No se pudo crear el contexto WebGPU del lienzo.");
      device.destroy();
      return;
    }

    const format = navigator.gpu.getPreferredCanvasFormat();
    context.configure({
      device,
      format,
      alphaMode: "opaque"
    });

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

    report(`¡WebGPU funciona! Adaptador: ${adapter.info?.description || "disponible"}. Formato: ${format}. Se ha dibujado el primer fotograma.`);
    device.lost.then((info) => {
      report(`El dispositivo WebGPU se ha perdido: ${info.message || info.reason}.`);
    });
  } catch (error) {
    report(`Error al iniciar WebGPU: ${error.message}`);
  }
}

start();
