const lessons={
 animals:{title:"Animal friends",items:[["🦁","Lion","A lion is a big wild cat."],["🐘","Elephant","An elephant has a long trunk."],["🐵","Monkey","A monkey likes to climb."],["🐶","Dog","A dog can be a friendly pet."],["🐱","Cat","A cat says meow."],["🐯","Tiger","A tiger has stripes."],["🐰","Rabbit","A rabbit has long ears."],["🐼","Panda","A panda loves to eat bamboo."]]},
 numbers:{title:"Number time",items:[["1️⃣","One","One is the first number."],["2️⃣","Two","Two eyes help us see."],["3️⃣","Three","A triangle has three sides."],["4️⃣","Four","A car has four wheels."],["5️⃣","Five","We have five fingers on one hand."],["6️⃣","Six","Six comes after five."],["7️⃣","Seven","Seven days make a week."],["8️⃣","Eight","An octopus has eight arms."],["9️⃣","Nine","Nine comes before ten."],["🔟","Ten","We can count to ten!"]]},
 colors:{title:"Colour garden",items:[["🔴","Red","An apple can be red."],["🔵","Blue","The sky can look blue."],["🟢","Green","Leaves are often green."],["🟡","Yellow","The sun looks bright yellow."],["🟣","Purple","Grapes can be purple."],["🟠","Orange","An orange is a fruit and a colour."]]},
 letters:{title:"ABC adventure",items:[["🍎","A","A is for Apple."],["⚽","B","B is for Ball."],["🐱","C","C is for Cat."],["🐶","D","D is for Dog."],["🥚","E","E is for Egg."],["🐟","F","F is for Fish."],["🦒","G","G is for Giraffe."],["🏠","H","H is for House."]]},
 fruits:{title:"Yummy fruits",items:[["🍎","Apple","An apple is crunchy."],["🍌","Banana","A banana is soft and sweet."],["🍇","Grapes","Grapes grow in bunches."],["🥭","Mango","A mango is a sweet fruit."],["🍊","Orange","An orange is juicy."],["🍉","Watermelon","A watermelon is big and juicy."]]},
 vehicles:{title:"Things that go",items:[["🚗","Car","A car travels on roads."],["🚌","Bus","A bus can carry many people."],["🚲","Bicycle","A bicycle has two wheels."],["🚂","Train","A train runs on tracks."],["✈️","Aeroplane","An aeroplane flies in the sky."],["🚢","Ship","A ship travels on water."]]}
};
let game="animals",lessonIndex=0,questionIndex=0,stars=Number(localStorage.getItem("kfw-stars")||0),answered=false;
const $=id=>document.getElementById(id);
function setFeedback(text){$("feedback").textContent=text}
async function say(text){
 if(!text)return;
 try{
  if(window.KidsFunTTS?.isNative){
   await window.KidsFunTTS.speak(text);
   return;
  }
 }catch(error){console.warn("Native text-to-speech failed; trying browser voice.",error)}
 if("speechSynthesis" in window && "SpeechSynthesisUtterance" in window){
  try{
   window.speechSynthesis.cancel();
   const utterance=new SpeechSynthesisUtterance(text);
   utterance.lang="en-IN";utterance.rate=0.88;utterance.pitch=1.08;utterance.volume=1;
   const voices=window.speechSynthesis.getVoices();
   const voice=voices.find(v=>v.lang.toLowerCase()==="en-in")||voices.find(v=>v.lang.toLowerCase().startsWith("en"));
   if(voice)utterance.voice=voice;
   window.speechSynthesis.speak(utterance);
   return;
  }catch(error){console.error("Browser speech failed.",error)}
 }
 setFeedback("Voice is unavailable. Please install or enable an English text-to-speech voice in Android Settings.");
}
function currentItems(){return lessons[game].items}
function renderLesson(){const item=currentItems()[lessonIndex];$("lessonTitle").textContent=lessons[game].title;$("lessonPicture").textContent=item[0];$("lessonName").textContent=item[1];$("lessonHint").textContent=item[2];$("lessonPosition").textContent=(lessonIndex+1)+" / "+currentItems().length}
function renderQuiz(){
 answered=false;const items=currentItems();const correct=items[questionIndex%items.length];const choices=[correct];while(choices.length<3){const candidate=items[Math.floor(Math.random()*items.length)];if(!choices.includes(candidate))choices.push(candidate)}choices.sort(()=>Math.random()-.5);
 $("question").textContent=game==="numbers"?"Find number "+correct[1]:game==="letters"?"Find letter "+correct[1]:"Which one is "+correct[1]+"?";
 $("answers").innerHTML="";
 choices.forEach(item=>{const button=document.createElement("button");button.className="answer";const emoji=document.createElement("span");emoji.className="answer-emoji";emoji.textContent=item[0];const label=document.createElement("span");label.textContent=item[1];button.append(emoji,label);button.addEventListener("click",()=>chooseAnswer(button,item,correct));$("answers").append(button)});
 setFeedback("Tap the right answer!");
}
function chooseAnswer(button,item,correct){if(answered)return;answered=true;if(item===correct){stars++;localStorage.setItem("kfw-stars",String(stars));$("starCount").textContent=stars;$("levelName").textContent=stars>=15?"Superstar":stars>=7?"Explorer":"Beginner";button.classList.add("correct");setFeedback("🎉 Brilliant! You got it!");$("starDisplay").textContent="★ ".repeat(Math.min(stars,10));say("Brilliant! "+correct[1]+". Well done!")}else{button.classList.add("wrong");setFeedback("😊 Good try! Let's learn and try again.");say("Good try! The answer is "+correct[1])}}
function selectGame(name){game=name;lessonIndex=0;questionIndex=0;document.querySelectorAll("[data-game]").forEach(b=>b.classList.toggle("active",b.dataset.game===name));$("starCount").textContent=stars;$("levelName").textContent=stars>=15?"Superstar":stars>=7?"Explorer":"Beginner";$("starDisplay").textContent="★ ".repeat(Math.min(stars,10))||"☆ ☆ ☆ ☆ ☆";renderLesson();renderQuiz();say(lessons[game].title+". Let's learn "+currentItems()[lessonIndex][1]+". "+currentItems()[lessonIndex][2])}
document.querySelectorAll("[data-game]").forEach(button=>button.addEventListener("click",()=>selectGame(button.dataset.game)));
$("speakWord").addEventListener("click",()=>say(currentItems()[lessonIndex][1]));
$("speakSentence").addEventListener("click",()=>say(currentItems()[lessonIndex][2]));
$("nextLesson").addEventListener("click",()=>{lessonIndex=(lessonIndex+1)%currentItems().length;renderLesson();say(currentItems()[lessonIndex][1]+". "+currentItems()[lessonIndex][2])});
$("previousLesson").addEventListener("click",()=>{lessonIndex=(lessonIndex+currentItems().length-1)%currentItems().length;renderLesson();say(currentItems()[lessonIndex][1]+". "+currentItems()[lessonIndex][2])});
$("nextQuestion").addEventListener("click",()=>{questionIndex++;renderQuiz();say($("question").textContent)});
$("stopVoice").addEventListener("click",async()=>{try{if(window.KidsFunTTS?.isNative)await window.KidsFunTTS.stop();if("speechSynthesis" in window)window.speechSynthesis.cancel()}catch(error){console.warn("Could not stop speech.",error)}});
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./service-worker.js").then(()=>$("offlineStatus").textContent="✓ Offline learning is ready after the first visit").catch(()=>$("offlineStatus").textContent="Offline setup will be available when hosted over HTTPS"))}else{$("offlineStatus").textContent="Open in a supported browser for offline installation"}
renderLesson();renderQuiz();
