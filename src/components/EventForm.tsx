import React, { useState, useEffect } from 'react';
import type { Event } from '../types';

interface EventFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (event: Event) => void;
    onDelete: (id: number) => void;
    initialDate: Date;
    existingEvent: Event | null;
}

const EventForm: React.FC<EventFormProps> = ({
    isOpen, onClose, onSave, onDelete, initialDate, existingEvent
}) => {
    const [activeTab, setActiveTab] = useState<'todo' | 'detail'>('todo');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [location, setLocation] = useState('');

    useEffect(() => {
        if (existingEvent) {
            setTitle(existingEvent.title);
            setDescription(existingEvent.description || '');
            setStartTime(existingEvent.startDateTime.slice(0, 16));
            setEndTime(existingEvent.endDateTime.slice(0, 16));
            setLocation(existingEvent.location || '');
            setActiveTab(existingEvent.isTodo ? 'todo' : 'detail');
        } else {
            // Default start time to 9 AM on chosen day
            const start = new Date(initialDate);
            start.setHours(9, 0, 0, 0);
            const end = new Date(start);
            end.setHours(10, 0, 0, 0);

            const toLocalISO = (d: Date) => {
                const off = d.getTimezoneOffset() * 60000;
                return new Date(d.getTime() - off).toISOString().slice(0, 16);
            };

            setStartTime(toLocalISO(start));
            setEndTime(toLocalISO(end));
            setTitle('');
            setDescription('');
            setLocation('');
            setActiveTab('todo'); // Default to 'todo' for new events
        }
    }, [existingEvent, initialDate]);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            ...existingEvent,
            title,
            description: activeTab === 'detail' ? description : undefined,
            location: activeTab === 'detail' ? location : undefined,
            startDateTime: new Date(startTime).toISOString(),
            endDateTime: new Date(endTime).toISOString(),
            isTodo: activeTab === 'todo',
            completed: existingEvent?.completed || false,
        });
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content glass-panel" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', maxWidth: '500px', width: '90%' }}>
                <h3 style={{ marginBottom: '1rem' }}>{existingEvent ? '일정 수정' : '새 일정'}</h3>

                {/* Tabs */}
                <div style={{ display: 'flex', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                    <button
                        type="button"
                        onClick={() => setActiveTab('todo')}
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            background: 'transparent',
                            color: activeTab === 'todo' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                            fontWeight: activeTab === 'todo' ? 'bold' : 'normal',
                            borderBottom: activeTab === 'todo' ? '2px solid var(--accent-primary)' : 'none',
                        }}
                    >
                        할일
                    </button>
                    <button
                        type="button"
                        onClick={() => setActiveTab('detail')}
                        style={{
                            flex: 1,
                            padding: '0.75rem',
                            background: 'transparent',
                            color: activeTab === 'detail' ? 'var(--accent-primary)' : 'var(--text-secondary)',
                            fontWeight: activeTab === 'detail' ? 'bold' : 'normal',
                            borderBottom: activeTab === 'detail' ? '2px solid var(--accent-primary)' : 'none',
                        }}
                    >
                        세부 일정
                    </button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>제목</label>
                        <input
                            type="text"
                            required
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            style={{ width: '100%' }}
                            placeholder={activeTab === 'todo' ? "할일을 입력하세요" : "일정 제목"}
                            autoFocus
                        />
                    </div>

                    {activeTab === 'detail' && (
                        <>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>시작</label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={startTime}
                                        onChange={e => setStartTime(e.target.value)}
                                        style={{ width: '100%' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>종료</label>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={endTime}
                                        onChange={e => setEndTime(e.target.value)}
                                        style={{ width: '100%' }}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>장소</label>
                                <input
                                    type="text"
                                    value={location}
                                    onChange={e => setLocation(e.target.value)}
                                    style={{ width: '100%' }}
                                    placeholder="장소 입력"
                                />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>설명</label>
                                <textarea
                                    value={description}
                                    onChange={e => setDescription(e.target.value)}
                                    style={{ width: '100%', minHeight: '80px', resize: 'vertical' }}
                                    placeholder="설명 추가"
                                />
                            </div>
                        </>
                    )}

                    {activeTab === 'todo' && (
                        <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', fontStyle: 'italic' }}>
                            * 기본 날짜에 등록됩니다.
                        </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1rem' }}>
                        {existingEvent && existingEvent.id && (
                            <button
                                type="button"
                                onClick={() => onDelete(existingEvent.id!)}
                                style={{
                                    background: 'transparent',
                                    color: 'var(--danger)',
                                    marginRight: 'auto',
                                    padding: '0.5rem'
                                }}
                            >
                                삭제
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            style={{ background: 'var(--bg-tertiary)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px' }}
                        >
                            취소
                        </button>
                        <button type="submit" className="btn-primary">
                            저장
                        </button>
                    </div>
                </form>
            </div>

            <style>{`
                .modal-overlay {
                    position: fixed;
                    top: 0;
                    left: 0;
                    right: 0;
                    bottom: 0;
                    background: rgba(0, 0, 0, 0.7);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 1000;
                    backdrop-filter: blur(4px);
                }
                .modal-content {
                    padding: 2rem;
                    animation: modalPop 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
                @keyframes modalPop {
                    from { opacity: 0; transform: scale(0.9) translateY(10px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
            `}</style>
        </div>
    );
};

export default EventForm;
