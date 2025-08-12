async function api() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
  const data = await res.json(); 
  console.log(data); 
  console.log(data.title.toUpperCase()); 
}

api();

// method2
function api() {
  fetch("https://jsonplaceholder.typicode.com/posts/1")
    .then(res => res.json())
    .then(data => {
      console.log(data); 
      console.log(data.title.toUpperCase()); 
    })
    .catch(err => console.error("Error:", err)); // handle errors
}

api();
