//  function toggleForms() {
//             const loginForm = document.getElementById('loginForm');
//             const registerForm = document.getElementById('registerForm');

//             if (loginForm.classList.contains('hidden')) {
//                 loginForm.classList.remove('hidden');
//                 registerForm.classList.add('hidden');
//             } else {
//                 loginForm.classList.add('hidden');
//                 registerForm.classList.remove('hidden');
//             }
//         }
//         document.getElementById('registerForm').addEventListener('submit', function(e) {
//             e.preventDefault(); 
//             const user = document.getElementById('regUser').value;
//             const pass = document.getElementById('regPass').value;

//             localStorage.setItem('chefUser', user);
//             localStorage.setItem('chefPass', pass);

//             alert("Registration Successful! Please Login.");
//             toggleForms(); 
//         });
// document.getElementById('loginForm').addEventListener('submit', function(e) {
//             e.preventDefault();
//             const enteredUser = document.getElementById('loginUser').value;
//             const enteredPass = document.getElementById('loginPass').value;

//             const savedUser = localStorage.getItem('chefUser');
//             const savedPass = localStorage.getItem('chefPass');

//             if (enteredUser === savedUser && enteredPass === savedPass) {
//                 alert("Login Successful!");
                
//                 // IMPORTANT: CHANGE "main.html" TO YOUR ACTUAL FILE NAME
//                 window.location.href = "main.html"; 
//             } else {
//                 alert("Invalid Username or Password!");
//             }
//         });