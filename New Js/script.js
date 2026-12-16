
// 1. getElementById() se heading select karo
const heading = document.getElementById("heading");

// 2. Heading ka text change karo:
// "Hello Jyotirmay Biswas"
heading.textContent="Hello Jyotirmay Biswas";

// 3. Heading ka color purple karo
heading.style.color = "purple";

// 4. querySelectorAll() se saare paragraphs select karo
const paragraphs = document.querySelectorAll("p")

// 5. forEach() use karke saare paragraphs ka
// font size 20px karo
paragraphs.forEach((paragraph) => {
    paragraph.style.fontSize = "20px";
    paragraph.textContent = paragraph.textContent.toUpperCase();
});

// 6. Har paragraph ka text uppercase mein convert karo
// Hint: textContent + toUpperCase()
// textContent ka ka requirement nahi he

// 7. querySelector() se button select karo
// Button text "Start Learning" karo
const button = document.querySelector("button");
button.innerHTML = "Start Learning";

// 8. Box select karo aur "active" class add karo
const box = document.querySelector("#box");
box.classList.add("active");

// 9. Check karo box mein active class hai ya nahi
console.log(box.classList.contains("active")); // true

const count = 1;
paragraphs.forEach((text,index)=>{
    text.textContent = `text ${index+1} - updated`
});