import "bootstrap";
import "./style.css";


import "./assets/img/rigo-baby.jpg";
import "./assets/img/4geeks.ico";

window.onload = function() {
  //write your code here
  console.log("Hello Rigo from the console!");
};


let pronoun = ['the', 'our'];
let adj = ['great', 'big'];
let noun = ['jogger', 'racoon'];
const domains = ['.com', '.es', '.dev', '.io', '.net'];


pronoun.forEach(p => {
    adj.forEach(a => {
        noun.forEach(n => {
            domains.forEach(d => {
                console.log(p+a+n+d)
            })
        })
    })
})
