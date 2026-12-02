import { ForwardedMessage } from './forwarded-message.js';

const messages = [
  new ForwardedMessage(
    'Встречаемся у главного входа в 15:00.',
    new Date('2026-12-02T15:00:00+03:00'),
    false,
    'Анна',
  ),
  new ForwardedMessage(
    'Лабораторная работа принята.',
    new Date('2026-12-02T16:30:00+03:00'),
    true,
    'Преподаватель',
  ),
];

messages.forEach((message) => message.show());