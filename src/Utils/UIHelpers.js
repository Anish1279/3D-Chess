export function initUI(setBotModeCallback, load3DCallback) {
  const instruction = document.getElementById("fingers");
  if (instruction) {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      instruction.textContent = "Use 2 fingers to navigate";
    } else {
      instruction.textContent = "Use mouse to navigate";
    }
  }
  load3DCallback();

  const facts = [
    "The longest official chess game lasted 269 moves.",
    "The word 'checkmate' comes from Persian 'shah mat' – 'the king is dead'.",
    "In 1989, a computer beat a human master for the first time.",
    "The second book ever printed in English was about chess.",
    "There are more possible chess games than atoms in the universe.",
    "Bobby Fischer once played 50 simultaneous games – and won them all.",
    "The first mechanical chess clock was invented in 1883.",
    "A knight on the rim is considered dim – harder to use effectively.",
    "In 2003, Kasparov drew against the chess computer 'Deep Junior'.",
    "The first computer to beat a world champion was Deep Blue in 1997.",
    "Blindfold chess masters can play dozens of games without seeing boards.",
    "The longest possible game under 50-move rule is 5949 moves.",
    "Pawn promotion doesn’t have to be a queen – it can be any piece.",
    "Castling was introduced in the 1500s to speed up the game.",
    "In 1924, the International Chess Federation (FIDE) was founded.",
    "World champion Emanuel Lasker held his title for 27 years.",
    "You can checkmate with just two bishops and a king.",
    "The knight’s tour puzzle is over 1000 years old.",
    "Chess boxing is a real sport – alternating rounds of chess and boxing.",
    "In 1972, the Fischer-Spassky match was called the 'Match of the Century'."
  ];

  let shuffledFacts = [...facts];
  let factIndex = 0;
  let factInterval = null;

  function shuffleFacts() {
    shuffledFacts = facts.sort(() => Math.random() - 0.5);
    factIndex = 0;
  }

  function showFact() {
    if (factIndex >= shuffledFacts.length-1) {
      shuffleFacts(); 
    }
    const factsEl = document.getElementById("facts");
    const factsTempEl = document.getElementById("factstemp");
    if (!factsEl || !factsTempEl) return;
    
    factsEl.classList.remove("active");
    
    setTimeout(()=>{
      factsTempEl.innerText = factsEl.innerText = shuffledFacts[factIndex];
      factsEl.classList.add("active");
    }, 300);
    factIndex++;
  }

  function startFacts() {
    shuffleFacts();
    showFact();
    factInterval = setInterval(showFact, 10000); 
  }

  startFacts();

  return {
    stopFacts: () => clearInterval(factInterval),
    active: function() {
      clearInterval(factInterval);
      const loadingBox = document.getElementById("LoadingBox");
      loadingBox.style.justifyContent = 'center';
      loadingBox.innerHTML = `
        <div>
          <div><button id="btn-mode-1v1" class="btn options"><i class="animation"></i>1 Vs 1<i class="animation"></i></button></div>
          <div><button id="btn-mode-vsbot" class="btn options"><i class="animation"></i>You Vs Bot<i class="animation"></i></button></div>
          <div><button id="btn-mode-view" class="btn options"><i class="animation"></i>View Only<i class="animation"></i></button></div>
        </div>`;
      
      document.getElementById('btn-mode-1v1').addEventListener('click', () => ModeSet(0));
      document.getElementById('btn-mode-vsbot').addEventListener('click', VsBot);
      document.getElementById('btn-mode-view').addEventListener('click', () => ModeSet(3));
    }
  };

  function ModeSet(Mode){
    document.getElementById("LoadingBox").classList.add("Open");
    setBotModeCallback(Mode);
  }

  function VsBot(){
    document.getElementById("LoadingBox").innerHTML = `
      <div>
        <p style="margin: 0;background-color: rgba(0, 0, 0, 0.596);border-radius: 10px;">Play us</p>
        <div><button id="btn-bot-white" class="btn options" style="color: black;background-color: white;"><i class=""></i>White<i class=""></i></button></div>
        <div><button id="btn-bot-black" class="btn options"><i class=""></i>Black<i class=""></i></button></div>
      </div>`;
    document.getElementById('btn-bot-white').addEventListener('click', () => ModeSet(2));
    document.getElementById('btn-bot-black').addEventListener('click', () => ModeSet(1));
  }
}
