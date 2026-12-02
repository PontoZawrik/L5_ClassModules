import { Message } from './message.js';

export class ForwardedMessage extends Message {
  #originalSender;

  constructor(text = '', sentAt = new Date(), isRead = false, originalSender = '') {
    super(text, sentAt, isRead);
    this.originalSender = originalSender;
  }

  get originalSender() {
    return this.#originalSender;
  }

  set originalSender(value) {
    if (typeof value !== 'string' || value.trim() === '') {
      throw new TypeError('originalSender должен быть непустой строкой');
    }
    this.#originalSender = value.trim();
  }

  show() {
    console.log({
      text: this.text,
      sentAt: this.sentAt.toLocaleString('ru-RU'),
      isRead: this.isRead,
      originalSender: this.#originalSender,
    });
  }

  copy() {
    return this;
  }

  delete() {
    this.#originalSender = '';
    return super.delete();
  }

  static clone(message) {
    if (!(message instanceof ForwardedMessage)) {
      throw new TypeError('clone ожидает экземпляр ForwardedMessage');
    }
    return new ForwardedMessage(
      message.text,
      message.sentAt,
      message.isRead,
      message.originalSender,
    );
  }
}
