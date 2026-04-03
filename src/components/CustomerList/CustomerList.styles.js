import styled from 'styled-components';

export const ListContainer = styled.div`
  background: white;
  height: 100%;
  display: flex;
  flex-direction: column;
  /* Set a fixed height or max-height for the scroll area */
  max-height: 80vh; 
  
  h3, p {
    padding: 0 20px;
  }

  ul {
    padding: 0;
    margin: 0;
    /* This allows the list to scroll while the header stays fixed */
    overflow-y: auto; 
    flex: 1;

    /* Optional: Custom Scrollbar Styling to match the professional look */
    &::-webkit-scrollbar {
      width: 6px;
    }
    &::-webkit-scrollbar-track {
      background: #f1f1f1;
    }
    &::-webkit-scrollbar-thumb {
      background: #cbd5e0;
      border-radius: 10px;
    }
    &::-webkit-scrollbar-thumb:hover {
      background: #a0aec0;
    }
  }
`;

export const ListItem = styled.li`
  padding: 15px 20px;
  cursor: pointer;
  border-left: 4px solid ${props => (props.active ? '#3182ce' : 'transparent')};
  background: ${props => (props.active ? '#ebf8ff' : 'transparent')};
  color: ${props => (props.active ? '#2b6cb0' : '#4a5568')};
  font-weight: ${props => (props.active ? '600' : '400')};
  transition: all 0.2s;
  list-style: none;

  &:hover {
    background: #f7fafc;
  }
`;