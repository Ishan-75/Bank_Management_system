from openpyxl import Workbook
class ExportFile:
    def __init__(self,db):
        self.db = db
    def export_bank_account(self):
        wb = Workbook()
        sheet1= wb.active
        sheet1.title = "BANK DATA"
        self.db.cursor.execute("SELECT account_no, name, balance FROM accounts")
        data = self.db.cursor.fetchall()
        sheet1.append(["Account No.","Name","Balance"])
        for row in data:
            sheet1.append(row)
        wb.save("Bank_data.xlsx")
        print("Export completed")
    def export_bank_transaction(self):   
        wb = Workbook()
        sheet2 = wb.create_sheet()
        sheet2 = wb.active
        sheet2.title = "BANK TRANSACTION"
        self.db.cursor.execute("SELECT * FROM transactions ORDER BY id DESC")
        data2 = self.db.cursor.fetchall()
        sheet2.append(["Id","Account","Transaction Type","Amount","Date"])
        for row2 in data2:
            sheet2.append(row2)
        wb.save("bank_transaction.xlsx")
        print("Export completed")