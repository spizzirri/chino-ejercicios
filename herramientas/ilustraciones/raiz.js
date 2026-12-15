// Raíz del repo, para que los generadores no dependan de /workspace.
const path = require("path");
module.exports = path.resolve(__dirname, "..", "..");
