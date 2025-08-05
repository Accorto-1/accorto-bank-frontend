const Statements = () => {
  const downloadPDF = () => {
    window.open("https://your-backend-url/api/transactions/statement/pdf", "_blank");
  };
  return (
    <div className="container">
      <h2>Statements</h2>
      <button onClick={downloadPDF}>Download Statement PDF</button>
    </div>
  );
};
export default Statements;
