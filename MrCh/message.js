export class Message {
    #encryptText() {
        return this._text.split('').reverse().join('');
    }

    constructor(text = '', sender = '', timestamp = null) {
        this._text = text;
        this._sender = sender;
        this._timestamp = timestamp || new Date();
        this._isDeleted = false;
    }

    get text() {
        return this._text;
    }

    set text(value) {
        if (!this._isDeleted) {
            this._text = value;
        }
    }

    get sender() {
        return this._sender;
    }

    set sender(value) {
        if (!this._isDeleted) {
            this._sender = value;
        }
    }

    get timestamp() {
        return this._timestamp;
    }

    set timestamp(value) {
        if (!this._isDeleted) {
            this._timestamp = value;
        }
    }

    show() {
        if (this._isDeleted) {
            console.log('Сообщение удалено');
            return;
        }
        
        console.log('=== Информация о сообщении ===');
        console.log(`Текст: ${this._text}`);
        console.log(`Отправитель: ${this._sender}`);
        console.log(`Время отправки: ${this._timestamp.toLocaleString()}`);
        console.log(`Зашифрованный текст: ${this.#encryptText()}`);
        console.log('==============================');
    }

    delete() {
        this._isDeleted = true;
        this._text = '';
        this._sender = '';
        this._timestamp = null;
    }

    copy() {
        if (this._isDeleted) {
            return null;
        }
        return this;
    }

    static clone(original) {
        if (original._isDeleted) {
            return null;
        }
        return new Message(original._text, original._sender, new Date(original._timestamp));
    }
}