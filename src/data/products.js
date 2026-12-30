const photo = (id) => ({ uri: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=700&q=70` });
const MAX_PRODUCTS = 30;

// [category, photoId, name, info, price, badge]
const list = [
  ['fried', '1569058242253-92a9c755a0ec', 'Fried Chicken Platter', 'Sharing platter', 549, 'BESTSELLER'],
  ['wings', '1766589221606-08bc21fa1acd', 'BBQ Chicken Wings', '6 Pcs + BBQ sauce', 249, 'POPULAR'],
  ['curry', '1603894584373-5ac82b2ae398', 'Butter Chicken', 'Creamy tomato gravy', 279, 'SAVE 15%'],
  ['japanese', '1569050467447-ce54b3bbc37d', 'Chicken Katsu Curry', 'Japanese curry + katsu', 329],
  ['fried', '1764018292116-003fd7d1a0ba', 'Chicken & Dinner Rolls', 'Fried chicken + rolls', 349],
  ['fried', '1638439430466-b2bb7fdc1d67', 'Spiced Chicken', 'Seasoned and crispy', 259],
  ['fried', '1586793783658-261cddf883ef', 'Golden Fried Chicken', '4 Pcs', 299],
  ['fried', '1585703900468-13c7a978ad86', 'Classic Fried Chicken', '4 Pcs', 319],
  ['fried', '1426869981800-95ebf51ce900', 'Takeaway Chicken Bag', '5 Pcs to go', 399],
  ['fried', '1562967916-eb82221dfb92', 'Chicken Strips & Dip', '4 Pcs + 1 Dip', 219],
  ['fried', '1645371958635-88dd6c8e1be7', 'House Chicken Plate', 'Single serving', 239],
  ['combos', '1694853651800-3e9b4aa96a42', 'Party Tray Combo', 'Serves 3 to 4', 799],
  ['wings', '1766589221324-656419e4c844', 'Crispy Wings & Dip', '6 Pcs + 1 Dip', 229],
  ['wings', '1766589221224-636d6113b5f8', 'Saucy Glazed Wings', '8 Pcs, sauce tossed', 299],
  ['combos', '1767065703660-7f14b6e29210', 'Wings & Fries Combo', '6 Pcs + Fries + Dip', 329],
  ['curry', '1708782344490-9026aaa5eec7', 'Chicken Curry & Rice', 'Curry + rice bowl', 249],
  ['curry', '1764304733301-3a9f335f0c67', 'Home Style Chicken Curry', 'Regular bowl', 229],
  ['curry', '1762922425226-8cfe6987e7b0', 'Tikka Masala & Naan', 'With naan', 319],
  ['curry', '1772730064951-89b427965dbc', 'Creamy Tikka Masala', 'With mint', 299],
  ['curry', '1603496987351-f84a3ba5ec85', 'Chicken Masala Tray', 'Spicy masala', 269],
  ['combos', '1768179669433-bd9d52949c20', 'Curry Rice Meal', 'Curry + rice + salad', 289],
  ['curry', '1565557623262-b51c2513a641', 'Chicken Gravy & Roti', 'With roti', 239],
  ['curry', '1618449840665-9ed506d73a34', 'Spicy Chicken Stew', 'Regular bowl', 219],
  ['curry', '1604908176997-125f25cc6f3d', 'Pepper Chicken Masala', 'Regular bowl', 259],
  ['curry', '1627366422957-3efa9c6df0fc', 'Chicken Salna', 'Thin spicy gravy', 189],
  ['japanese', '1534939561126-855b8675edd7', 'Chicken Yakitori', 'Skewers + sauce', 269],
  ['japanese', '1562967914-608f82629710', 'Chicken Karaage', 'Fried bites + dip', 249],
  ['japanese', '1766589221224-636d6113b5f8', 'Teriyaki Wings', 'Sweet soy glaze', 309],
  ['japanese', '1586793783658-261cddf883ef', 'Chicken Katsu', 'Crumb fried', 279],
  ['combos', '1569058242253-92a9c755a0ec', 'Family Feast', 'Serves 4', 899],
];

export const products = list.slice(0, MAX_PRODUCTS).map(([category, id, name, info, price, badge], i) => ({
  id: String(i + 1), category, image: photo(id), name, info, price, badge,
  rating: (4.4 + (i % 5) / 10).toFixed(1), reviews: 70 + ((i * 37) % 180),
  discount: 0, sizes: [], colors: [],
}));

export const categories = [
  ['all', 'All Items', photo('1569058242253-92a9c755a0ec')],
  ['fried', 'Fried', photo('1585703900468-13c7a978ad86')],
  ['wings', 'Wings', photo('1766589221606-08bc21fa1acd')],
  ['curry', 'Curry', photo('1603894584373-5ac82b2ae398')],
  ['japanese', 'Japanese', photo('1569050467447-ce54b3bbc37d')],
  ['combos', 'Combos', photo('1694853651800-3e9b4aa96a42')],
];