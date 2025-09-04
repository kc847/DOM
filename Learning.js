document.addEventListener('DOMContentLoaded', function () {
    // Initialize the cart
    const cartItems = document.querySelectorAll('.cart-item');
    const totalPriceElement = document.querySelector('.total-price');
    
    // Function to update the total price
    function updateTotalPrice() {
        let totalPrice = 0;

        // Loop through each cart item
        cartItems.forEach(item => {
            const price = parseFloat(item.querySelector('.item-price').dataset.price);
            const quantity = parseInt(item.querySelector('.quantity').textContent);
            totalPrice += price * quantity;
        });

        // Update the total price display
        totalPriceElement.textContent = totalPrice.toFixed(2);  // Format to 2 decimal places
    }

    // Event listener for quantity adjustments (Increase and Decrease buttons)
    cartItems.forEach(item => {
        const increaseButton = item.querySelector('.increase');
        const decreaseButton = item.querySelector('.decrease');
        const quantityElement = item.querySelector('.quantity');
        
        // Increase quantity
        increaseButton.addEventListener('click', () => {
            let quantity = parseInt(quantityElement.textContent);
            quantity += 1;
            quantityElement.textContent = quantity;
            updateTotalPrice();
        });

        // Decrease quantity
        decreaseButton.addEventListener('click', () => {
            let quantity = parseInt(quantityElement.textContent);
            if (quantity > 1) {
                quantity -= 1;
                quantityElement.textContent = quantity;
                updateTotalPrice();
            }
        });
    });

    // Event listener for the "Delete" button
    cartItems.forEach(item => {
        const deleteButton = item.querySelector('.delete');
        deleteButton.addEventListener('click', () => {
            item.remove();  // Remove the item from the cart
            updateTotalPrice();  // Update the total price after removal
        });
    });

    // Event listener for the "Like" button (Heart button)
    cartItems.forEach(item => {
        const likeButton = item.querySelector('.like');
        likeButton.addEventListener('click', () => {
            likeButton.classList.toggle('liked');  // Toggle the liked state
        });
    });

    // Initial update of the total price
    updateTotalPrice();
});
