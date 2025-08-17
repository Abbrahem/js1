// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get references to the form elements
    const showMessageBtn = document.getElementById('showMessageBtn');
    const userNameInput = document.getElementById('userName');
    const ageInput = document.getElementById('age');
    const hobbyInput = document.getElementById('hobby');
    const messageElement = document.getElementById('personalizedMessage');
    
    // Add click event listener to the button
    showMessageBtn.addEventListener('click', function() {
        // Get the values from the input fields
        const userName = userNameInput.value.trim();
        const age = ageInput.value.trim();
        const hobby = hobbyInput.value.trim();
        
        // Validate that all fields are filled
        if (!userName || !age || !hobby) {
            alert('Please fill in all fields!');
            return;
        }
        
        // Validate age is a positive number
        if (isNaN(age) || parseInt(age) <= 0) {
            alert('Please enter a valid age!');
            return;
        }
        
        // Create the personalized message
        const message = `Welcome ${userName}! You are ${age} years old, and your favorite hobby is ${hobby}.`;
        
        // Display the message in the h1 element
        messageElement.textContent = message;
        messageElement.classList.add('show');
        
        // Scroll to the message smoothly
        messageElement.scrollIntoView({ behavior: 'smooth' });
    });
    
    // Add Enter key support for form submission
    const inputs = [userNameInput, ageInput, hobbyInput];
    inputs.forEach(input => {
        input.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                showMessageBtn.click();
            }
        });
    });
    
    // Clear message when user starts typing in any field
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            messageElement.classList.remove('show');
        });
    });
});