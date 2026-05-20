import Header from './components/Header';
import Main from './components/Main';
import Footer from './components/Footer';
import StartGame from './components/start/StartGame';
import { useState, useEffect, useRef } from 'react';
import {Routes, Route, useNavigate} from 'react-router-dom';
function App() {

    // useStates...........................................
  const [startValue, setStartValue] = useState(5);
  const [currentPlayer, setCurrentPlayer] = useState('');
  const [currentText, setCurrentText] = useState('');
  const [playerName, setPlayerName] = useState('');
  const [storePlayerName, setStorePlayerName] = useState('');
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [finalResult, setFinalResult] = useState('');
  const [showResult, setShowResult] = useState('');
  const [showFinalResult, setShowFinalResult] = useState(false);
  const [resultWinner, setResultWinner] = useState(true);
  const [allowClickRock, setAllowClickRock] = useState(true);
  const [allowClickPaper, setAllowClickPaper] = useState(true);
  const [allowClickScissor, setAllowClickScissor] = useState(true);
  const [clickRock, setClickRock] = useState(true);
  const [clickPaper, setClickPaper] = useState(true);
  const [clickScissor, setClickScissor] = useState(true);
  const [rockSelected, setRockSelected] = useState(false);
  const [paperSelected, setPaperSelected] = useState(false);
  const [scissorSelected, setScissorSelected] = useState(false);
  const speed1 = 1000;
  const speed4 = 4000;
  const setIntervalRf = useRef(null);
  const navigate = useNavigate();

  // useEffect for start game jsx file in the start file........................
  useEffect(() => {
    navigate('/startGame');
  },[]);

  // function going back to the start game page........................
  const startGamePage = () => {
    navigate('/');
  };
  // function End Game........................
  const endGame = () => {
    navigate('/startGame');
    resetFunc();
  };

  // not allowed to click........................
  const notAllowed = () => {
    setShowResult('Not Allowed!😭 Please Wait...')
    setResultWinner(false);
  };

  // Prevent from multiple click........................
  const alreadySelected = () => {
    setShowResult(`${storePlayerName} Please Wait! You have Already Selected!🙏🙏🙏🙏`);
    setResultWinner(false);
  };

  // setting player selection...........................
  const showRock = () => {
    setRockSelected(true);
    setCurrentPlayer('👊');
    setCurrentText('Rock');

    setClickRock(false);
    setClickPaper(true);
    setClickScissor(true);

    setAllowClickRock(true);
    setAllowClickPaper(false);
    setAllowClickScissor(false);
  };
  const showPaper = () => {
    setPaperSelected(true);
    setCurrentPlayer('✋');
    setCurrentText('Paper');

    setClickPaper(false);
    setClickRock(true);
    setClickScissor(true);

    setAllowClickPaper(true);
    setAllowClickRock(false);
    setAllowClickScissor(false);
  };
  const showScissor = () => {
    setScissorSelected(true);
    setCurrentPlayer('✌');
    setCurrentText('Scissor');

    setClickScissor(false);
    setClickPaper(true);
    setClickRock(true);

    setAllowClickScissor(true);
    setAllowClickPaper(false);
    setAllowClickRock(false);
  };

  // predect the winner
  const predectWinner = () => {
    // computer selection
    const computerChoice = ['👊', '✋', '✌'];
    const computerRandomValue = Math.floor(Math.random()*computerChoice.length);
    let  computerSelection= computerChoice[computerRandomValue];

    if(currentPlayer === computerSelection){
      setShowResult("It's a Draw! Try Again! 😒😒😒");
      setResultWinner(false);
    }
    else if(currentPlayer === "👊" && computerSelection === "✌" || currentPlayer === "✋"
      && computerSelection === "👊" || currentPlayer === "✌" && computerSelection === "✋"
    ) {

      // player winnes
      if(playerScore === 0)
        {
        setShowResult(`${storePlayerName} wins! 🎉🎇`);
        setResultWinner(false);
        };

        if(playerScore === 1){
          setShowResult(`Last Round for ${storePlayerName} to win!`);
          setResultWinner(false);
        };

        if(playerScore === 2){
          setShowFinalResult(true);
          setResultWinner(false);
          setFinalResult(`Final winner is ${storePlayerName} 🎉🎇`);
          setShowResult(`${storePlayerName} wins! 🎉🎇 with score ${playerScore}`);
          setTimeout(() => {
            resetFunc();
          }, speed4);
        };
         
      setPlayerScore(prev => prev + 1);

    }
     else {

      // computer winnes
      if(computerScore === 0)
        {
          setShowResult(`Computer wins! 🎉🎇`);
          setResultWinner(false);
        };
        if(computerScore === 1){
          setShowResult(`Last Round for Computer win!`);
          setResultWinner(false);
        };
          if(computerScore === 2){
            setShowFinalResult(true);
            setResultWinner(false);
            setFinalResult(`Final winner is Computer 🎉🎇`);
            setShowResult(`Computer wins! 🎉🎇 with score ${computerScore}`);
            setTimeout(() => {
              resetFunc();
            }, speed4);
          };

      setComputerScore(prev => prev + 1);
    }
  }

  // start the game containing time Interval
const startGame = () => {

  // time interval
  setStartValue(5);
  clearInterval(setIntervalRf.current);
  setIntervalRf.current = setInterval(() => {
    setStartValue(prev => {
      if(prev <= 0){
        clearInterval(setIntervalRf.current);
        return 0;
      }     
      return prev - 1
    });
  }, speed1);
  return () => clearInterval(setIntervalRf.current);
};

// UseEffect for the startValue.................
useEffect(() => {
  if(startValue === 0) {
    setStartValue(5);
    clearInterval(setIntervalRf.current);
    predectWinner();

    setTimeout(() => {
      tryAgain();
    }, speed4);

   setTimeout(() => {
     if(finalResult !== ''){
      resetFunc();
    };
   }, speed4);
  };
},[startValue, finalResult]);

// useEffect for the footer result resetting.........
useEffect(() => {
  if(!resultWinner){
    setTimeout(() => {
      setShowResult('');
      setResultWinner(true);
    }, speed4);
    return;
  }
},[resultWinner]);

// set player name.............
const createPlayerName = () => {
  setStorePlayerName(playerName);
  setPlayerName('');
}

// tryAgain
const tryAgain = () => {
  setAllowClickPaper(true);
  setAllowClickRock(true);
  setAllowClickScissor(true);

  setClickPaper(true);
  setClickRock(true);
  setClickScissor(true);

  setRockSelected(false);
  setScissorSelected(false);
  setPaperSelected(false);
  setShowFinalResult(false);
  setFinalResult('');
}

// reset 
const resetFunc = () => {
  setAllowClickPaper(true);
  setAllowClickRock(true);
  setAllowClickScissor(true);

  setClickPaper(true);
  setClickRock(true);
  setClickScissor(true);

  setStartValue(5);
  setCurrentPlayer('');
  setCurrentText('');
  setPlayerName('');
  setStorePlayerName('');
  setPlayerScore(0);
  setComputerScore(0);
  setResultWinner(true);
  setShowResult('');
  setShowFinalResult(false);
  setFinalResult('');
  setPlayerName('');
  setStorePlayerName('');
  clearInterval(setIntervalRf.current);
};
  return (
    <>
    <Routes>
    <Route path='/' element={<section className='w-full min-h-screen bg-slate-900 flex items-center
      justify-center
      '>
        <article className='text-white w-[80%] h-[90%] max-[1000px]:w-full max-[1000px]:min-h-screen
        custom_App_w_h custom_App_w_h_1024 relative
        bg-slate-50 rounded-2xl 
        grid grid-cols-1 overflow-hidden
        '>
          <Header 
          startValue={startValue}
          currentPlayer={currentPlayer}
          currentText={currentText}
          playerName={playerName}
          setPlayerName={setPlayerName}
          createPlayerName={createPlayerName}
          resetFunc={resetFunc}
          endGame={endGame}
          />
          <Main 
          startGame={startGame} 
          allowClickRock={allowClickRock}
          allowClickPaper={allowClickPaper}
          allowClickScissor={allowClickScissor}
          clickRock={clickRock}
          clickPaper={clickPaper}
          clickScissor={clickScissor}
          notAllowed={notAllowed}
          showRock={showRock}
          showPaper={showPaper}
          showScissor={showScissor}
          storePlayerName={storePlayerName}
          rockSelected={rockSelected}
          paperSelected={paperSelected}
          scissorSelected={scissorSelected}
          finalResult={finalResult}
          showFinalResult={showFinalResult}
          alreadySelected={alreadySelected}
          setShowResult={setShowResult}
          setResultWinner={setResultWinner}
          />
          <Footer 
          storePlayerName={storePlayerName}
          playerScore={playerScore}
          computerScore={computerScore}
          resultWinner={resultWinner}
          showResult={showResult}
          />
        </article>
      </section>
    }/>
      <Route path='/startGame' element={<StartGame startGamePage={startGamePage} />} />
    </Routes>
    </>
  )
}

export default App
