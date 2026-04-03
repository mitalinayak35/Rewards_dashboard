import styled from 'styled-components';

export const DashboardContainer = styled.div`
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f0f4f8; /* Light blue-gray background */
  min-height: 100vh;
  margin: 0;
  padding-bottom: 40px;
`;

export const Header = styled.header`
  background-color: #5d7a99; /* Slate Blue from image */
  color: white;
  padding: 15px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);

  h2 {
    margin: 0;
    font-weight: 400;
    font-size: 1.5rem;
  }

  div {
    font-size: 0.9rem;
  }

  button {
    background: #cbd5e0;
    border: none;
    padding: 5px 15px;
    border-radius: 4px;
    margin-left: 15px;
    cursor: pointer;
    font-weight: 600;
    &:hover { background: #a0aec0; }
  }
`;

export const MainContent = styled.main`
  display: flex;
  padding: 30px 40px;
  gap: 30px;
  max-width: 1400px;
  margin: 0 auto;
`;

export const SidePanel = styled.aside`
  flex: 0 0 300px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  height: fit-content;
  overflow: hidden;
`;

export const DisplayArea = styled.section`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 25px;
`;

export const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 25px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.05);
  
  h3 {
    margin-top: 0;
    color: #2d3748;
    font-size: 1.1rem;
    border-bottom: 1px solid #edf2f7;
    padding-bottom: 15px;
    margin-bottom: 20px;
  }
`;