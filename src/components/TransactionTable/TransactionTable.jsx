import React from 'react';
import PropTypes from 'prop-types';

const TransactionTable = ({ transactions, calculatePoints }) => {
  if (!transactions || transactions.length === 0) {
    return <div style={{ padding: '20px' }}>No transactions found for this selection.</div>;
  }

  return (
    <div style={{ overflowX: 'auto' }}>
      <table width="100%" style={{ textAlign: 'left', borderCollapse: 'collapse' }}>
        <thead>
          <tr style={{ background: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
            <th style={{ padding: '12px' }}>Date</th>
            <th style={{ padding: '12px' }}>Transaction ID</th>
            <th style={{ padding: '12px' }}>Amount</th>
            <th style={{ padding: '12px' }}>Points</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.transactionId} style={{ borderBottom: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{t.date}</td>
              <td style={{ padding: '12px' }}>{t.transactionId}</td>
              <td style={{ padding: '12px' }}>${t.amount.toFixed(2)}</td>
              <td style={{ padding: '12px' }}>
                <strong>{calculatePoints(t.amount)} pts</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
 
TransactionTable.propTypes = {
  transactions: PropTypes.array.isRequired,
  calculatePoints: PropTypes.func.isRequired
};

export default React.memo(TransactionTable);