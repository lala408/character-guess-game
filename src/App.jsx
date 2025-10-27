import React, { useState, useEffect } from 'react';

// =================================================================
// 0. 외부 연동 함수 (External Integration Simulation)
// 외부 점수판 업데이트 로직을 시뮬레이션합니다.
// =================================================================
const updateScoreBoard = (teamsScores) => {
  // 실제 환경에서는 외부 이벤트 버스나 API 호출을 통해 점수판을 업데이트합니다.
  console.log("외부 점수판 업데이트 요청:", teamsScores);
  // window.dispatchEvent(new CustomEvent("scoreUpdate", { detail: teamsScores }));
};


// =================================================================
// 1. CharacterImage 컴포넌트 (이미지 분할 및 공개 - Background Image 방식)
// =================================================================
const CharacterImage = ({ imageSrc, revealCount }) => {
  // 각 구역에 대해 보여줄지 말지 결정하는 함수 (공개 순서: 1 -> 2 -> 3 -> 4)
  const isVisible = (pieceNumber) => revealCount >= pieceNumber;

  return (
    // Tailwind CSS를 사용하여 중앙 정렬
    <div className="flex justify-center p-4">
      <div className="character-image-container shadow-xl rounded-lg overflow-hidden border-4 border-indigo-600/50">
        {/* 2x2 Grid로 4개의 구역 분할 */}
        <div 
          className={`piece top-left ${isVisible(1) ? "visible" : ""}`} 
          style={{ backgroundImage: `url(${imageSrc})` }}
        ></div>
        <div 
          className={`piece top-right ${isVisible(2) ? "visible" : ""}`} 
          style={{ backgroundImage: `url(${imageSrc})` }}
        ></div>
        <div 
          className={`piece bottom-left ${isVisible(3) ? "visible" : ""}`} 
          style={{ backgroundImage: `url(${imageSrc})` }}
        ></div>
        <div 
          className={`piece bottom-right ${isVisible(4) ? "visible" : ""}`} 
          style={{ backgroundImage: `url(${imageSrc})` }}
        ></div>
      </div>
    </div>
  );
};


// =================================================================
// 2. HostControl 컴포넌트 (방장 제어 버튼)
// =================================================================
const HostControl = ({ onReveal, onNextRound, currentRound, roundCompleted, revealCount }) => {
  // 구역 공개 버튼 비활성화 조건: 정답을 맞췄거나 (roundCompleted), 이미 4/4까지 공개된 경우
  const isRevealDisabled = roundCompleted || revealCount >= 4;
  
  return (
    // max-w-lg는 mx-auto가 중앙 정렬되도록 보장합니다.
    <div className="flex flex-col items-center justify-center p-4 bg-indigo-50 rounded-xl shadow-inner mt-6 mx-auto max-w-lg">
      <div className="mb-3 text-lg font-semibold text-indigo-800">
        현재 라운드: {currentRound}
      </div>
      <div className="flex space-x-4">
        <button
          onClick={onReveal}
          disabled={isRevealDisabled} 
          className={`px-4 py-2 font-bold rounded-full transition duration-150 ${
            isRevealDisabled
              ? "bg-gray-400 text-gray-700 cursor-not-allowed"
              : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-md"
          }`}
        >
          {revealCount >= 4 ? "모두 공개됨" : "다음 구역 공개"}
        </button>
        <button
          onClick={onNextRound}
          className="px-4 py-2 font-bold bg-green-500 text-white rounded-full hover:bg-green-600 shadow-md transition duration-150"
        >
          다음 라운드 &raquo;
        </button>
      </div>
    </div>
  );
};


// =================================================================
// 3. AnswerInput 컴포넌트 (답변 입력 폼)
// =================================================================
const AnswerInput = ({ onSubmitAnswer, roundCompleted }) => {
  const [userInput, setUserInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userInput.trim() || roundCompleted) return;
    onSubmitAnswer(userInput);
    setUserInput("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex justify-center mt-6 p-4 mx-auto max-w-lg">
      <input
        type="text"
        placeholder={roundCompleted ? "라운드 완료. 다음 라운드로 진행하세요." : "캐릭터 이름 입력"}
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
        disabled={roundCompleted}
        className="p-3 w-64 md:w-80 border-2 border-indigo-300 rounded-l-full focus:outline-none focus:border-indigo-500 transition duration-150"
      />
      <button
        type="submit"
        disabled={roundCompleted}
        className={`p-3 font-semibold rounded-r-full transition duration-150 shadow-md ${
          roundCompleted
            ? "bg-gray-400 text-gray-700 cursor-not-allowed"
            : "bg-indigo-600 text-white hover:bg-indigo-700"
        }`}
      >
        제출
      </button>
    </form>
  );
};


