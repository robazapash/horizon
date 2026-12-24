//! Minimal Rust-to-WebAssembly compilation probe for the browser port.

/// A tiny exported function that a browser can call after instantiating the module.
#[unsafe(no_mangle)]
pub extern "C" fn horizon_wasm_smoke() -> u32 {
    42
}
