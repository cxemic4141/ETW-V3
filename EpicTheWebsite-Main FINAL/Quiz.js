let Deities = {
  "Aphrodite": 0,
  "Apollo": 0,
  "Ares": 0,
  "Artemis": 0,
  "Athena": 0,
  "Demeter": 0,
  "Hades": 0,
  "Persephone": 0,
  "Poseidon": 0,
} //Deity, score


let quiz_choice = document.getElementById("quiz_choice")
const quiz_choice_container = document.getElementById("quiz_choice_container")
const questionnare_quiz = document.getElementById("questionnare_quiz")
const question_counter = document.getElementById("question_counter")
const portrait_show = document.getElementById("portrait_show")
let current_question = 0

let questions = [
  ["Welcome to the Trial! My name is Martus Snakeyes. Press START to begin!",
  [
    ["START", [""]],

  ]
  ],
  ["What is your ideal weekend?",
  [
    ["Hosting a massive party with great music, food, and zero bedtime.", ["Poseidon", "Aphrodite", "Artemis"]],
    ["Going on a solo hike, camping, or spending time around animals.", ["Artemis","Persephone","Demeter"]],
    ["Curled up at home reading, researching, or learning a new skill.", ["Athena","Demeter","Hades"]],
    ["Traveling somewhere new on a whim without an itinerary.", ["Artemis", "Apollo", "Persephone"]]
  ]
  ],

  ["What motivates you most in life?",
  [
    ["Power, leadership, and leaving a lasting legacy.", ["Poseidon","Ares"]],
    ["Knowledge, wisdom, and solving complex problems.", ["Athena","Hades"]],
    ["Freedom, adventure, and living by your own rules.", ["Artemis","Apollo"]],
    ["Love, beauty, and deep emotional connections.", ["Aphrodite", "Persephone", "Demeter"]]
  ]
  ],

  ["Someone wrongs you or a close friend. What’s your reaction?",
  [
    ["Confront them head-on—no one disrespects you or your people.", ["Poseidon", "Ares"]],
    ["Teach them a lesson so they never try it again.", ["Athena","Persephone"]],
    ["Brush it off; they aren't worth the energy.", ["Demeter","Apollo"]],
    ["Go elsewhere and never look back.", ["Hades", "Artemis", "Aphrodite"]]
  ]
  ],

  ["What is your biggest strength?",
  [
    ["Unshakeable confidence and decisiveness.", ["Aphrodite", "Ares", "Poseidon"]],
    ["Sharp logic and staying cool under pressure.", ["Athena","Hades"]],
    ["Boundless energy and bringing joy to others.", ["Apollo","Persephone"]],
    ["Loyalty, focus, and incredible craftsmanship.", ["Demeter", "Athena", "Artemis"]],
  ]
  ],

  ["What matters most to you at the end of the day?",
  [
    ["Respect and authority.", ["Poseidon", "Ares"]],
    ["Wisdom and truth.", ["Athena","Artemis"]],
    ["Freedom and fun.", ["Apollo","Artemis","Persephone"]],
    ["Peace and loyalty.", ["Demeter", "Athena", "Artemis"]],
  ]
  ],

  ["Pick a signature aesthetic or style:",
  [
    ["Sharp, tailored power outfits and statement gold jewelry.", ["Poseidon","Ares","Apollo"]],
    ["Minimalist, practical, and effortlessly put-together.", ["Athena","Hades","Demeter"]],
    ["Bold colors, vintage prints, and expressive accessories. ", ["Persephone","Aphrodite","Apollo"]],
    ["All-black, leather, silver rings, and cozy dark layers.", ["Hades", "Ares"]],
  ]
  ],

  ["What compliment means the most to you?",
  [
    ["You make everyone feel safe and loved.", ["Demeter","Persephone","Artemis"]],
    ["You’re the smartest person in the room.", ["Athena","Ares","Hades"]],
    ["Life is never boring when you’re around.", ["Apollo","Poseidon","Aphrodite"]],
    ["I trust you more than anyone else.", ["Persephone", "Athena"]],
  ]
  ],

  ["What’s your biggest pet peeve in other people?",
  [
    ["Cowardice.", ["Athena","Ares"]],
    ["Ignorance.", ["Athena","Persephone","Hades"]],
    ["Taking life too serious or killjoy.", ["Apollo","Poseidon"]],
    ["Fake friendliness and breaking promises.", ["Demeter", "Artemis","Persephone"]],
  ]
  ],

  ["Choose a mythical artifact to keep in your pocket:",
  [
    ["A crown that commands instant respect from anyone who sees it.", ["Poseidon","Ares"]],
    ["An hourglass that lets you pause time for five minutes to think.", ["Hades","Athena","Demeter"]],
    ["A mirror that reveals what people truly desire in their hearts.", ["Aphrodite","Artemis","Persephone"]],
    ["A skeleton key that opens any locked door in the world.", ["Athena", "Apollo","Persephone"]],
  ]
  ],

  ["You’re offered a seat on the Olympian Council. What’s your first demand?",
  [
    ["Final say whenever the rest of the gods reach a stalemate.", ["Poseidon","Athena","Ares"]],
    ["Complete access to all historical records and secret prophecies.", ["Hades","Athena"]],
    ["Weekly festivals—mandatory attendance for all gods.", ["Apollo","Aphrodite","Persephone"]],
    ["Strictly zero meetings after sunset—nights are for celebrating.", ["Artemis", "Demeter","Persephone"]],
  ]
  ],

]


  //questions = THE set of questions, choices, and assigned deity points
  //questions[0,1,2,3,....] = individual questions
  //questions[current_question][0] = the question
  //questions[current_question][1] = the choices
  //questions[current_question][1][0,1,2,3,...] = individual choices & what deities get points
  //questions[current_question][0,1,2,3,...][0] = choice text
  //questions[current_question][0,1,2,3,...][1] = the deities that get the points
  //questions[current_question][0,1,2,3,...][1][0,1,2,3,...] = individual deities

