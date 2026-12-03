// Dish names are drawn from Saaba's supplied food menu. Packages are suggested selections.
export const saabaCourses = [
  {
    id: "drinks", title: "Juices & drinks",
    groups: [
      { title: "Fresh juice & punches", items: ["Apple Juice", "Pomegranate Juice", "Orange Juice", "Mango Juice", "Pineapple Juice", "Watermelon Juice", "Grape Juice", "Sapota Juice", "Mosambi Juice", "Banana Juice", "Beetroot Juice", "Papaya Juice", "Lemon Juice", "Cucumber Juice", "Mixed Fruit Juice", "Tender Coconut", "Fruit Punch", "Pineapple Punch", "Orange Punch", "Grape Punch", "Apple Punch", "Grape Milk", "Cool Cucumber", "Mint Lime Crush", "Green Mango Lime", "Passion Fruit Juice", "Guava Juice"] },
      { title: "Sarbat, mocktails & soft drinks", items: ["Kozhikodan Kulukki Sarbath", "Kudam Mooru", "Ginger Lime", "Grape Soda", "Milk Sarbath", "Grape Lime", "Lime Soda", "Narunandi Sarbath", "Pineapple Sarbath", "Mojito", "Blue Lady", "Pink Lady", "Masala Mint", "Cream Soda", "Jeera Masala", "Coca-Cola", "Pepsi", "Sprite", "7 Up", "Soda", "Appy Fizz", "Mineral Water"] },
      { title: "Shakes, lassi & floats", items: ["Mint Oreo Shake", "Chocolate Oreo Shake", "Choco Chips Shake", "Choco Hazelnut Shake", "Kit Kat Shake", "Chocolate Shake", "Snickers Shake", "Banana Shake", "Belgian Chocolate Shake", "Kesar Pista Shake", "Caramel Shake", "Sweet Lassi", "Masala Lassi", "Ginger Salt Lassi", "Rose Lassi", "Mango Lassi", "Strawberry Lassi", "Saffron Lassi", "Badam Lassi", "Pista Lassi", "Fanta Float", "Sprite Float", "Coffee Float", "Chocolate Float"] },
      { title: "Tea & coffee", items: ["Tea & Coffee", "Lemon Tea", "Green Tea", "Lemon Ice Tea", "Cold Coffee", "Cold Chocolate Coffee", "Hot Badam Milk", "Hot Chocolate", "Herbal Tea", "Sulaimani", "Blueberry Ice Tea", "Strawberry Ice Tea", "Raspberry Ice Tea", "Orange Mint Tea", "Watermelon Basil Tea", "Cucumber Mint Green Tea"] },
    ],
  },
  {
    id: "starters", title: "Starters & snacks",
    groups: [
      { title: "Kerala & Malabar snacks", items: ["Parippu Vada", "Uzhunnu Vada", "Ulli Pakoda", "Ulli Vada", "Elayappam", "Pazham Pori", "Kai Bajji", "Mulaku Bajji", "Egg Bajji", "Vazhuthana Bajji", "Unnakaya", "Elanji", "Poovada", "Arikadukka", "Kalathappam", "Kaipola", "Kallumakaya Nirachath", "Erachi Pathiri", "Kinnathappam", "Chatti Pathiri", "Mutta Mala", "Veg Samosa", "Egg Samosa", "Chicken Samosa", "Kozhiyada", "Kalmas (Chicken)", "Kalmas (Egg)", "Kalmas (Veg)", "Bread Pakoda", "Aval Nanachathu"] },
      { title: "Finger food & bakery", items: ["French Fries", "Fish Fingers", "Fish Fillet", "Fish Cutlet", "Fish Nuggets", "Popcorn Shrimp", "Fish Samosa", "Fried Squid Rings", "Spring Roll", "Chicken Nuggets", "Chicken Pops", "Chicken Lollipop", "Fried Chicken", "Chicken Popcorn", "Crab Claws", "Veg Cutlet", "Puffs", "Chicken Roll", "Veg Pizza", "Veg Sandwich", "Chicken Sandwich", "Beef Sandwich", "Falafel Sandwich", "Chicken Zinger Burger with Cheese", "Veg Zinger Burger", "Beef Burger", "Veg Twister", "Chicken Twister"] },
      { title: "Soups", items: ["Mutton Soup", "Chicken Soup", "Tomato Soup", "Vegetable Soup", "Egg Soup", "Peri Peri Soup", "Beef Rib Soup", "Mushroom Soup", "Sweet Corn Veg Soup", "Sweet Corn Chicken Soup", "Sweet & Spicy Soup", "Sweet & Sour Soup"] },
      { title: "Tikka & kebabs", items: ["Chicken Seekh Kebab", "Mutton Seekh Kebab", "Afghani Kebab", "Malai Kebab", "Hariyali Kebab", "Reshmi Kebab", "Galouti Kebab", "Shish Kebab", "Shami Kebab", "Beef Kebab", "Achari Tikka", "Chicken Tikka", "Reshmi Tikka", "Afghani Chicken Tikka", "Malai Chicken Tikka", "Beef Tikka", "Paneer Tikka"] },
    ],
  },
  {
    id: "mains", title: "Main course & counters",
    groups: [
      { title: "Biriyani, mandi & noodles", items: ["Mutton Biriyani", "Beef Biriyani", "Chicken Biriyani", "Fish Biriyani", "Prawns Biriyani", "Vegetable Biriyani", "Malabar Dum Biriyani", "Thalasseri Kaima Biriyani", "Ambur Biriyani", "Lucknowi Biriyani", "Keema Biriyani", "Awadhi Mutton Biriyani", "Kabsa Biriyani", "Kappa Biriyani", "Mushroom Biriyani", "Paneer Biriyani", "Hyderabad Biriyani", "Chicken Mandi", "Mutton Mandi", "Beef Mandi", "Fish Mandi", "Chicken Al Faham Mandi", "Chicken BBQ Mandi", "Kabsa", "Majboos", "Egg Noodles", "Chicken Noodles", "Veg Noodles", "Mixed Noodles", "Fish Noodles"] },
      { title: "Chicken, meat & eggs", items: ["Chicken Curry", "Chicken Fry", "Chicken 65", "Chilli Chicken", "Butter Chicken", "Chicken Stew", "Chicken Pepper Fry", "Chicken Perattu", "Chicken Mappas", "Chicken Masala", "Chicken Roast", "Chicken Kuruma", "Chicken Chettinadu", "Chicken Kottayam Curry", "Chicken Chukka", "Malabar Fried Chicken", "Kadai Chicken", "Varutharachathu Chicken", "Kethel Chicken", "Kanthari Chicken", "Mutton Stew", "Mutton Masala", "Mutton Curry", "Mutton Chaps", "Mutton Kuruma", "Mutton Roast", "Mutton Ularthiyathu", "Mutton Rogan Josh", "Rajasthani Laal Maas", "Beef Curry", "Beef Dry Fry", "Beef Ularth", "Beef Pepper Fry", "Beef Stew", "Duck Mappas", "Kuttanadu Duck Special", "Egg Masala", "Egg Roast", "Egg Curry", "Egg Omelette"] },
      { title: "Fish & seafood", items: ["Fish Curry", "Fish Mango Curry", "Choora Curry", "Neimeen Curry", "Kottayam Fish Curry", "Avoli Curry", "Chemeen Masala", "Karimeen Masala", "Fish Nirvana", "Neimeen Fry", "Choora Fry", "Natholi Fry", "Avoli Fry", "Chemeen Fry", "Kanava Roast", "Karimeen Pollichath", "Kappa & Fish", "Kappa & Prawns", "Fish Molly", "Fish Mappas", "Chemeen Roast", "Lobster Curry", "Lobster Fry", "Lobster Masala"] },
      { title: "Breads & breakfast", items: ["Appam", "Palappam", "Kallappam", "Idiyappam", "Chapathi", "Parotta", "Coin Porotta", "Bun Porotta", "Wheat Porotta", "Aripathiri", "Butter Naan", "Butter Roti", "Rumali Roti", "Paneer Parotta", "Poori", "Battura", "Rameshwaram Idli", "Ari Puttu", "Chemba Puttu", "Chiratta Puttu", "Kappa"] },
      { title: "Grills & live counters", items: ["Shawarma Roll", "Beef Shawarma", "Mexican Shawarma", "Lebanese Chicken Shawarma", "Grilled Chicken", "Al Faham", "Fish Al Faham", "Kanthari Al Faham", "Peri Peri Al Faham", "Barbecue Fish", "Barbecue Chicken", "Chicken Pepper Barbecue", "Mutton Barbecue", "Beef Barbecue", "Beef Kappa Counter", "Fish Kappa Counter", "Kappa Biriyani Counter", "Appam Stew Counter", "Kizhi Porotta Counter", "Nadan Counter", "Dosa Counter", "Thattu Dosa", "Egg Dosa", "Rava Dosa", "Butter Dosa", "Masala Dosa", "Chicken Dosa"] },
    ],
  },
  {
    id: "sides", title: "Sadhya, sides & salads",
    groups: [
      { title: "Sadhya on a banana leaf", items: ["Banana Leaf", "White Rice", "Rose Rice", "Chips", "Upperi", "Pazham", "Pappadam", "Vada", "Thoducurry", "Inji", "Naranga", "Manga", "Pachadi", "Kichadi", "Madura Pachadi", "Thoran", "Aviyal", "Koottucurry", "Olan", "Theeyal", "Mezhukku", "Madhura Curry", "Chammanthi", "Pavakka Kichadi", "Nellikka Achar", "Dates Pickle", "Kondattam", "Kalan", "Ulli Puli", "Pavakka Fry", "Ozhippu Curry", "Parippu", "Sambar", "Pulissery", "Mambazha Pulissery", "Pineapple Pulissery", "Ethappazham Pulissery", "Rasam", "Pineapple Rasam", "Moru Curry", "Cheera Thandu Moru Curry"] },
      { title: "Salads & fruit", items: ["Curd Salad", "Green Salad", "Pineapple Spicy Salad", "Coleslaw", "Raw Mango Salad", "Arabic Salad", "Green Apple Salad", "Som Tam", "Russian Salad", "Pasta Salad", "Greek Salad", "Caesar Salad", "Fattoush", "Chicken Salad", "Potato Salad", "Pineapple", "Watermelon", "Banana", "Grapes", "Strawberry", "Papaya", "Dragon Fruit", "Kiwi", "Rambutan", "Guava", "Orange", "Mango"] },
      { title: "Pickles & chutneys", items: ["Mango Pickle", "Lemon Pickle", "Garlic Pickle", "Ginger Pickle", "Fruit Pickle", "Nellikka Pickle", "Beetroot Pickle", "Carrot Pickle", "Onion Pickle", "Green Chilli Pickle", "Mint Chutney", "Tomato Chutney", "Podi Chamanthi", "Coconut Chutney"] },
    ],
  },
  {
    id: "desserts", title: "Desserts & payasam",
    groups: [
      { title: "Payasam", items: ["Ada Payasam", "Kadala Payasam", "Vermicelli Payasam with Boli", "Pineapple Payasam", "Ambalapuzha Payasam", "Chocolate Payasam", "Fruit Payasam", "Eathapazham Payasam", "Chakka Payasam", "Karikku Payasam", "Palada Payasam", "Litchi Cashew Payasam", "Choweri Payasam", "Carrot Payasam", "Cherupayar Payasam", "Mampazha Payasam"] },
      { title: "Dessert counter", items: ["Premium Ice Cream", "Fruit Salad", "Gulab Jamun", "Halwa", "Mysore Paakku", "Pastries & Cakes", "Kulfi", "Black Forest Cake with Ice Cream", "Carrot Halwa with Ice Cream", "White Forest Cake with Ice Cream", "Kunafa", "Brownie", "Jilebi", "Chocolate Pudding", "Caramel Pudding", "Tender Coconut Pudding", "Pineapple Pudding", "Souffle", "Custard", "Pista Ice Cream", "Mango Ice Cream", "Vanilla Ice Cream"] },
      { title: "Kids’ treats", items: ["Popcorn", "Chocolate Fountain", "Cotton Candy", "Ice Burindi", "Fried Ice Cream", "Roller Ice Cream", "Turkish Ice Cream"] },
    ],
  },
] as const;

