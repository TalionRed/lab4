import { ChatMessage } from './chat-message.js';

const messages = [
    new ChatMessage('Привет! Как дела?', 'Иван', new Date('2024-01-15T10:30:00'), true),
    new ChatMessage('Встречаемся в 18:00', 'Мария', new Date('2024-01-15T11:15:00'), false)
];

messages[0].show();
messages[1].show();