function next_question() {

  question_counter.textContent = (current_question)+"/"+(questions.length-1) //displays the current progress
  questionnare_quiz.textContent = questions[current_question][0] //displays the current question

  quiz_choice_container.replaceChildren() //clears the previous choices from the div


  for (let choice = 0; choice < questions[current_question][1].length; choice++) { //this is where the code adds the new choices

    let clone_button = quiz_choice.cloneNode(true)
    quiz_choice_container.append(clone_button)
    clone_button.textContent = questions[current_question][1][choice][0] //instantiates the choice button

    clone_button.addEventListener("click", function () { // adds functionality, this is responsible for bringing the points to the deities
      for (let pointed_deity in questions[current_question][1][choice][1]) {
        console.log(questions[current_question][1][choice][1][pointed_deity]) //prints the deities that receives a point
        Deities[questions[current_question][1][choice][1][pointed_deity]] += 1
      }

      current_question += 1 //This will let the code know to move on to the next question
      console.log(Deities) //logs the current progress for debugging

      if (current_question >= questions.length){
        quiz_finished() //fires when the quiz is finished, ends the loop
      }
      else {
        next_question() //continues onto the next question
      }



    })


  }



}


function quiz_finished() { 
  console.log("hooray!")
  quiz_choice_container.replaceChildren() //clears choices for one lasts time

  //below here is when the code computes for the deity with the highest score
  let highest_score = 0
  let chosen_deity = "n/a"

  //the code will get all the deities and their points, the deity with the highest point will be assigned to "chosen deity"
  //their score will be stored in "highest score"
  for (let deity in Deities) {
    if (Deities[deity] > highest_score) { //if a deity with a higher score gets compared to them, both of those variables will be replaced. 
      highest_score = Deities[deity]
      chosen_deity = deity
    }
  }
  questionnare_quiz.textContent = "Your Deity is... "+chosen_deity+"!!!" //The deity you got will be displayed here

}


next_question() //all of those were functions, this is where the code starts!
