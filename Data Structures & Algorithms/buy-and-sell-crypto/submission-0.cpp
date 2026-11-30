class Solution {
public:
    int maxProfit(vector<int>& prices) {
        int best_price = 0;

        int min_price = prices[0];

        for(int i = 0; i < prices.size(); i++){
            int profit = prices[i] - min_price;
            if(profit > best_price){
                best_price = profit;
            }
            if(prices[i] < min_price)
                min_price = prices[i];
        }

        return best_price;
        
    }
};
