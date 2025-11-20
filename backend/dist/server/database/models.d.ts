export interface User {
    id: string;
    username: string;
    password_hash?: string;
    name: string;
    email?: string;
    phone?: string;
    role: "admin" | "manager" | "staff";
    status: "active" | "inactive";
    last_login?: string;
    created_at: string;
    updated_at: string;
}
export declare class UserRepository {
    static findById(id: string): User | undefined;
    static findByUsername(username: string): User | undefined;
    static findAll(): User[];
    static create(userData: Omit<User, "id" | "created_at" | "updated_at"> & {
        password: string;
    }): User;
    static update(id: string, updates: Partial<User>): User | undefined;
    static updateLastLogin(id: string): void;
    static verifyPassword(password: string, hash: string): boolean;
    static delete(id: string): boolean;
}
export interface Country {
    code: string;
    name: string;
    flag: string;
    created_at: string;
}
export declare class CountryRepository {
    static findAll(): Country[];
    static findByCode(code: string): Country | undefined;
}
export interface Airline {
    id: string;
    name: string;
    code?: string;
    created_at: string;
}
export declare class AirlineRepository {
    static findAll(): Airline[];
    static findById(id: string): Airline | undefined;
    static findByName(name: string): Airline | undefined;
}
export interface TicketBatch {
    id: string;
    country_code: string;
    airline_name: string;
    flight_date: string;
    flight_time: string;
    buying_price: number;
    quantity: number;
    agent_name: string;
    agent_contact?: string;
    agent_address?: string;
    remarks?: string;
    document_url?: string;
    created_by: string;
    created_at: string;
}
export declare class TicketBatchRepository {
    static findAll(): TicketBatch[];
    static findById(id: string): TicketBatch | undefined;
    static findByCountry(countryCode: string): TicketBatch[];
    static create(batchData: Omit<TicketBatch, "id" | "created_at">): TicketBatch;
    static getStatsByCountry(): Array<{
        country_code: string;
        total_tickets: number;
        available_tickets: number;
    }>;
}
export interface Ticket {
    id: string;
    batch_id: string;
    flight_number: string;
    status: "available" | "booked" | "locked" | "sold";
    selling_price: number;
    aircraft?: string;
    terminal?: string;
    arrival_time?: string;
    duration?: string;
    available_seats: number;
    total_seats: number;
    locked_until?: string;
    sold_by?: string;
    sold_at?: string;
    created_at: string;
    updated_at: string;
}
export interface TicketWithBatch extends Ticket {
    batch: TicketBatch;
    country: Country;
}
export declare class TicketRepository {
    static findAll(): TicketWithBatch[];
    static findById(id: string): TicketWithBatch | undefined;
    static findByCountry(countryCode: string): TicketWithBatch[];
    static create(ticketData: Omit<Ticket, "id" | "created_at" | "updated_at">): Ticket;
    static updateStatus(id: string, status: Ticket["status"], soldBy?: string): boolean;
    static getDashboardStats(): {
        todaysSales: {
            count: number;
            amount: number;
        };
        totalBookings: number;
        totalTickets: number;
        availableTickets: number;
        lockedTickets: number;
        soldTickets: number;
        totalInventory: number;
        totalInvestment: number;
        estimatedProfit: number;
    };
    private static mapTicketWithBatch;
}
export interface Booking {
    id: string;
    ticket_id: string;
    agent_name: string;
    agent_phone?: string;
    agent_email?: string;
    passenger_name: string;
    passenger_passport: string;
    passenger_phone: string;
    passenger_email?: string;
    pax_count: number;
    selling_price: number;
    payment_type: "full" | "partial";
    partial_amount?: number;
    payment_method: string;
    payment_details?: string;
    comments?: string;
    status: "pending" | "confirmed" | "cancelled" | "expired";
    created_by: string;
    confirmed_at?: string;
    expires_at?: string;
    created_at: string;
    updated_at: string;
}
export declare class BookingRepository {
    static findAll(): Booking[];
    static transformForFrontend(booking: Booking): {
        agentInfo: {
            name: string;
            phone: string | undefined;
            email: string | undefined;
        };
        passengerInfo: {
            name: string;
            passportNo: string;
            phone: string;
            email: string | undefined;
            paxCount: number;
        };
        id: string;
        ticket_id: string;
        agent_name: string;
        agent_phone?: string;
        agent_email?: string;
        passenger_name: string;
        passenger_passport: string;
        passenger_phone: string;
        passenger_email?: string;
        pax_count: number;
        selling_price: number;
        payment_type: "full" | "partial";
        partial_amount?: number;
        payment_method: string;
        payment_details?: string;
        comments?: string;
        status: "pending" | "confirmed" | "cancelled" | "expired";
        created_by: string;
        confirmed_at?: string;
        expires_at?: string;
        created_at: string;
        updated_at: string;
    };
    static findAllForFrontend(): {
        agentInfo: {
            name: string;
            phone: string | undefined;
            email: string | undefined;
        };
        passengerInfo: {
            name: string;
            passportNo: string;
            phone: string;
            email: string | undefined;
            paxCount: number;
        };
        id: string;
        ticket_id: string;
        agent_name: string;
        agent_phone?: string;
        agent_email?: string;
        passenger_name: string;
        passenger_passport: string;
        passenger_phone: string;
        passenger_email?: string;
        pax_count: number;
        selling_price: number;
        payment_type: "full" | "partial";
        partial_amount?: number;
        payment_method: string;
        payment_details?: string;
        comments?: string;
        status: "pending" | "confirmed" | "cancelled" | "expired";
        created_by: string;
        confirmed_at?: string;
        expires_at?: string;
        created_at: string;
        updated_at: string;
    }[];
    static findById(id: string): Booking | undefined;
    static findByUser(userId: string): Booking[];
    static create(bookingData: Omit<Booking, "id" | "created_at" | "updated_at">): Booking;
    static updateStatus(id: string, status: Booking["status"]): boolean;
}
export interface SystemSetting {
    key: string;
    value: string;
    updated_at: string;
}
export declare class SystemSettingsRepository {
    static findAll(): Record<string, string>;
    static get(key: string): string | undefined;
    static set(key: string, value: string): void;
    static setBatch(settings: Record<string, string>): void;
}
export interface ActivityLog {
    id: string;
    user_id: string;
    action: string;
    entity_type: string;
    entity_id?: string;
    details?: string;
    ip_address?: string;
    user_agent?: string;
    created_at: string;
}
export declare class ActivityLogRepository {
    static create(logData: Omit<ActivityLog, "id" | "created_at">): ActivityLog;
    static findByUser(userId: string, limit?: number): ActivityLog[];
    static findRecent(limit?: number): ActivityLog[];
}
export interface UmrahWithTransport {
    id: string;
    passenger_name: string;
    pnr: string;
    passport_number: string;
    flight_airline_name: string;
    departure_date: string;
    return_date: string;
    approved_by: string;
    reference_agency: string;
    emergency_flight_contact: string;
    passenger_mobile: string;
    created_by: string;
    created_at: string;
    updated_at: string;
}
export declare class UmrahWithTransportRepository {
    static findAll(): UmrahWithTransport[];
    static findById(id: string): UmrahWithTransport | undefined;
    static findByPassenger(passengerName: string): UmrahWithTransport[];
    static create(packageData: Omit<UmrahWithTransport, "id" | "created_at" | "updated_at">): UmrahWithTransport;
    static update(id: string, updateData: Partial<Omit<UmrahWithTransport, "id" | "created_at" | "updated_at">>): UmrahWithTransport | undefined;
    static delete(id: string): boolean;
    static search(searchTerm: string): UmrahWithTransport[];
}
export interface UmrahWithoutTransport {
    id: string;
    flight_departure_date: string;
    return_date: string;
    passenger_name: string;
    passport_number: string;
    entry_recorded_by: string;
    total_amount: number;
    amount_paid: number;
    remaining_amount: number;
    last_payment_date?: string;
    remarks?: string;
    created_by: string;
    created_at: string;
    updated_at: string;
}
export declare class UmrahWithoutTransportRepository {
    static findAll(): UmrahWithoutTransport[];
    static findById(id: string): UmrahWithoutTransport | undefined;
    static findByPassenger(passengerName: string): UmrahWithoutTransport[];
    static findPendingPayments(): UmrahWithoutTransport[];
    static create(packageData: Omit<UmrahWithoutTransport, "id" | "created_at" | "updated_at">): UmrahWithoutTransport;
    static update(id: string, updateData: Partial<Omit<UmrahWithoutTransport, "id" | "created_at" | "updated_at">>): UmrahWithoutTransport | undefined;
    static updatePayment(id: string, amountPaid: number, lastPaymentDate?: string): UmrahWithoutTransport | undefined;
    static delete(id: string): boolean;
    static search(searchTerm: string): UmrahWithoutTransport[];
    static getPaymentSummary(): {
        totalPackages: number;
        totalAmount: number;
        totalPaid: number;
        totalRemaining: number;
        pendingPackages: number;
    };
}
export interface UmrahGroupTicket {
    id: string;
    group_name: string;
    package_type: "with-transport" | "without-transport";
    departure_date: string;
    return_date: string;
    ticket_count: number;
    total_cost: number;
    average_cost_per_ticket: number;
    agent_name: string;
    agent_contact?: string;
    purchase_notes?: string;
    departure_airline?: string;
    departure_flight_number?: string;
    departure_time?: string;
    departure_route?: string;
    return_airline?: string;
    return_flight_number?: string;
    return_time?: string;
    return_route?: string;
    remaining_tickets?: number;
    created_by: string;
    created_at: string;
    updated_at: string;
}
export interface UmrahGroupBooking {
    id: string;
    group_ticket_id: string;
    passenger_id: string;
    passenger_type: "with-transport" | "without-transport";
    assigned_at: string;
    assigned_by: string;
}
export declare class UmrahGroupTicketRepository {
    static findAll(): UmrahGroupTicket[];
    static findById(id: string): UmrahGroupTicket | undefined;
    static findByPackageType(packageType: "with-transport" | "without-transport"): UmrahGroupTicket[];
    static findByDateRange(startDate: string, endDate: string): UmrahGroupTicket[];
    static create(ticketData: Omit<UmrahGroupTicket, "id" | "created_at" | "updated_at">): UmrahGroupTicket;
    static update(id: string, updateData: Partial<Omit<UmrahGroupTicket, "id" | "created_at" | "updated_at">>): UmrahGroupTicket | undefined;
    static delete(id: string): boolean;
    static getGroupsByDateRange(packageType: "with-transport" | "without-transport"): Array<{
        departure_date: string;
        return_date: string;
        group_count: number;
        total_tickets: number;
        total_cost: number;
        groups: UmrahGroupTicket[];
    }>;
    static search(searchTerm: string): UmrahGroupTicket[];
    static updateRemainingTickets(groupTicketId: string): void;
    static findAvailableGroupTickets(packageType: "with-transport" | "without-transport", departureDate: string, returnDate: string): UmrahGroupTicket[];
    static autoAssignToGroupTicket(passengerId: string, passengerType: "with-transport" | "without-transport", departureDate: string, returnDate: string, assignedBy: string): UmrahGroupBooking | null;
    static initializeRemainingTickets(): void;
}
export declare class UmrahGroupBookingRepository {
    static findAll(): UmrahGroupBooking[];
    static findByGroupTicketId(groupTicketId: string): UmrahGroupBooking[];
    static findByPassengerId(passengerId: string, passengerType: "with-transport" | "without-transport"): UmrahGroupBooking | undefined;
    static create(bookingData: Omit<UmrahGroupBooking, "id" | "assigned_at">): UmrahGroupBooking;
    static delete(id: string): boolean;
    static deleteByPassenger(passengerId: string, passengerType: "with-transport" | "without-transport"): boolean;
}
//# sourceMappingURL=models.d.ts.map