/* The fleet, the routes and the prices. Change them here. Times are minutes after midnight; 1470 is half past midnight. */
window.LINE = {
  name: 'Padma Night Line', cur: '৳',
  kinds: { single: ['Single cabin', 1200], double: ['Double cabin', 2200], family: ['Family cabin', 4500], deck: ['Deck place', 350] },
  decks: [['C', 'family', 4], ['C', 'double', 10], ['B', 'double', 21], ['A', 'single', 22]], // letter, kind, how many
  places: 480, // on the open deck
  // The river on the map: every route is a line from Dhaka. Draw your own in a field of 1040 by 470. North is on the left.
  routes: {
    barishal: { to: 'Barishal', d: 'M84 330C130 310 140 286 192 263C254 236 319 216 405 182C494 177 556 204 610 227C662 249 686 267 740 282' },
    patuakhali: { to: 'Patuakhali', d: 'M84 330C130 310 140 286 192 263C254 236 319 216 405 182C494 177 556 204 610 227C662 249 686 267 740 282C797 296 851 310 926 327' },
    bhola: { to: 'Bhola', d: 'M84 330C130 310 140 286 192 263C254 236 319 216 405 182C513 168 581 167 648 170C702 171 751 172 807 167' },
    hatiya: { to: 'Hatiya', d: 'M84 330C130 310 140 286 192 263C254 236 319 216 405 182C502 167 567 145 635 116C707 84 770 56 848 26' },
    chandpur: { to: 'Chandpur', d: 'M84 330C130 310 140 286 192 263C254 236 319 216 405 182' }
  },
  towns: [['Dhaka, Sadarghat', 84, 330, 'down'], ['Munshiganj', 192, 263, 'down'], ['Chandpur', 405, 182, 'up'], ['Barishal', 740, 282, 'down'], ['Patuakhali', 926, 327, 'down'], ['Bhola', 807, 167, 'up'], ['Hatiya', 848, 26, 'down']],
  // id, name, route, leaves, minutes on the river, stripe, how full it starts (0 to 1), litres of diesel a night
  fleet: [
    ['shalik', 'MV Shalik', 'chandpur', 1050, 215, '#E8872E', .62, 380], ['doel', 'MV Doel', 'hatiya', 1080, 690, '#2F8FBF', .71, 1080], ['panshi', 'MV Panshi', 'bhola', 1140, 540, '#D43F35', .93, 890],
    ['tori', 'MV Sonar Tori', 'barishal', 1230, 480, '#E3B23C', .84, 820], ['mayur', 'MV Mayurpankhi', 'patuakhali', 1170, 660, '#3C9D78', .55, 1040], ['bok', 'MV Dhola Bok', 'barishal', 1290, 495, '#9C5FB0', .38, 830]
  ],
  people: ['Anika Rahman', 'Sabbir Hossain', 'Mitu Das', 'Rafiq Uddin', 'Jannat Ara', 'Tanvir Islam', 'Shila Mondol', 'Habib Khan', 'Nusrat Jahan', 'Omar Faruk', 'Pritom Saha', 'Rumana Akter', 'Selim Reza', 'Tania Sultana', 'Uzzal Mia', 'Yasmin Haque', 'Zahid Hasan', 'Bithi Roy', 'Delwar Hossain', 'Eti Khatun', 'Faisal Ahmed', 'Golam Kibria', 'Hasna Hena', 'Imran Ali', 'Joya Biswas', 'Kamal Pasha', 'Laila Arjumand', 'Mahbub Alam', 'Nadia Islam', 'Parvez Mahmud']
};
