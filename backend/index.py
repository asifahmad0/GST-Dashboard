from flask import Flask, request, jsonify
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"})

    file = request.files['file']
    df = pd.read_excel(file)

    df.columns = df.columns.str.strip()

    total_sales = df['Sales'].sum() if 'Sales' in df.columns else 0
    total_tax = df['GST'].sum() if 'GST' in df.columns else 0

    df['Date'] = pd.to_datetime(df['Date'], errors='coerce')
    df = df.dropna(subset=['Date'])

    monthly = df.groupby(df['Date'].dt.month)['Sales'].sum()
    

    monthly_sales = [0]*12
    for i in monthly.index:
        monthly_sales[i-1] = monthly[i]

    df['Type'] = df['Type'].str.strip()

    output_tax = df[df['Type'] == 'Output']['GST'].sum()
    input_tax = df[df['Type'] == 'Input']['GST'].sum()

    tax_liability = output_tax - input_tax

    return jsonify({
    "total_sales": int(total_sales),
    "total_tax": int(total_tax),
    "monthly_sales": [int(x) for x in monthly_sales],
    "tax_liability": int(tax_liability),
    "input_tax": int(input_tax),
"output_tax": int(output_tax),
})

app.run(debug=True)