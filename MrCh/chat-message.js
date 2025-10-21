import { Message } from './message.js';

export class ChatMessage extends Message {
    constructor(text = '', sender = '', timestamp = null, isRead = false) {
        super(text, sender, timestamp);
        this._isRead = isRead;
    }

    get isRead() {
        return this._isRead;
    }

    set isRead(value) {
        if (!this._isDeleted) {
            this._isRead = Boolean(value);
        }
    }

    show() {
        if (this._isDeleted) {
            console.log('Сообщение удалено');
            return;
        }
        
        console.log('=== Информация о сообщении в чате ===');
        console.log(`Текст: ${this._text}`);
        console.log(`Отправитель: ${this._sender}`);
        console.log(`Время отправки: ${this._timestamp.toLocaleString()}`);
        console.log(`Прочитано: ${this._isRead ? 'Да' : 'Нет'}`);
        console.log('=====================================');
    }

    delete() {
        this._isDeleted = true;
        this._text = 'Это сообщение было удалено';
        this._isRead = true;
    }

    copy() {
        if (this._isDeleted) {
            return null;
        }
        const copy = new ChatMessage(
            `[КОПИЯ] ${this._text}`,
            this._sender,
            new Date(this._timestamp),
            this._isRead
        );
        return copy;
    }

    static clone(original) {
        if (original._isDeleted) {
            return null;
        }
        return new ChatMessage(
            original._text,
            original._sender,
            new Date(original._timestamp),
            original._isRead
        );
    }
}