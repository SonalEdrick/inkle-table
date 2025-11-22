import React from "react";
import TaxesTable from "./components/TaxesTable";
import "./styles.css";

export default function App() {
  return (
    <div className="container">
      <h1>Inkle — Taxes</h1>
      <div className="table-wrap">
        <TaxesTable />
      </div>
    </div>
  );
}
