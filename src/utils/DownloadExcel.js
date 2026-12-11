import ExcelJS from "exceljs";

export async function DownloadExcel({
  tableHead,
  filterVal,
  nameFile,
  nameWorkSheet,
}) {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(nameWorkSheet, {
    views: [{ state: "frozen", ySplit: 1, showGridLines: false }],
  });

  const rows = filterVal.map((row) => row.data);

  // Lebar kolom menyesuaikan isi (min 12, max 45)
  worksheet.columns = tableHead.map((head, i) => {
    const maxLen = rows.reduce(
      (max, r) => Math.max(max, String(r[i] ?? "").length),
      String(head ?? "").length
    );
    return { header: head, width: Math.min(Math.max(maxLen + 4, 12), 45) };
  });

  worksheet.addRows(rows);

  const borderColor = { argb: "FFBFBFBF" };
  const allBorders = {
    top: { style: "thin", color: borderColor },
    left: { style: "thin", color: borderColor },
    bottom: { style: "thin", color: borderColor },
    right: { style: "thin", color: borderColor },
  };

  // Header
  const header = worksheet.getRow(1);
  header.height = 30;
  header.eachCell((cell) => {
    cell.font = { name: "Calibri", size: 11, bold: true, color: { argb: "FFFFFFFF" } };
    cell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF1F4E78" },
    };
    cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
    cell.border = allBorders;
  });

  // Data (tinggi baris tidak dipatok supaya teks panjang otomatis muat)
  for (let rowNumber = 2; rowNumber <= worksheet.rowCount; rowNumber++) {
    const row = worksheet.getRow(rowNumber);

    row.eachCell({ includeEmpty: true }, (cell) => {
      cell.font = { name: "Calibri", size: 10 };
      cell.alignment = {
        vertical: "middle",
        horizontal: typeof cell.value === "number" ? "right" : "left",
        wrapText: true,
      };
      cell.border = allBorders;

      if (rowNumber % 2 === 0) {
        cell.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: { argb: "FFF2F6FA" },
        };
      }
    });
  }

  worksheet.autoFilter = {
    from: { row: 1, column: 1 },
    to: { row: 1, column: tableHead.length },
  };

  // Pengaturan cetak
  const lastCol = worksheet.getColumn(tableHead.length).letter;
  worksheet.pageSetup = {
    paperSize: 9, // A4
    orientation: "landscape",
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    horizontalCentered: true,
    printTitlesRow: "1:1",
    printArea: `A1:${lastCol}${worksheet.rowCount}`,
    margins: {
      left: 0.4,
      right: 0.4,
      top: 0.6,
      bottom: 0.6,
      header: 0.3,
      footer: 0.3,
    },
  };
  worksheet.headerFooter.oddFooter = "&LDicetak: &D&CHalaman &P dari &N&R&A";

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `${nameFile}.xlsx`;
  link.click();

  URL.revokeObjectURL(url);
}