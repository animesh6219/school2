function toggleSidebar(){document.querySelector(".sidebar").classList.toggle("active");}
function goTo(page){window.location.href=page;}
function loginUser(){const e=document.getElementById("email").value,t=document.getElementById("password").value;e&&t?(localStorage.setItem("loggedIn","true"),window.location.href="index.html"):alert("Please fill in both fields.")}
function logout(){localStorage.removeItem("loggedIn"),window.location.href="login.html"}
window.addEventListener("load",()=>{const e=["index.html","course.html","quiz.html","live.html"],t=window.location.pathname.split("/").pop();e.includes(t)&&"true"!==localStorage.getItem("loggedIn")&&(window.location.href="login.html")});