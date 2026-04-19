/**
 * Google Apps Script — Web App for BudgetManager backend.
 * Deploy as: Execute as "Me", Access "Anyone" (with Google account).
 *
 * Copy this file into a new Apps Script project bound to your Google Sheet.
 * Deploy → New deployment → Web app.
 *
 * Sheet tabs expected: Transactions, Budgets, Goals, Config, Gamification, SplitExpenses, Recurring
 */

/* eslint-disable @typescript-eslint/no-unused-vars */

const SPREADSHEET_ID = ''; // Fill with your Sheet ID

function doGet(e) {
    const action = e.parameter.action;
    const tab = e.parameter.tab;

    if (action === 'read' && tab) {
        return readTab(tab);
    }

    return jsonResponse({ error: 'Invalid action' }, 400);
}

function doPost(e) {
    const body = JSON.parse(e.postData.contents);

    if (body.action === 'batch' && Array.isArray(body.writes)) {
        return processBatch(body.writes);
    }

    if (body.action === 'write' && body.tab && body.row) {
        return writeRow(body.tab, body.row);
    }

    if (body.action === 'delete' && body.tab && body.id) {
        return deleteRow(body.tab, body.id);
    }

    return jsonResponse({ error: 'Invalid action' }, 400);
}

function readTab(tabName) {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(tabName);
    if (!sheet) return jsonResponse({ error: 'Tab not found: ' + tabName }, 404);

    const data = sheet.getDataRange().getValues();
    if (data.length < 2) return jsonResponse({ rows: [] });

    const headers = data[0].map(h => String(h).trim());
    const rows = [];

    for (let i = 1; i < data.length; i++) {
        const row = {};
        for (let j = 0; j < headers.length; j++) {
            row[headers[j]] = data[i][j];
        }
        row.rowIndex = i + 1;
        rows.push(row);
    }

    return jsonResponse({ rows });
}

function writeRow(tabName, rowData) {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(tabName);
    if (!sheet) return jsonResponse({ error: 'Tab not found: ' + tabName }, 404);

    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];

    // Check if row exists (update) or is new (append)
    if (rowData.id) {
        const data = sheet.getDataRange().getValues();
        const idCol = headers.indexOf('id');
        if (idCol === -1) idCol = headers.indexOf('Id');

        for (let i = 1; i < data.length; i++) {
            if (String(data[i][idCol]) === String(rowData.id)) {
                // Update existing row
                const values = headers.map(h => rowData[h] !== undefined ? rowData[h] : '');
                sheet.getRange(i + 1, 1, 1, headers.length).setValues([values]);
                return jsonResponse({ updated: true, rowIndex: i + 1 });
            }
        }
    }

    // Append new row
    const values = headers.map(h => rowData[h] !== undefined ? rowData[h] : '');
    sheet.appendRow(values);
    return jsonResponse({ created: true, rowIndex: sheet.getLastRow() });
}

function deleteRow(tabName, id) {
    const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = ss.getSheetByName(tabName);
    if (!sheet) return jsonResponse({ error: 'Tab not found: ' + tabName }, 404);

    const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
    const data = sheet.getDataRange().getValues();
    let idCol = headers.indexOf('id');
    if (idCol === -1) idCol = headers.indexOf('Id');

    for (let i = 1; i < data.length; i++) {
        if (String(data[i][idCol]) === String(id)) {
            sheet.deleteRow(i + 1);
            return jsonResponse({ deleted: true });
        }
    }

    return jsonResponse({ error: 'Row not found' }, 404);
}

function processBatch(writes) {
    const results = [];
    for (const write of writes) {
        try {
            if (write.action === 'create' || write.action === 'update') {
                writeRow(write.tab, write.payload);
                results.push({ id: write.id, status: 'ok' });
            } else if (write.action === 'delete') {
                deleteRow(write.tab, write.payload.id);
                results.push({ id: write.id, status: 'ok' });
            }
        } catch (err) {
            results.push({ id: write.id, status: 'error', message: err.message });
        }
    }
    return jsonResponse({ results });
}

function jsonResponse(data, code) {
    return ContentService.createTextOutput(JSON.stringify(data))
        .setMimeType(ContentService.MimeType.JSON);
}
