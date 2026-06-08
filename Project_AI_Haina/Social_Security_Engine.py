try:
    import openpyxl
except ImportError:
    print("Warning: 'openpyxl' not found. Please install it using 'pip install openpyxl' to process Excel files.")
    openpyxl = None

import os
import json

class SocialSecurityEngine:
    """
    Social Security Engine (SSE) - Professional Framework
    Designed for Haina Talent Group's Annual Base Adjustment Logic.
    
    Features:
    - Flexible Header Mapping (FHM) Algorithm for non-standard Excel files.
    - Base Adjustment Logic with Cap/Floor constraints.
    - Retroactive Back-payment (补缴) Calculation.
    """

    def __init__(self, config_path=None):
        # Default City Configuration (e.g., Shanghai/General Tier-1 City)
        # These values can be updated via a JSON config file.
        self.config = {
            "city": "Default",
            "max_base_limit": 37302.0,
            "min_base_limit": 7460.0,
            "employer_rate": 0.285,   # Example: 28.5%
            "employee_rate": 0.105,   # Example: 10.5%
            "backpay_month_start": 1, # January
            "adjustment_month": 7,    # July (New base announced)
        }
        
        if config_path and os.path.exists(config_path):
            with open(config_path, 'r', encoding='utf-8') as f:
                self.config.update(json.load(f))

        # Core Mapping Dictionary
        self.mapping_logic = {
            'emp_name': ['姓名', '员工姓名', 'Name', 'Employee Name', '员工'],
            'id_card': ['身份证', '证件号', 'ID Card', 'Identity No', '身份证号'],
            'salary_avg': ['上年度月平均工资', '2025平均工资', '月均工资', 'Salary Avg', '年度平均工资'],
            'current_base': ['当前基数', '原缴费基数', '旧基数', 'Current Base', 'Old Base']
        }

    def mapping_algorithm(self, headers):
        """
        Non-standard Header Mapping Algorithm.
        Scans provided headers and returns a mapping of standard keys to column indices.
        """
        mapped_indices = {}
        header_normalized = [str(h).strip().upper() for h in headers]
        
        for std_key, aliases in self.mapping_logic.items():
            best_match = None
            # Priority 1: Exact Match (Normalized)
            for i, h in enumerate(header_normalized):
                if h in [a.upper() for a in aliases]:
                    best_match = i + 1
                    break
            
            # Priority 2: Substring Match
            if best_match is None:
                for i, h in enumerate(header_normalized):
                    if any(a.upper() in h for a in aliases) or any(h in a.upper() for a in aliases):
                        best_match = i + 1
                        break
            
            if best_match:
                mapped_indices[std_key] = best_match
        
        return mapped_indices

    def calculate_backpayment(self, avg_salary, current_base):
        """
        The "Annual Base Adjustment" Logic.
        """
        # 1. New Base Calculation (Cap & Floor)
        new_base = max(min(avg_salary, self.config['max_base_limit']), self.config['min_base_limit'])
        
        # 2. Difference Calculation
        base_diff = new_base - current_base
        
        # 3. Monthly Contribution Difference
        total_rate = self.config['employer_rate'] + self.config['employee_rate']
        monthly_diff = base_diff * total_rate
        
        # 4. Total Back-payment (Jan to June if adjustment is in July)
        backpay_months = self.config['adjustment_month'] - self.config['backpay_month_start']
        total_backpay = monthly_diff * backpay_months if backpay_months > 0 else 0
        
        return {
            "new_base": round(new_base, 2),
            "base_diff": round(base_diff, 2),
            "monthly_diff": round(monthly_diff, 2),
            "total_backpay": round(total_backpay, 2)
        }

    def predict_backpayment_risk(self, emp_name, current_base, resingation_date=None):
        """
        [PROACTIVE FEATURE] - Risk-based prediction for lagging bills.
        Identifies employees leaving soon and estimates their "Invisible Debt"
        to prevent bad debts from late social security bills.
        """
        # Placeholder for complex prediction logic based on city policy trends
        predicted_new_base = current_base * 1.05 # Assume 5% average increase
        est_monthly_diff = (predicted_new_base - current_base) * (self.config['employer_rate'] + self.config['employee_rate'])
        
        # Calculate months from Jan to today
        import datetime
        today = datetime.date.today()
        elapsed_months = today.month - self.config['backpay_month_start']
        
        estimated_debt = est_monthly_diff * max(0, elapsed_months)
        
        risk_level = "LOW"
        if resingation_date:
            risk_level = "HIGH (Resigning)"
        elif estimated_debt > 1000:
            risk_level = "MEDIUM (High Amount)"
            
        return {
            "emp_name": emp_name,
            "estimated_debt": round(estimated_debt, 2),
            "risk_level": risk_level,
            "action_recommendation": "Pre-deduct from final salary" if risk_level == "HIGH (Resigning)" else "Monitor"
        }

    def run(self, input_file, output_file=None):
        """
        Main execution flow: Load -> Map -> Calculate -> Export.
        """
        if not os.path.exists(input_file):
            print(f"Error: File {input_file} not found.")
            return

        wb = openpyxl.load_workbook(input_file, data_only=True)
        ws = wb.active
        
        # Extract headers from the first row
        raw_headers = [cell.value for cell in ws[1]]
        mapped_headers = self.mapping_algorithm(raw_headers)
        
        # Validation
        required = ['emp_name', 'salary_avg', 'current_base']
        missing = [r for r in required if r not in mapped_headers]
        if missing:
            print(f"Error: Could not map required columns: {missing}")
            print(f"Detected Headers: {raw_headers}")
            return

        # Prepare Result Columns
        start_col = ws.max_column + 1
        result_headers = ["Calculated New Base", "Base Difference", "Monthly Diff (E+P)", "Total Backpay (Jan-Jun)"]
        for i, h in enumerate(result_headers):
            ws.cell(row=1, column=start_col + i, value=h).font = openpyxl.styles.Font(bold=True)

        # Iterate through data
        for row_idx in range(2, ws.max_row + 1):
            try:
                # Read values using mapped indices
                avg_sal = float(ws.cell(row=row_idx, column=mapped_headers['salary_avg']).value or 0)
                cur_base = float(ws.cell(row=row_idx, column=mapped_headers['current_base']).value or 0)
                
                # Perform Calculation
                results = self.calculate_backpayment(avg_sal, cur_base)
                
                # Write back to Excel
                ws.cell(row=row_idx, column=start_col, value=results['new_base'])
                ws.cell(row=row_idx, column=start_col + 1, value=results['base_diff'])
                ws.cell(row=row_idx, column=start_col + 2, value=results['monthly_diff'])
                ws.cell(row=row_idx, column=start_col + 3, value=results['total_backpay'])
            except Exception as e:
                print(f"Skipping row {row_idx} due to error: {e}")

        # Save Result
        if not output_file:
            output_file = input_file.replace(".xlsx", "_Adjusted.xlsx")
        
        wb.save(output_file)
        print(f"Success: Adjustment calculation completed.")
        print(f"Mapped Columns: {mapped_headers}")
        print(f"Result saved to: {output_file}")

if __name__ == "__main__":
    # Integration Example
    engine = SocialSecurityEngine()
    
    # Note: To run this, place a sample Excel in the directory
    # engine.run("salary_history_2025.xlsx")
    
    print("--- Haina Social Security Engine v1.0 ---")
    print("Logic: Annual Base Adjustment + FHM Mapping Algorithm")
