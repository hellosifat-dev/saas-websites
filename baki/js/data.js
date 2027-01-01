/* Everything the demo shop starts with. Change the names, prices and people here. */
window.SHOP = {
  name: 'Mita Store',
  owner: 'Mita Saha',
  book: 14,
  cur: '৳',
  opening: 3500, // cash in the drawer each morning
  // id, name, sells for, costs, in the shop, order again at, unit
  items: [
    ['rice', 'Miniket rice, 5 kg', 420, 372, 18, 8, 'bag'], ['atta', 'Atta, 2 kg', 130, 112, 9, 10, 'pack'], ['oil', 'Soybean oil, 1 litre', 190, 176, 22, 12, 'bottle'],
    ['mustard', 'Mustard oil, 500 ml', 165, 146, 7, 6, 'bottle'], ['lentil', 'Red lentils, 1 kg', 140, 121, 14, 10, 'kg'], ['sugar', 'Sugar, 1 kg', 125, 114, 4, 10, 'kg'],
    ['salt', 'Salt, 1 kg', 42, 35, 26, 10, 'pack'], ['tea', 'Tea leaves, 400 g', 245, 214, 11, 6, 'pack'], ['milk', 'Milk powder, 500 g', 410, 378, 5, 6, 'pack'],
    ['egg', 'Eggs, dozen', 145, 128, 16, 8, 'dozen'], ['onion', 'Onions, 1 kg', 80, 64, 21, 12, 'kg'], ['potato', 'Potatoes, 1 kg', 35, 26, 34, 15, 'kg'],
    ['chilli', 'Chilli powder, 200 g', 95, 79, 13, 6, 'pack'], ['turmeric', 'Turmeric, 200 g', 85, 70, 12, 6, 'pack'], ['biscuit', 'Toast biscuits', 60, 49, 3, 10, 'pack'],
    ['noodle', 'Noodles, 8 pack', 155, 136, 10, 6, 'pack'], ['soap', 'Bath soap', 55, 45, 30, 12, 'bar'], ['powder', 'Washing powder, 1 kg', 160, 141, 8, 6, 'pack'],
    ['paste', 'Toothpaste', 110, 92, 15, 6, 'tube'], ['match', 'Matches, 10 boxes', 20, 15, 40, 15, 'packet'], ['candle', 'Candles, 6', 45, 34, 2, 8, 'packet'], ['water', 'Water, 2 litres', 30, 23, 27, 12, 'bottle']
  ],
  // Who buys on credit
  people: [
    ['Rokeya Begum', '01000 000 111'], ['Jahangir Alam', '01000 000 112'], ['Shanta Roy', '01000 000 113'], ['Tuhin the tailor', '01000 000 114'], ['Farida Apa, house 12', '01000 000 115'],
    ['Nayeem Hossain', '01000 000 116'], ['Biplob Tea Stall', '01000 000 117'], ['Master Saheb', '01000 000 118'], ['Lipi Akter', '01000 000 119'], ['Kabir Driver', '01000 000 120']
  ],
  costs: [['Van from the market', 250], ['Electricity', 1150], ['Tea and snacks', 60], ['Polythene and paper bags', 180], ['Helper, one day', 400], ['Phone top-up', 100]],
  suppliers: [['Rahman Traders, rice and lentils', 5600], ['Oil from the depot', 3520], ['Egg van', 1540], ['Karwan Bazar, onions and potatoes', 1480], ['Soap and powder agent', 2150]]
};
