export class Message {
  #text;
  #sentAt;
  #isRead;

  constructor(text = '', sentAt = new Date(), isRead = false) {
    this.text = text;
    this.sentAt = sentAt;
    this.isRead = isRead;
  }

  get text() {
    return this.#text;
  }

  set text(value) {
    if (typeof value !== 'string') {
      throw new TypeError('text должен быть строкой');
    }
    this.#text = value;
  }

  get sentAt() {
    return new Date(this.#sentAt);
  }

  set sentAt(value) {
    if (!(value instanceof Date)) {
      throw new TypeError('sentAt должен содержать корректную дату');
    }
    this.#sentAt = new Date(value);
  }

  get isRead() {
    return this.#isRead;
  }

  set isRead(value) {
    if (typeof value !== 'boolean') {
      throw new TypeError('isRead должен быть логическим значением');
    }
    this.#isRead = value;
  }

  show() {
    console.log({
      text: this.#text,
      sentAt: this.#sentAt.toLocaleString('ru-RU'),
      isRead: this.#isRead,
    });
  }

  delete() {
    this.#text = '';
    this.#sentAt = new Date(0);
    this.#isRead = false;
    Object.setPrototypeOf(this, null);
    return null;
  }

  copy() {
    return this;
  }

  static clone(message) {
    if (!(message instanceof Message)) {
      throw new TypeError('clone ожидает экземпляр Message');
    }
    return new Message(message.text, message.sentAt, message.isRead);
  }

  #markAsRead() {
    this.#isRead = true;
  }

  markAsRead() {
    this.#markAsRead();
  }
}
