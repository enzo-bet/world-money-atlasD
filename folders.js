// Folder name for a currency's pictures: "<CODE> <name>" with accents and symbols removed.
// Example: "CRC Costa Rican colon". Used by the site AND by the folder generator, so they always match.
function folderName(c) {
  return (c.c + " " + c.n)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9 -]/g, "").replace(/\s+/g, " ").trim();
}
