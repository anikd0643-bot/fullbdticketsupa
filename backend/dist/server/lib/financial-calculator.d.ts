export interface TicketBatch {
    id: string;
    country_code: string;
    airline_name: string;
    flight_date: string;
    buying_price: number;
    quantity: number;
    agent_name: string;
    created_at: string;
}
export interface Ticket {
    id: string;
    batch_id: string;
    flight_number: string;
    status: "available" | "booked" | "locked" | "sold";
    selling_price: number;
    sold_by?: string;
    sold_at?: string;
}
export interface Booking {
    id: string;
    ticket_id: string;
    selling_price: number;
    status: "pending" | "confirmed" | "cancelled" | "expired";
    created_at: string;
    confirmed_at?: string;
}
export interface FinancialSummary {
    totalInvestment: number;
    totalRevenue: number;
    totalProfit: number;
    totalTicketsBought: number;
    totalTicketsSold: number;
    totalTicketsAvailable: number;
    totalTicketsBooked: number;
    totalTicketsLocked: number;
    profitMargin: number;
    inventoryUtilization: number;
    averageBuyingPrice: number;
    averageSellingPrice: number;
    roi: number;
}
export interface CountryFinancials {
    [countryCode: string]: {
        totalInvestment: number;
        totalRevenue: number;
        totalProfit: number;
        ticketsBought: number;
        ticketsSold: number;
        ticketsAvailable: number;
        averageBuyingPrice: number;
        averageSellingPrice: number;
    };
}
/**
 * Calculate comprehensive financial summary
 */
export declare function calculateFinancialSummary(): FinancialSummary;
/**
 * Calculate financials by country
 */
export declare function calculateCountryFinancials(): CountryFinancials;
/**
 * Calculate today's sales
 */
export declare function calculateTodaysSales(): {
    amount: number;
    count: number;
};
/**
 * Get low stock countries (< 20% availability)
 */
export declare function getLowStockCountries(): string[];
/**
 * Calculate profit for a potential sale
 */
export declare function calculatePotentialProfit(ticketId: string, sellingPrice: number): number;
/**
 * Get top performing countries by profit
 */
export declare function getTopPerformingCountries(limit?: number): Array<{
    country_code: string;
    total_profit: number;
    tickets_sold: number;
    profit_per_ticket: number;
}>;
/**
 * Update ticket selling price when creating tickets
 */
export declare function calculateOptimalSellingPrice(buyingPrice: number, countryCode: string): number;
/**
 * Validate booking and ensure inventory consistency
 */
export declare function validateBooking(ticketId: string, sellingPrice: number): {
    valid: boolean;
    error?: string;
    ticketData?: any;
};
//# sourceMappingURL=financial-calculator.d.ts.map