// =================================================================
// 4. HintDisplay 컴포넌트 (힌트 표시)
// =================================================================
const HintDisplay = ({ hint }) => {
  // 이 컴포넌트에는 이미 text-center가 적용되어 있습니다.
  return (
    <div className="text-center mt-4 p-2 text-xl italic text-gray-600">
      <span className="font-bold text-indigo-700 mr-2">힌트:</span> {hint}
    </div>
  );
};


// =================================================================
// 5. 게임 데이터
// public 폴더에 넣은 이미지 파일 경로를 사용합니다.
// =================================================================
const characters = [
  {
    // public/mickeymouse.jpg 파일을 사용한다고 가정 (경로: /mickeymouse.jpg)
    imageSrc: "/mickeymouse.jpg",
    answer: "미키마우스",
    hint: "만화 <미키마우스> 캐릭터"
  },
  {
    // (경로: /luffy.jpg)
    imageSrc: "/luffy.jpg",
    answer: "루피",
    hint: "만화 <원피스> 캐릭터"
  },
  {
    // (경로: /mario.jpg)
    imageSrc: "/mario.jpg",
    answer: "마리오",
    hint: "게임 <슈퍼마리오> 캐릭터"
  },
  {
    // (경로: /pikachu.jpg)
    imageSrc: "/pikachu.jpg",
    answer: "피카츄",
    hint: "만화 <포켓몬> 캐릭터"
  }
];


