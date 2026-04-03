## Project Description

This project is a React-based rewards dashboard built for a retailer rewards program. It allows users to select a customer, filter transactions by year and month, and view reward points at both summary and transaction levels. The application is designed with reusable components, clear state handling, and efficient ren dering behavior for a smooth user experience.

## Features

- Customer list with active selection
- Year and month based filtering
- Reward summary cards
- Transaction table with points per transaction
- Loading and error handling
- Reusable component-based structure
- Reduced unnecessary child component re-renders

### Observed behavior after optimization

- When the selected customer changes:
  - customer list updates to reflect active selection
  - rewards summary updates based on filtered transactions
  - transaction table updates with the selected customer's data
  - unrelated filter UI does not re-render when its inputs remain unchanged


## Tech Stack

- React
- JavaScript
- Styled-components

## Reward Calculation Logic

Reward points are calculated using the standard rules:

- 2 points for every dollar spent above $100
- 1 point for every dollar spent between $50 and $100

### Example

For a transaction of $120:

- First $50 → 0 points
- Next $50 → 50 points
- Remaining $20 → 40 points
- Total = 90 points





## Test Cases

### Test Case 1: Display transactions for selected customer
**Type:** Positive

**Steps:**
1. Launch the application
2. Select a customer from the customer list

**Expected Result:**
- The selected customer is highlighted
- Rewards summary updates correctly
- Transaction table displays the selected customer’s transactions

### Test Case 2: Filter transactions by year and month
**Type:** Positive

**Steps:**
1. Launch the application
2. Select a customer
3. Select a valid year
4. Select a valid month

**Expected Result:**
- Only matching transactions are displayed
- Reward summary updates based on filtered data
- Transaction table shows correct filtered records

### Test Case 3: No transactions found for selected filter combination
**Type:** Negative

**Steps:**
1. Launch the application
2. Select a customer
3. Choose a year and month combination with no matching transactions

**Expected Result:**
- A “No transactions found for this selection” message is displayed
- No application error occurs
- UI remains stable