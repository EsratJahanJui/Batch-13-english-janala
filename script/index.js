const loadLessons = () => {
  // fetch return a promise of response
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    // then give promise of json data
    .then((json) => displayLesson(json.data));
};

loadLessons();

//  const displayLesson = (lessons) => {
//     console.log(lessons);
//  }

const loadLevelWord =(id)=>{
  
  const url = `https://openapi.programming-hero.com/api/level/${id}`
    // console.log(url);
    fetch(url)
    .then((res) => res.json())
    .then((data)=> displayLevelWord(data.data))
}


// "id": 61,
// "level": 5,
// "word": "Ancient",
// "meaning": "প্রাচীন",
// "": "এনশিয়েন্ট"




const displayLevelWord =(words)=>{
   
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";
  words.forEach(word=>{
     
    const card = document.createElement("div");
    card.innerHTML = `
      <div class="bg-white rounded-xl shadow-sm text-center py-15 px-5 space-y-4">
        <h2 class="font-bold text-2xl">${word.word}</h2>
        <p class=" font-semibold">Meaning/Pronounciation</p>
        <div class="font-2xl font-medium font-bangla">  ${word.meaning} / ${word.pronunciation}

        </div>
        <div class="flex justify-between items-center">
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF50]">
            <i class="fa-solid fa-circle-info"></i>
          </button>
          <button class="btn bg-[#1A91FF10] hover:bg-[#1A91FF50]">
            <i class="fa-solid fa-volume"></i>
          </button>
        </div>
      </div>
    
    `;
    wordContainer.append(card);

  })

}

const displayLesson = (lessons) => {
  //  4 step
  // 1.get the container & empty
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  // 2. get into every lessons
  for (let lesson of lessons) {
    // 3.create element
    const btnDiv = document.createElement("div");

    btnDiv.innerHTML = ` 
         <button onclick="loadLevelWord(${lesson.level_no})" class="btn btn-outline btn-primary"> 
         <i class="fa-solid fa-book-open"></i> Lesson - ${lesson.level_no} </button>`;
    // 4.append into the container
    levelContainer.append(btnDiv);
  }
};
