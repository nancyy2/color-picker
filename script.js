let allbtn = document.querySelectorAll("#main-page > button");
allbtn.forEach((btn) => {
    console.log(btn);
    btn.addEventListener("click", (e) => {
        console.log(e.target.innerHTML);
        let body=document.body;
        body.style.backgroundColor = e.target.innerHTML;
    });
});


