function verifyVote() {
  let userName = document.getElementById("username").value.trim();
  let userAge = Number(document.getElementById("userage").value);
  let output = document.getElementById("output");

  // Validation
  if (userName === "" || isNaN(userAge) || userAge < 0) {
    output.style.color = "red";
    output.innerText = "⚠️ Please enter a valid name and age.";
    return;
  }

  // Conditions
  if (userAge >= 18) {
    output.style.color = "green";
    output.innerText = `Big guy, you are eligible to vote✅!`;
  } else {
    let wait = 18 - userAge;
    output.style.color = "orange";
    output.innerText = `❌ Sorry ${userName}, you are too young. Wait untill your 18.`;
  }
}
