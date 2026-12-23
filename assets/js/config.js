/*
 * Ниша · settings for the page and the Google script (apps-script/Code.gs). Made-up studio.
 * Days are ISO weekdays: 1 = Monday … 7 = Sunday.
 */
var SHOP_CONFIG = {
  shopName: 'Ниша',
  personLabel: 'С кого',
  tz: 'Europe/Sofia',
  address: 'Центърът, Пловдив',
  siteUrl: '',
  ownerEmail: '',            // never fill this in here: the file is public. Set it only in the private Code.gs

  slotStep: 30,
  leadMinutes: 180,
  horizonDays: 21,
  maxFuturePerPhone: 2,

  hours: { 1: ['10:00', '18:30'], 2: ['10:00', '18:30'], 3: ['10:00', '18:30'], 4: ['10:00', '18:30'], 5: ['10:00', '17:00'], 6: null, 7: null },

  services: [
    { id: 'meet', name: 'Среща в студиото', minutes: 45, price: 0, color: '6' },
    { id: 'online', name: 'Среща онлайн', minutes: 45, price: 0, color: '5' },
  ],

  barbers: [
    { id: 'irina', name: 'Ирина', role: 'водещ дизайнер', days: [1, 2, 3, 4, 5], calendarId: '' },
    { id: 'martin', name: 'Мартин', role: 'архитект', days: [1, 2, 3, 4], calendarId: '' },
    { id: 'denitsa', name: 'Деница', role: 'материали и надзор', days: [2, 3, 4, 5], calendarId: '' },
  ],
};

if (typeof module !== 'undefined' && module.exports) module.exports = SHOP_CONFIG;
