import React from 'react';
import PropTypes from 'prop-types';
import { YEARS, MONTHS } from '../../constants/appConstants'; // Updated import
import { FilterGroup, SelectWrapper } from './FilterBar.styles';

const FilterBar = ({ filters, setFilters }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  return (
    <FilterGroup>
      <SelectWrapper>
        <label>Year</label>
        <select name="year" value={filters.year} onChange={handleChange}>
          {YEARS.map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </SelectWrapper>
      
      <SelectWrapper>
        <label>Month</label>
        <select name="month" value={filters.month} onChange={handleChange}>
          {MONTHS.map(m => (
            <option key={m.val} value={m.val}>{m.label}</option>
          ))}
        </select>
      </SelectWrapper>
    </FilterGroup>
  );
};

FilterBar.propTypes = {
  filters: PropTypes.shape({
    year: PropTypes.string,
    month: PropTypes.string
  }).isRequired,
  setFilters: PropTypes.func.isRequired
};

export default React.memo(FilterBar);