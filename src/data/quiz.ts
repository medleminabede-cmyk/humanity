import type { Question } from '../types';

/** Questions are about historical facts shown in the museum. */
export const questions: readonly Question[] = [
  { question: 'Which company presented the iPhone in 2007?', options: ['Nokia', 'Apple', 'BlackBerry', 'Sony'], answer: 1, explanation: 'Apple presented the first iPhone in January 2007.' },
  { question: 'CRISPR-Cas9 is mainly a tool for…', options: ['editing DNA', 'storing energy', 'imaging galaxies', 'compressing files'], answer: 0, explanation: 'It cuts DNA at a chosen location.' },
  { question: 'Which telescope was launched in December 2021?', options: ['Hubble', 'Kepler', 'James Webb', 'Spitzer'], answer: 2, explanation: 'James Webb is a large infrared space telescope.' },
  { question: 'In which year was the Paris Agreement adopted?', options: ['2009', '2012', '2015', '2018'], answer: 2, explanation: 'It was adopted at COP21 in December 2015.' },
  { question: 'The Gotthard Base Tunnel is in which country?', options: ['Austria', 'Switzerland', 'Norway', 'Japan'], answer: 1, explanation: 'It crosses the Swiss Alps and is about 57 km long.' },
  { question: 'How many Sustainable Development Goals were adopted in 2015?', options: ['8', '12', '17', '21'], answer: 2, explanation: 'There are 17 goals, which followed the 8 Millennium Development Goals.' },
  { question: 'Artemis II (2026) was…', options: ['a Mars landing', 'a crewed flight around the Moon', 'a crewed Moon landing', 'a robotic probe to Europa'], answer: 1, explanation: 'Four astronauts flew around the Moon and returned without landing.' },
];
