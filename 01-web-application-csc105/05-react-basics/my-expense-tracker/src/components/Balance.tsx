type BalanceProps = {
  total: number;
};

function Balance({ total }: BalanceProps) {
  return (
    <div
      style={{
        backgroundColor: '#3498db',
        color: 'white',
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '20px',
        textAlign: 'center'
      }}
    >
      <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 'normal' }}>
        Total Spent
      </h2>
      <p style={{ margin: '10px 0 0 0', fontSize: '32px', fontWeight: 'bold' }}>
        ฿ {total.toLocaleString()}
      </p>
    </div>
  );
}

export default Balance;