function validateForm() {
    let isValid = true;
  
    // First Name: letters only
    const firstName = document.getElementById("firstName").value;
    const firstNameError = document.getElementById("firstNameError");
    const namePattern = /^[A-Za-z\s]+$/;
  
    if (!namePattern.test(firstName)) {
      firstNameError.textContent = "First name should contain letters only.";
      isValid = false;
    } else {
      firstNameError.textContent = "";
    }
  
    // Password Match
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const passwordError = document.getElementById("passwordError");
  
    if (password !== confirmPassword) {
      passwordError.textContent = "Passwords do not match.";
      isValid = false;
    } else {
      passwordError.textContent = "";
    }
  
    // Terms checkbox
    const terms = document.getElementById("terms");
    if (!terms.checked) {
      alert("You must agree to the terms and conditions.");
      isValid = false;
    }
  
    if (isValid) {
      alert("Registration Successful!");
    }
  
    return isValid;
  }  