import React, { useState } from "react";
import "./App.css";

function FeesBillCalculator() {
  const [tuitionFee, setTuitionFee] = useState("");
  const [standard, setStandard] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [lastDate, setLastDate] = useState("");
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const calculateFees = () => {
    setError("");
    if (!tuitionFee || !standard || !paymentDate || !lastDate) {
      setError("Please fill in all fields.");
      return;
    }

    const tuition = parseFloat(tuitionFee);

    // Calculate Activity Fee
    const activityFee = 0.1 * tuition;

    // Calculate Dress and Hostel based on Standard
    let dressFee = 0;
    let hostelFee = 0;

    if (standard >= 1 && standard <= 3) {
      dressFee = 3000;
      hostelFee = 5000;
    } else if (standard >= 4 && standard <= 6) {
      dressFee = 5000;
      hostelFee = 8000;
    } else if (standard >= 7) {
      dressFee = 10000;
      hostelFee = 10000;
    } else {
      setError("Invalid standard entered.");
      return;
    }

    // Total Fee
    const totalFee = tuition + dressFee + hostelFee + activityFee;

    // Discount calculation
    let discount = 0;
    if (totalFee >= 1000 && totalFee <= 4000) discount = 0.05 * totalFee;
    else if (totalFee >= 4001 && totalFee <= 6000) discount = 0.12 * totalFee;
    else if (totalFee >= 6001 && totalFee <= 8000) discount = 0.17 * totalFee;
    else if (totalFee >= 8001 && totalFee <= 40000) discount = 0.21 * totalFee;

    const discountedTotal = totalFee - discount;

    // Fine calculation
    const payDate = new Date(paymentDate);
    const dueDate = new Date(lastDate);
    const diffTime = payDate - dueDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    let fine = 0;
    if (diffDays > 0 && diffDays <= 30) fine = 0.06 * discountedTotal;
    else if (diffDays >= 31 && diffDays <= 60) fine = 0.12 * discountedTotal;
    else if (diffDays > 60) fine = 0.21 * discountedTotal;

    const finalPayable = discountedTotal + fine;

    setResults({
      tuition,
      dressFee,
      hostelFee,
      activityFee,
      totalFee,
      discount,
      discountedTotal,
      fine,
      finalPayable,
      paymentDate: payDate.toLocaleDateString(),
      lastDate: dueDate.toLocaleDateString(),
    });
  };

  return (
    <div className="App">
      <h2>Fees Bill Calculator</h2>

      <div className="input-group">
        <label>Tuition Fee: </label>
        <input
          type="number"
          value={tuitionFee}
          onChange={(e) => setTuitionFee(e.target.value)}
          min="0"
        />
      </div>

      <div className="input-group">
        <label>Standard of Study: </label>
        <input
          type="number"
          value={standard}
          onChange={(e) => setStandard(e.target.value)}
          min="1"
        />
      </div>

      <div className="input-group">
        <label>Date of Payment: </label>
        <input
          type="date"
          value={paymentDate}
          onChange={(e) => setPaymentDate(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>Last Date of Payment: </label>
        <input
          type="date"
          value={lastDate}
          onChange={(e) => setLastDate(e.target.value)}
        />
      </div>

      <button onClick={calculateFees}>Calculate Fees</button>

      {error && <p className="error">{error}</p>}

      {results && (
        <div className="result">
          <h3>Fee Details</h3>
          <p>Tuition Fee: ₹{results.tuition.toFixed(2)}</p>
          <p>Dress Fee: ₹{results.dressFee.toFixed(2)}</p>
          <p>Hostel Fee: ₹{results.hostelFee.toFixed(2)}</p>
          <p>Activity Fee: ₹{results.activityFee.toFixed(2)}</p>
          <p>Total Fee: ₹{results.totalFee.toFixed(2)}</p>
          <p>Discount: ₹{results.discount.toFixed(2)}</p>
          <p>Discounted Total: ₹{results.discountedTotal.toFixed(2)}</p>
          <p>Fine: ₹{results.fine.toFixed(2)}</p>
          <p>Final Payable Amount: ₹{results.finalPayable.toFixed(2)}</p>
          <p>Payment Date: {results.paymentDate}</p>
          <p>Last Date of Payment: {results.lastDate}</p>
        </div>
      )}
    </div>
  );
}

export default FeesBillCalculator;
