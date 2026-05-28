function generatePDFLinksSheet() {

  // Paste your parent folder ID here
  const PARENT_FOLDER_ID = "PASTE_FOLDER_ID_HERE";

  // Create new spreadsheet
  const spreadsheet = SpreadsheetApp.create("PDF Links Output");
  const sheet = spreadsheet.getActiveSheet();

  // Header row
  sheet.appendRow([
    "File Name",
    "Drive Link",
    "Folder Path"
  ]);

  // Get parent folder
  const parentFolder = DriveApp.getFolderById("1MgvaajRgrrv909T1zlE2dgV3hwXRUd2O");

  // Start scanning
  scanFolders(parentFolder, sheet, parentFolder.getName());

  Logger.log("Spreadsheet URL: " + spreadsheet.getUrl());

  SpreadsheetApp.flush();

  Logger.log("Done!");
}


function scanFolders(folder, sheet, currentPath) {

  // Get all files in current folder
  const files = folder.getFiles();

  while (files.hasNext()) {

    const file = files.next();

    // Only PDFs
    if (file.getMimeType() === MimeType.PDF) {

      sheet.appendRow([
        file.getName(),
        file.getUrl(),
        currentPath
      ]);
    }
  }

  // Scan subfolders recursively
  const subFolders = folder.getFolders();

  while (subFolders.hasNext()) {

    const subFolder = subFolders.next();

    scanFolders(
      subFolder,
      sheet,
      currentPath + " / " + subFolder.getName()
    );
  }
}