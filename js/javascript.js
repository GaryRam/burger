var app = new Vue({
  el: '#app',
  data: {
    cartItems: [
    {
        id: 1,
        name: 'Your Item Name',
        options: ['Option 1', 'Option 2'],
        quantity: 1,
        price: 10.00
    }
],


menuItems: [
    {
        id: 101,
        name: 'cheeseburger',
        description: 'Describe the item here',
        price: 10.99,
        amount: 1,
        availableOptions: ['Option A', 'Option B'],
        selectedOptions: [],
        optionPrice: 1.00
    },
    {
        id: 102,
        name: 'hamburger',
        description: 'Describe the item here',
        price: 9.99,
        amount: 1,
        availableOptions: ['Option A', 'Option B'],
        selectedOptions: [],
        optionPrice: 1.00
    },
    {
        id: 103,
        name: 'burger',
        description: 'Describe the item here',
        price: 8.99,
        amount: 1,
        availableOptions: ['Option A', 'Option B'],
        selectedOptions: [],
        optionPrice: 1.00
    }
],
couponCode: '',
appliedCoupon: null,
couponMessage: ''

  },
  computed: {
    cartSubtotal() {
        let total = 0;
        for(let i = 0; i < this.cartItems.length; i++) {
            total += this.cartItems[i].price * this.cartItems[i].quantity;
        }
        return ;
    }
  }
})