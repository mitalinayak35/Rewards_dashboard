import logger from '../logger';

export const fetchTransactions = async () => {
  logger.info("fetch transaction data..."); 

  return new Promise((resolve, reject) => {
    setTimeout(async () => {
      try {
        const response = await fetch('/data/mockData.json');
        
        if (!response.ok) {
           throw new Error("Network response was not ok");
        }

        const data = await response.json();
        resolve(data);
      } catch (error) {
        logger.error("API Fetch Error: ", error);
        reject(error);
      }
    }, 1000); 
  });
};