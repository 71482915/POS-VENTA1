const XLSX = require("xlsx");
const path = require("path");

function exportToExcel(data, filename = "inventario.xlsx") {
  const ws = XLSX.utils.json_to_sheet(data);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Inventario");
  XLSX.writeFile(wb, path.join(__dirname, filename));
}

function importFromExcel(filePath) {
  const wb = XLSX.readFile(filePath);
  const ws = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(ws);
}

module.exports = { exportToExcel, importFromExcel };