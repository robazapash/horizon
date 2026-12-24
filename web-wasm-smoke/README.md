# Rust to WebAssembly smoke test

This isolated crate checks that the repository's CI can compile Rust for
`wasm32-unknown-unknown`. It is deliberately separate from the native Horizon
workspace so it does not change desktop builds.

The workflow builds a tiny exported function and stores the resulting
`.wasm` file as a GitHub Actions artifact. This is only a toolchain check:
it does not compile or run the Horizon game engine.