export const saabaPackages = [
  { id: "marriage", title: "Marriage", note: "A wedding feast with grills, biriyani and dessert.", items: ["Pineapple Juice", "Mint Lime Crush", "Chicken Seekh Kebab", "Veg Samosa", "Malabar Dum Biriyani", "Kanthari Al Faham", "Palappam", "Chicken Stew", "Green Salad", "Gulab Jamun", "Premium Ice Cream"] },
  { id: "sadhya", title: "Sadhya", note: "A Kerala banana-leaf meal with classic sides and payasam.", items: ["Ginger Lime", "Banana Leaf", "Rose Rice", "Chips", "Upperi", "Pazham", "Pappadam", "Inji", "Naranga", "Pachadi", "Kichadi", "Thoran", "Aviyal", "Koottucurry", "Olan", "Parippu", "Sambar", "Pulissery", "Rasam", "Moru Curry", "Ada Payasam", "Palada Payasam"] },
  { id: "housewarming", title: "Housewarming", note: "Appam, stew and familiar Kerala favourites.", items: ["Ginger Lime", "Tea & Coffee", "Parippu Vada", "Pazham Pori", "Palappam", "Chicken Stew", "Vegetable Biriyani", "Cucumber Juice", "Green Salad", "Palada Payasam"] },
  { id: "reception", title: "Reception", note: "A buffet with soup, grills and a dessert counter.", items: ["Orange Juice", "Kozhikodan Kulukki Sarbath", "Sweet Corn Chicken Soup", "Paneer Tikka", "Chicken Mandi", "Barbecue Chicken", "Butter Naan", "Butter Chicken", "Arabic Salad", "Kunafa", "Fruit Salad"] },
  { id: "birthday", title: "Birthday", note: "Party bites, shakes and a kids’ dessert counter.", items: ["Chocolate Shake", "Fruit Punch", "Chicken Nuggets", "French Fries", "Veg Pizza", "Veg Noodles", "Popcorn", "Chocolate Fountain", "Cotton Candy", "Vanilla Ice Cream"] },
] as const;
