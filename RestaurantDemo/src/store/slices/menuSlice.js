import { createSlice } from '@reduxjs/toolkit';

export const initialMenuData = [
  // STARTERS
  {
    id: 's1',
    name: 'Crispy Chicken Bites',
    category: 'STARTERS',
    price: 349,
    description: 'Double-dredged buttermilk fried chicken thigh bites tossed in hot honey glaze with house sauce.',
    calories: '520 kcal',
    tag: 'Popular',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 's2',
    name: 'Smoked Corn Ribs',
    category: 'STARTERS',
    price: 299,
    description: 'Char-grilled sweet corn ribs dusted with smoked paprika, cotija cheese, and cilantro lime drizzle.',
    calories: '340 kcal',
    tag: 'Vegetarian',
    image: 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 's3',
    name: 'Loaded Stack Fries',
    category: 'STARTERS',
    price: 399,
    description: 'Hand-cut russet fries topped with melted aged cheddar, caramelized onions, smoked bacon bits, and signature sauce.',
    calories: '680 kcal',
    tag: 'Chef Special',
    image: 'https://images.unsplash.com/photo-1585109649139-366815a0d713?w=600&auto=format&fit=crop&q=80'
  },

  // SIGNATURE BURGERS
  {
    id: 'b1',
    name: 'The Classic Stack',
    category: 'SIGNATURE BURGERS',
    price: 549,
    description: 'Double smashed Angus beef patties, double melted aged cheddar, house pickles, charred onions, signature sauce on artisan toasted brioche.',
    calories: '890 kcal',
    tag: 'Bestseller',
    featured: true,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'b2',
    name: 'Firehouse Smash',
    category: 'SIGNATURE BURGERS',
    price: 599,
    description: 'Flame-grilled Angus patty, ghost pepper jack cheese, crispy jalapeños, smoked bacon, habanero chili garlic crisp mayo.',
    calories: '940 kcal',
    tag: 'Spicy',
    featured: true,
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'b3',
    name: 'Truffle & Mushroom Melt',
    category: 'SIGNATURE BURGERS',
    price: 649,
    description: 'Dry-aged beef patty, black truffle garlic cream, sautéed wild mushrooms, Swiss gruyère, baby arugula.',
    calories: '860 kcal',
    tag: 'Gourmet',
    featured: true,
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'b4',
    name: 'BBQ Bacon Stack',
    category: 'SIGNATURE BURGERS',
    price: 579,
    description: 'Flame-grilled beef patty, hickory smoked thick bacon, crispy onion rings, aged cheddar, bourbon BBQ reduction.',
    calories: '920 kcal',
    tag: 'Signature',
    featured: true,
    image: 'https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600&auto=format&fit=crop&q=80'
  },

  // SIDES
  {
    id: 'side1',
    name: 'Artisanal House Fries',
    category: 'SIDES',
    price: 199,
    description: 'Triple-cooked russet potatoes seasoned with smoked rosemary sea salt.',
    calories: '310 kcal',
    tag: 'Vegan',
    image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'side2',
    name: 'Truffle Parmesan Fries',
    category: 'SIDES',
    price: 279,
    description: 'Hand-cut fries tossed with white truffle oil, freshly shaved Parmigiano-Reggiano, and chives.',
    calories: '420 kcal',
    tag: 'Gourmet',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'side3',
    name: 'Crispy Beer-Battered Onion Rings',
    category: 'SIDES',
    price: 249,
    description: 'Thick cut sweet onions dipped in craft IPA batter, served with spicy ranch.',
    calories: '380 kcal',
    tag: 'Crispy',
    image: 'https://images.unsplash.com/photo-1639024471283-03518883512d?w=600&auto=format&fit=crop&q=80'
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Skillet Brownie Sundae',
    category: 'DESSERTS',
    price: 329,
    description: 'Warm dark chocolate skillet brownie topped with Madagascar vanilla bean gelato and salted caramel drizzle.',
    calories: '550 kcal',
    tag: 'Decadent',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'd2',
    name: 'Salted Caramel Thick Shake',
    category: 'DESSERTS',
    price: 279,
    description: 'Hand-spun vanilla custard blended with house sea salt caramel and crushed pretzel crunch.',
    calories: '480 kcal',
    tag: 'Hand-Spun',
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80'
  },

  // DRINKS
  {
    id: 'dr1',
    name: 'Classic Craft Cola',
    category: 'DRINKS',
    price: 149,
    description: 'Handcrafted small-batch cola made with real cane sugar, kola nut extract, and citrus oils.',
    calories: '140 kcal',
    tag: 'Artisanal',
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'dr2',
    name: 'Smoked Jalapeño Lemonade',
    category: 'DRINKS',
    price: 189,
    description: 'Freshly squeezed lemon juice infused with charred jalapeño and agave syrup over crushed ice.',
    calories: '110 kcal',
    tag: 'Refreshing',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=80'
  },
  {
    id: 'dr3',
    name: 'Triple Chocolate Milkshake',
    category: 'DRINKS',
    price: 299,
    description: 'Dutch cocoa chocolate gelato blended with malt and topped with whipped cream and cocoa dust.',
    calories: '510 kcal',
    tag: 'Rich',
    image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=600&auto=format&fit=crop&q=80'
  }
];

const menuSlice = createSlice({
  name: 'menu',
  initialState: {
    items: initialMenuData,
    activeCategory: 'ALL',
    searchQuery: '',
    selectedDish: null,
    isFullMenuOpen: false
  },
  reducers: {
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setSelectedDish: (state, action) => {
      state.selectedDish = action.payload;
    },
    setIsFullMenuOpen: (state, action) => {
      state.isFullMenuOpen = action.payload;
    }
  }
});

export const { setActiveCategory, setSearchQuery, setSelectedDish, setIsFullMenuOpen } = menuSlice.actions;
export default menuSlice.reducer;
