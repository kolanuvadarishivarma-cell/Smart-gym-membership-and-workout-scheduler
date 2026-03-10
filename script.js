
let defaultMembers = {
rishi:{
name:"Rishi Varma",
email:"rishi@gmail.com",
age:"Age: 21",
height:"Height: 175 cm",
weight:"Weight: 70 kg",
gender:"Gender: Male",
membership:"Premium Plan",
workout:["Chest Training","Cardio","Abs"]
},

naveen:{
name:"Naveen Kumar",
email:"naveen@gmail.com",
age:"Age: 24",
height:"Height: 172 cm",
weight:"Weight: 68 kg",
gender:"Gender: Male",
membership:"Basic Plan",
workout:["Full Body Workout","Running"]
},

ashish:{
name:"Ashish Sharma",
email:"ashish@gmail.com",
age:"Age: 23",
height:"Height: 178 cm",
weight:"Weight: 75 kg",
gender:"Gender: Male",
membership:"Pro Plan",
workout:["Strength Training","Crossfit"]
},

hitesh:{
name:"Hitesh Patel",
email:"hitesh@gmail.com",
age:"Age: 26",
height:"Height: 180 cm",
weight:"Weight: 82 kg",
gender:"Gender: Male",
membership:"Premium Plan",
workout:["Muscle Gain","Leg Day"]
},

charan:{
name:"Charan Reddy",
email:"charan@gmail.com",
age:"Age: 22",
height:"Height: 170 cm",
weight:"Weight: 65 kg",
gender:"Gender: Male",
membership:"Basic Plan",
workout:["Yoga","Cardio"]
},

junaid:{
name:"Junaid Khan",
email:"junaid@gmail.com",
age:"Age: 25",
height:"Height: 176 cm",
weight:"Weight: 74 kg",
gender:"Gender: Male",
membership:"Pro Plan",
workout:["HIIT","Strength"]
}
};

let members = JSON.parse(localStorage.getItem("members")) || defaultMembers;

function saveMembers(){
localStorage.setItem("members",JSON.stringify(members));
}

const registerForm=document.getElementById("registerForm");
if(registerForm){
registerForm.addEventListener("submit",function(e){
e.preventDefault();

const name=document.getElementById("nameInput").value;
const email=document.getElementById("emailInput").value;
const age=document.getElementById("ageInput").value;
const height=document.getElementById("heightInput").value;
const weight=document.getElementById("weightInput").value;
const gender=document.getElementById("genderInput").value;
const membership=document.querySelector('input[name="membership"]:checked').value;
const workout=document.getElementById("workoutInput").value.split(",");

const id=name.toLowerCase().replace(/\s/g,"");

members[id]={
name,
email,
age:"Age: "+age,
height:"Height: "+height+" cm",
weight:"Weight: "+weight+" kg",
gender:"Gender: "+gender,
membership,
workout
};

saveMembers();
window.location="members.html";
});
}


const memberList=document.getElementById("memberList");

if(memberList){
for(let id in members){
let card=document.createElement("div");
card.className="member-card";
card.innerHTML=`<h3>${members[id].name}</h3><p>${members[id].membership}</p>`;
card.onclick=()=>openProfile(id);
memberList.appendChild(card);
}
}


function openProfile(id){
localStorage.setItem("selectedMember",id);
window.location="profile.html";
}


if(window.location.pathname.includes("profile.html")){
const id=localStorage.getItem("selectedMember");
const m=members[id];

if(m){
document.getElementById("name").innerText=m.name;
document.getElementById("email").innerText="Email: "+m.email;
document.getElementById("age").innerText=m.age;
document.getElementById("height").innerText=m.height;
document.getElementById("weight").innerText=m.weight;
document.getElementById("gender").innerText=m.gender;
document.getElementById("membership").innerText=m.membership;

const list=document.getElementById("workout");
m.workout.forEach(w=>{
let li=document.createElement("li");
li.textContent=w;
list.appendChild(li);
});
}
}
