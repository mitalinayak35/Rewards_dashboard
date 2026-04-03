import React from 'react';
import PropTypes from 'prop-types';
import { calculatePoints } from '../../utils/rewardCalculator';

const RewardsSummary = ({ transactions }) => {
  const summary = transactions.reduce((acc, trans) => {
    const date = new Date(trans.date);
    const monthName = date.toLocaleString('default', { month: 'short' }).toUpperCase();
    const pts = calculatePoints(trans.amount);

    acc.months[monthName] = (acc.months[monthName] || 0) + pts;
    acc.total += pts;
    return acc;
  }, { months: {}, total: 0 });

  return (
    <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
      <div style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', flex: 1, background: '#fff' }}>
        Total Points: <br /><strong>{summary.total}</strong>
      </div>
      {Object.entries(summary.months).map(([month, pts]) => (
        <div key={month} style={{ padding: '15px', border: '1px solid #ddd', borderRadius: '8px', flex: 1, background: '#fff' }}>
          Points ({month}): <br /><strong>{pts}</strong>
        </div>
      ))}
    </div>
  );
};

RewardsSummary.propTypes = {
  transactions: PropTypes.array.isRequired
};

export default React.memo(RewardsSummary);