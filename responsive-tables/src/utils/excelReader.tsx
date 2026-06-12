import * as XLSX from "xlsx";

export async function readExcel(
  filePath: string
): Promise<Record<string, any>[]> {
  const response = await fetch(filePath);

  const buffer =
    await response.arrayBuffer();

  const workbook = XLSX.read(buffer, {
    type: "array",
  });

  const firstSheet =
    workbook.SheetNames[0];

  const worksheet =
    workbook.Sheets[firstSheet];

  const data =
    XLSX.utils.sheet_to_json(
      worksheet,
      {
        defval: "",
      }
    );

  return data as Record<string, any>[];
}