// =================================================================
// 6. GameContainer 컴포넌트 (메인 게임 로직)
// =================================================================
const GameContainer = () => {
  // 상태 값 정의
  const [roundOrder, setRoundOrder] = useState([]);
  const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
  const [revealCount, setRevealCount] = useState(1); // 1~4
  // TeamA, TeamB -> 1조, 2조로 변경
  const [teamsScores, setTeamsScores] = useState({ '1조': 0, '2조': 0 });
  const [roundCompleted, setRoundCompleted] = useState(false); // 라운드 정답 제출 여부
  const [gameStatusMessage, setGameStatusMessage] = useState("게임 시작! 다음 구역 공개 버튼을 누르세요.");

  // 게임 시작시 캐릭터 라운드 순서를 랜덤하게 배열하고 초기화
  useEffect(() => {
    const randomizedOrder = [...characters].sort(() => Math.random() - 0.5);
    setRoundOrder(randomizedOrder);
  }, []);

  // 방장이 구역 공개 버튼을 누를 때 처리
  const handleReveal = () => {
    if (revealCount < 4 && !roundCompleted) {
      setRevealCount(prev => {
        const newCount = prev + 1;
        setGameStatusMessage(`캐릭터 이미지의 ${newCount}번째 구역이 공개되었습니다.`);
        
        if (newCount === 4) {
             setGameStatusMessage("모든 구역이 공개되었습니다. 정답을 맞춰보세요!");
        }
        return newCount;
      });
    }
  };

  // 사용자가 정답을 입력했을 때 처리하는 함수
  const handleAnswerSubmit = (inputAnswer) => {
    const currentCharacter = roundOrder[currentRoundIndex];
    
    // 이미 라운드가 완료된 경우 중복 제출 방지
    if (roundCompleted) {
        setGameStatusMessage("이미 정답이 제출된 라운드입니다. 다음 라운드로 넘어가세요.");
        return;
    }

    // 정답 비교 (대소문자 및 공백 무시)
    if (inputAnswer.trim().toLowerCase() === currentCharacter.answer.toLowerCase()) {
      // 정답인 경우 점수 부여 (공개 구역이 적을수록 더 많은 점수)
      const earnedPoints = 5 - revealCount; 
      // 점수 부여 팀을 '1조'로 변경
      const scoringTeam = '1조'; 

      setTeamsScores((prevScores) => {
        const updatedScores = { 
          ...prevScores, 
          [scoringTeam]: prevScores[scoringTeam] + earnedPoints 
        };
        updateScoreBoard(updatedScores);
        return updatedScores;
      });

      setRoundCompleted(true);
      setGameStatusMessage(`🎉 ${scoringTeam} 정답입니다! (${earnedPoints}점 획득) 모든 팀의 입력이 중단됩니다. 다음 라운드로 진행하세요.`);
    } else {
      setGameStatusMessage("❌ 오답입니다. 다시 시도하세요!");
    }
  };

  // 다음 라운드로 진행하는 처리 함수
  const handleNextRound = () => {
    if (currentRoundIndex < roundOrder.length - 1) {
      setCurrentRoundIndex(prev => prev + 1);
      setRevealCount(1); // 구역 공개 초기화
      setRoundCompleted(false); // 라운드 완료 상태 초기화
      setGameStatusMessage("새로운 라운드 시작! 첫 번째 구역이 공개됩니다.");
    } else {
      setGameStatusMessage("✅ 모든 라운드가 끝났습니다! 최종 점수를 확인하세요.");
      updateScoreBoard(teamsScores);
    }
  };

  if (roundOrder.length === 0) {
    return <div className="text-center p-8 text-xl font-medium">로딩중...</div>; // 캐릭터 데이터 로딩 대기
  }

  const currentCharacter = roundOrder[currentRoundIndex];
  const isFinalRound = currentRoundIndex === roundOrder.length - 1;

  return (
    // <--- w-screen h-screen flex items-center justify-center 클래스 복구 및 text-center 추가 --->
    <div className="p-4 md:p-8 w-screen h-screen bg-gray-50 font-sans flex items-center justify-center text-center"> 
      
      {/* CSS 스타일 블록: body, html, #root에 대한 초기화 복구 */}
      <style>{`
        /* --- 중앙 정렬 및 초기화 강화 --- */
        body, html { 
          margin: 0 !important;
          padding: 0 !important;
          height: 100%;
          width: 100%;
          box-sizing: border-box;
        }
        /* #root 요소가 min-h-screen을 포함하도록 보장 */
        #root { 
          height: 100%;
          width: 100%;
          /* #root에 flex를 적용하여 GameContainer를 중앙에 배치 */
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        /* 이미지 분할 로직을 위한 Custom CSS (Background Image 방식) */
        .character-image-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: 1fr 1fr;
          width: 300px; 
          height: 300px;
          margin: 0 auto;
          aspect-ratio: 1 / 1; /* 1:1 비율을 유지하여 분할 안정성 확보 */
          box-sizing: content-box; /* 패딩/보더가 너비에 영향을 주지 않도록 */
        }
        
        .piece {
          width: 100%;
          height: 100%;
          background-size: 200%; /* 2배 확대해서 각 조각만 보이도록 */
          background-repeat: no-repeat;
          opacity: 0;
          transition: opacity 0.7s ease; 
        }

        /* 각 조각에 따른 background-position 설정 */
        .top-left {
          background-position: left top;
        }
        .top-right {
          background-position: right top;
        }
        .bottom-left {
          background-position: left bottom;
        }
        .bottom-right {
          background-position: right bottom;
        }
        .visible {
          opacity: 1;
        }
        
        @media (max-width: 600px) {
          .character-image-container {
            width: 80vw;
            height: 80vw;
            max-width: 300px;
            max-height: 300px;
          }
        }
      `}</style>

      {/* 게임 전체를 중앙에 고정하는 래퍼 Div */}
      <div className="max-w-xl lg:max-w-2xl mx-auto shadow-2xl bg-white rounded-xl p-4 md:p-8 w-full"> 
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-indigo-700 tracking-tight">
            캐릭터 맞추기 게임
          </h1>
          <p className="text-lg text-gray-500 mt-2">숨겨진 이미지를 보고 정답을 맞춰보세요!</p>
        </header>

        {/* 게임 상태 메시지 */}
        <div className={`text-center p-3 rounded-xl mx-auto max-w-lg ${
            gameStatusMessage.includes('정답입니다') ? 'bg-green-100 text-green-700' : 
            gameStatusMessage.includes('오답입니다') ? 'bg-red-100 text-red-700' :
            'bg-white text-gray-800'
          } font-semibold shadow-md mb-6`}
        >
          {gameStatusMessage}
        </div>

        <CharacterImage 
          key={currentRoundIndex} // <-- 라운드 변경 시 컴포넌트 강제 초기화
          imageSrc={currentCharacter.imageSrc} 
          revealCount={revealCount} 
        />
        
        <HintDisplay 
          hint={currentCharacter.hint} 
        />
        
        <AnswerInput 
          onSubmitAnswer={handleAnswerSubmit} 
          roundCompleted={roundCompleted || revealCount === 4}
        />
        
        <HostControl
          onReveal={handleReveal}
          onNextRound={handleNextRound}
          currentRound={currentRoundIndex + 1}
          roundCompleted={roundCompleted}
          revealCount={revealCount} // HostControl에 revealCount 전달
        />
        
        {/* 점수판 */}
        <div className="text-center mt-8 p-4 bg-gray-50 rounded-xl shadow-lg mx-auto max-w-lg">
          <h3 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">조별 점수 현황</h3>
          <div className="flex justify-around text-xl font-medium">
            <p className="text-blue-600">
              {/* TeamA -> 1조 */}
              <span className="font-bold">1조:</span> {teamsScores['1조']}점
            </p>
            <p className="text-red-600">
              {/* TeamB -> 2조 */}
              <span className="font-bold">2조:</span> {teamsScores['2조']}점
            </p>
          </div>
          {isFinalRound && roundCompleted && (
            <p className="mt-4 text-green-700 font-bold text-xl">
              🏆 게임 종료! 승리팀을 확인하세요.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

// =================================================================
// 7. App 컴포넌트 (최종 렌더링)
// =================================================================
export default function App() {
  return <GameContainer />;
}
