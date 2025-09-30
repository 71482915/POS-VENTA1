const { contextBridge } = require("electron");

contextBridge.exposeInMainWorld("api", {
  hello: () => "POS listo 🚀"
});