import React, { useState, useEffect } from 'react';
import type { Event } from '../types';
import { api } from '../api';
import EventForm from './EventForm';
import { useAuth } from '../context/AuthContext';

interface CalendarProps {
    currentDate: Date;
    onDateChange: (date: Date) => void;
}

const Calendar: React.FC<CalendarProps> = ({ currentDate, onDateChange }) => {
    const [events, setEvents] = useState<Event[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [editingEvent, setEditingEvent] = useState<Event | null>(null);
    const { user } = useAuth();

    useEffect(() => {
        if (user) loadEvents();
    }, [user, currentDate]);

    const loadEvents = async () => {
        if (!user) return;
        try {
            const data = await api.getAllEvents(user.id);
            setEvents(data);
        } catch (error) {
            console.error('이벤트 로딩 실패:', error);
        }
    };

    const getDaysInMonth = (date: Date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        return new Date(year, month + 1, 0).getDate();
    };

    const getFirstDayOfMonth = (date: Date) => {
        return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
    };

    const handlePrevMonth = () => {
        onDateChange(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        onDateChange(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleDayClick = (day: number) => {
        const clickedDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
        setSelectedDate(clickedDate);
        setEditingEvent(null);
        setIsModalOpen(true);
    };

    const handleEventClick = (e: React.MouseEvent, event: Event) => {
        e.stopPropagation();
        setEditingEvent(event);
        setIsModalOpen(true);
    };

    const handleSaveEvent = async (eventData: Event) => {
        if (!user) return;
        try {
            if (editingEvent && editingEvent.id) {
                await api.updateEvent(editingEvent.id, eventData);
            } else {
                await api.createEvent(eventData, user.id);
            }
            setIsModalOpen(false);
            loadEvents();
        } catch (error) {
            console.error('이벤트 저장 오류:', error);
            alert('이벤트 저장 실패');
        }
    };

    const handleDeleteEvent = async (id: number) => {
        if (!confirm('정말 이 일정을 삭제하시겠습니까?')) return;
        try {
            await api.deleteEvent(id);
            setIsModalOpen(false);
            loadEvents();
        } catch (error) {
            console.error('이벤트 삭제 오류:', error);
            alert('이벤트 삭제 실패');
        }
    };

    // Filter events for the current view
    const getEventsForDay = (day: number) => {
        return events.filter(e => {
            const eventDate = new Date(e.startDateTime);
            return eventDate.getDate() === day &&
                eventDate.getMonth() === currentDate.getMonth() &&
                eventDate.getFullYear() === currentDate.getFullYear();
        });
    };

    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const blanks = Array(firstDay).fill(null);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

    return (
        <div className="calendar-container">
            <div className="calendar-header">
                <button onClick={handlePrevMonth} className="nav-btn">&lt;</button>
                <h2>{currentDate.toLocaleDateString('ko-KR', { year: 'numeric', month: 'long' })}</h2>
                <button onClick={handleNextMonth} className="nav-btn">&gt;</button>
            </div>

            <div className="calendar-grid">
                {['일', '월', '화', '수', '목', '금', '토'].map(day => (
                    <div key={day} className="calendar-day-header">{day}</div>
                ))}

                {blanks.map((_, i) => (
                    <div key={`blank-${i}`} className="calendar-day empty"></div>
                ))}

                {days.map(day => {
                    const dayEvents = getEventsForDay(day);
                    const isToday = new Date().getDate() === day &&
                        new Date().getMonth() === currentDate.getMonth() &&
                        new Date().getFullYear() === currentDate.getFullYear();

                    return (
                        <div
                            key={day}
                            className={`calendar-day ${isToday ? 'today' : ''}`}
                            onClick={() => handleDayClick(day)}
                        >
                            <span className="day-number">{day}</span>
                            <div className="event-list">
                                {dayEvents.map(ev => (
                                    <div
                                        key={ev.id}
                                        className={`event-item ${ev.isTodo ? 'todo-item' : ''}`}
                                        onClick={(e) => handleEventClick(e, ev)}
                                    >
                                        {ev.isTodo && (
                                            <input
                                                type="checkbox"
                                                checked={ev.completed}
                                                onChange={(e) => {
                                                    e.stopPropagation();
                                                    handleSaveEvent({ ...ev, completed: e.target.checked });
                                                }}
                                                style={{ marginRight: '4px', cursor: 'pointer', width: 'auto' }}
                                            />
                                        )}
                                        <span style={{ textDecoration: ev.completed ? 'line-through' : 'none', opacity: ev.completed ? 0.7 : 1 }}>
                                            {ev.title}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {isModalOpen && (
                <EventForm
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveEvent}
                    onDelete={handleDeleteEvent}
                    initialDate={selectedDate || new Date()}
                    existingEvent={editingEvent}
                />
            )}

            <style>{`
                .calendar-container {
                    height: 100%;
                    display: flex;
                    flex-direction: column;
                }
                .calendar-header {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    margin-bottom: 20px;
                    padding: 0 10px;
                }
                .nav-btn {
                    background: var(--bg-tertiary);
                    color: white;
                    border: none;
                    width: 36px;
                    height: 36px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    transition: background 0.2s;
                }
                .nav-btn:hover {
                    background: var(--accent-primary);
                }
                .calendar-grid {
                    display: grid;
                    grid-template-columns: repeat(7, 1fr);
                    gap: 1px;
                    background: var(--border-color);
                    border: 1px solid var(--border-color);
                    border-radius: 8px;
                    overflow: hidden;
                    flex: 1;
                }
                .calendar-day-header {
                    background: var(--bg-secondary);
                    color: var(--text-secondary);
                    padding: 10px;
                    text-align: center;
                    font-weight: 600;
                    font-size: 0.9rem;
                }
                .calendar-day {
                    background: rgba(30, 41, 59, 0.4);
                    min-height: 100px;
                    padding: 8px;
                    cursor: pointer;
                    transition: background 0.2s;
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                }
                .calendar-day:hover {
                    background: rgba(255, 255, 255, 0.05);
                }
                .calendar-day.empty {
                    background: rgba(15, 23, 42, 0.3);
                    cursor: default;
                }
                .calendar-day.today {
                    background: rgba(99, 102, 241, 0.1);
                    box-shadow: inset 0 0 0 1px var(--accent-primary);
                }
                .day-number {
                    font-size: 0.9rem;
                    color: var(--text-secondary);
                    margin-bottom: 4px;
                }
                .today .day-number {
                    color: var(--accent-primary);
                    font-weight: 700;
                }
                .event-item {
                    background: var(--accent-primary);
                    color: white;
                    padding: 2px 6px;
                    border-radius: 4px;
                    font-size: 0.75rem;
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    display: flex;
                    align-items: center;
                }
                .todo-item {
                    background: var(--bg-tertiary); /* Different color for Todos */
                    border: 1px solid var(--border-color);
                }
            `}</style>
        </div>
    );
};

export default Calendar;
