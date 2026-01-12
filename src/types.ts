export interface Event {
    id?: number;
    title: string;
    description?: string;
    startDateTime: string; // ISO String
    endDateTime: string;   // ISO String
    location?: string;
    isTodo?: boolean;
    completed?: boolean;
}

export interface CalendarProps {
    currentDate: Date;
    onDateChange: (date: Date) => void;
}
