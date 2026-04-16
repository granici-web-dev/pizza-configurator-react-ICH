import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  base: 'thin', // варианты: "thin", "thick", "cheesy"
  sauce: 'tomato', // варианты: "tomato", "creamy", "bbq"
  cheese: 'mozzarella', // варианты: "mozzarella", "cheddar", "vegan"
  toppings: ['pepperoni', 'mushrooms'], // массив строк
  size: 'medium', // варианты: "small", "medium", "large"
};

const pizzaSlice = createSlice({
  name: 'pizza',
  initialState,
  reducers: {},
})

export default pizzaSlice.reducer;