const apiUrl = fetch("https://jsonplaceholder.typicode.com/users");

// Using .then() and .catch()
// apiUrl
//   .then((response) => response.json())
//   .then((data) => {
//     console.log(data);
//   })
//   .catch((error) => {
//     console.error(error);
//   });



// Using async/await
async function fetchUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();

    console.log(data);
  } 
  
  catch (error) {
    console.error(error);
  }
}

fetchUsers();