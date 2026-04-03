import React from 'react';
import PropTypes from 'prop-types';
import { ListContainer, ListItem } from './CustomerList.styles';

const CustomerList = ({ customers, selectedId, onSelect }) => {
  return (
    <ListContainer>
      <h3>Customer List</h3>
      <p>Showing {customers.length} Customers</p>
      <hr />
      <ul>
        {customers.map((customer) => (
          <ListItem 
            key={customer.customerId} 
            active={customer.customerId === selectedId}
            onClick={() => onSelect(customer.customerId)}
          >
            {customer.name} ({customer.customerId})
          </ListItem>
        ))}
      </ul>
    </ListContainer>
  );
};

CustomerList.propTypes = {
  customers: PropTypes.arrayOf(PropTypes.shape({
    customerId: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired
  })).isRequired,
  selectedId: PropTypes.string,
  onSelect: PropTypes.func.isRequired
};

export default React.memo(CustomerList);