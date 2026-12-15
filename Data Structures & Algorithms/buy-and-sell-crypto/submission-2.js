class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let buy=prices[0]; 
        let profit =0; 
        for (let i=1; i< prices.length; i++){
            buy = Math.min(buy, prices[i]);
            profit = Math.max(profit, prices[i]-buy);
        }
        return profit;
    }
}

// class Solution {
//     /**
//      * @param {number[]} prices
//      * @return {number}
//      */
//     maxProfit(prices) {
//         let buyDay = 0;
//         let sellDay = 0;
//         let profit = 0;
//         while(sellDay < prices.length){
//             if(prices[sellDay] < prices[buyDay]){
//                 buyDay = sellDay;
//             }
//             else{
//                 profit = Math.max(profit, prices[sellDay] - prices[buyDay])
//             }
//             sellDay++;
//         }
//         return profit;
//     }
// }

// class Solution {
//     /**
//      * @param {number[]} prices
//      * @return {number}
//      */
//     maxProfit(prices) {
//         let pointer1 = 0;
//         let pointer2 = 1;
//         let maxProfit = 0;
//         while(pointer1<prices.length && pointer2<prices.length+1){
//             if(prices[pointer2]-prices[pointer1]>maxProfit){
//                 maxProfit = prices[pointer2]-prices[pointer1];
//             }
//             if(pointer2 === prices.length-1){
//                 pointer1++;
//                 pointer2 = pointer1 + 1;
//             }
//             else{
//                 pointer2++;
//             }
//         }
//         return maxProfit;
//     }
// }

