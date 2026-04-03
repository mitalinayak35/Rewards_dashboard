import React, { useCallback, useEffect, useMemo, useState } from 'react';
import logger from './logger';
import {
  DashboardContainer, Header, MainContent,
  SidePanel, DisplayArea, Card
} from './styles';
import CustomerList from './components/CustomerList/CustomerList';
import FilterBar from './components/FilterBar/FilterBar';
import RewardsSummary from './components/RewardsSummary/RewardsSummary';
import TransactionTable from './components/TransactionTable/TransactionTable';
import { fetchTransactions } from './services/apiService';
import { calculatePoints } from './utils/rewardCalculator';
import { MONTHS } from './constants/appConstants';

const App = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCustomerId, setSelectedCustomerId] = useState(null);

  const [filters, setFilters] = useState({
    year: 'ALL',
    month: 'ALL'
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const data = await fetchTransactions();
        setTransactions(data);

        if (data.length > 0) {
          setSelectedCustomerId(data[0].customerId);
        }

        logger.info("Data loaded successfully from mock JSON.");
      } catch (err) {
        setError("Failed to load rewards data. Please check your network.");
        logger.error("Data Fetching Error: ", err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const customers = useMemo(() => {
    const unique = {};
    transactions.forEach(t => {
      if (!unique[t.customerId]) {
        unique[t.customerId] = { customerId: t.customerId, name: t.name };
      }
    });
    return Object.values(unique);
  }, [transactions]);

 const filteredTransactions = useMemo(() => {
  return transactions.filter((t) => {
    const tDate = new Date(t.date);
    const matchesCustomer = t.customerId === selectedCustomerId;
    const matchesYear =
      filters.year === 'ALL' || tDate.getFullYear().toString() === filters.year;

    const monthValue = String(tDate.getMonth() + 1).padStart(2, '0');
    const matchesMonth =
      filters.month === 'ALL' || monthValue === filters.month;

    return matchesCustomer && matchesYear && matchesMonth;
  });
}, [transactions, selectedCustomerId, filters]);

const handleCustomerSelect = useCallback((id) => {
  setSelectedCustomerId(id);
  logger.info(`Customer changed to: ${id}`);
}, []);

  const currentMonthLabel = MONTHS.find(m => m.val === filters.month)?.label || "";

  if (loading) return <DashboardContainer><h2>Loading...</h2></DashboardContainer>;
  if (error) return <DashboardContainer><h2>{error}</h2></DashboardContainer>;

  return (
    <DashboardContainer>
      <Header>
        <h2>Retailer Rewards Program Dashboard</h2>
      </Header>

      <MainContent>
        <SidePanel>
          <CustomerList
            customers={customers}
            selectedId={selectedCustomerId}
            onSelect={handleCustomerSelect }
          />
        </SidePanel>

        <DisplayArea>
          <Card>
            <FilterBar filters={filters} setFilters={setFilters} />
          </Card>

          <RewardsSummary
            transactions={filteredTransactions}
          />

          <Card>
            <h3>{currentMonthLabel === 'JAN - DEC (Default)' ? 'Annual' : currentMonthLabel} {filters.year} Transactions</h3>
            <TransactionTable
              transactions={filteredTransactions}
              calculatePoints={calculatePoints}
            />
          </Card>
        </DisplayArea>
      </MainContent>
    </DashboardContainer>
  );
};

export default App;