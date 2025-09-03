let fileIn=document.querySelector('#image-input');
let fileBtn=document.querySelector('#image-select');
let nameIn=document.querySelector('#name-input');
let emailIn=document.querySelector('#email-input');
let gitIn=document.querySelector('#github-input');
let genBtn=document.querySelector('#generate');

let imgInfo=document.querySelector('#image-info');

fileBtn.addEventListener('click', ()=>{
    console.log("clicked");
    fileIn.click();
})

let avatar;
let name_val;
let email;
let github;

fileIn.addEventListener('change', (e)=>{
    if(e.target.files.length==0){
        imgInfo.textContent="Drag and Drop or click to upload"
    }else if(e.target.files.length==1){
        imgInfo.textContent= 'Selected '+e.target.files[0].name;
        avatar=e.target.files[0];
    }else{
        imgInfo.textContent="You cannot choose more than One image";
    }
})

let nameSpn=document.querySelector("#congrats");
let emailSpn=document.querySelector("#email-confirm");
let nameInfo=document.querySelector('#info-name');
let avaInfo=document.querySelector('#info-img');
let gitInfo=document.querySelector('#info-git');

genBtn.addEventListener('click', ()=>{
    name_val=nameIn.value;
    email=emailIn.value;
    github=gitIn.value;
    console.log(name_val,email,github);

    let formBox=document.querySelector('.generate');
    let ticketBox=document.querySelector('.submit');
    formBox.style.display="none";
    ticketBox.style.display="flex";

    nameSpn.textContent=name_val;
    nameInfo.textContent=name_val;
    gitInfo.textContent=github;
    emailSpn.textContent=email;

    avaInfo.src=URL.createObjectURL(avatar);

    let ticketId=Math.floor(Math.random() * (90000 - 10000 + 1)) + 10000;
    document.querySelector(".ticket-number").textContent='#'+ticketId.toString();
})


