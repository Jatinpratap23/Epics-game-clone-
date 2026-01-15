const fname=[] ,em =[], pw=[];
function createAccount(){
   const name=document.getElementById("un").value.trim();
   const lname=document.getElementById("uln").value.trim();
   const email=document.getElementById("em").value.trim();
   const pw=document.getElementById("pw1").value.trim();
   const pw2=document.getElementById("pw2").value.trim();
   window.location.href="dashboard.html";

   if(em.includes(email)){
alert("user email already exists");
return;
   }
   if(pw!==pw2){
    return (" confirm password again");
   }
   let user=JSON.parse(localStorage.getItem("users"))||[];

   fname.push(name,lname);
  user.push(user);
  localStorage.setItem("users",JSON,stringlfy(users));
   em.push(email);
   pw1.push(pw);
 document.getElementById("un").value="";
 document.getElementById("uln").value="";
 document.getElementById("em").value="";
 document.getElementById("pw1").value="";
 document.getElementById("pw2").value="";

}