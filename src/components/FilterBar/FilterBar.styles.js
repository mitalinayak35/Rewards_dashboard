import styled from 'styled-components';

export const FilterGroup = styled.div`
  display: flex;
  gap: 30px; /* Increased gap for a cleaner look */
  width: 100%;
`;

export const SelectWrapper = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1; /* This makes both Year and Month take equal width */

  label {
    font-size: 0.85rem;
    color: #4a5568;
    margin-bottom: 8px;
    font-weight: 600;
  }

  select {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background-color: #fff;
  font-size: 0.95rem;
  color: #2d3748;
  cursor: pointer;
  transition: border-color 0.2s;

  &:focus {
    outline: none;
    box-shadow: none;
  }
}
`;