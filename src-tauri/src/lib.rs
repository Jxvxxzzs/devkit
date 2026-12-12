// DevKit — shell Tauri. Las herramientas viven en el frontend (TypeScript
// puro, probado con vitest); Rust solo aporta la ventana segura offline.
#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .run(tauri::generate_context!())
        .expect("error al ejecutar DevKit");
}
