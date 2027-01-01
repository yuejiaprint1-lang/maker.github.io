/**
 * 岳佳印刷設計｜線上報價洽詢 Google Apps Script
 * 先建立 Google 試算表，再將此程式貼入「擴充功能 > Apps Script」。
 */
const SHEET_NAME = '詢價紀錄';

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) {
      sheet = ss.insertSheet(SHEET_NAME);
      sheet.appendRow([
        '收件時間','產品類別','盒型','印刷類別','印刷面別',
        '長度','寬度','高度','尺寸單位','產品用途','預計數量',
        '紙材','加工需求','預計交期','姓名','聯絡電話',
        '公司／品牌','Email','補充需求','處理狀態','業務備註'
      ]);
      sheet.setFrozenRows(1);
    }
    sheet.appendRow([
      new Date(), data.product || '', data.boxType || '',
      data.printType || '', data.printSide || '',
      data.length || '', data.width || '', data.height || '',
      data.unit || '', data.usage || '', data.quantity || '',
      data.paper || '', data.finishes || '', data.delivery || '',
      data.name || '', data.phone || '', data.company || '',
      data.email || '', data.notes || '', '待處理', ''
    ]);
    return ContentService.createTextOutput(JSON.stringify({ok:true}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput('Yuejia quotation endpoint is running.');
}
