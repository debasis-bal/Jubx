import React, { useState } from "react";
import styled, { keyframes, css } from "styled-components";

function App() {
  const [isPaused, setIsPaused] = useState(false);

  const row1 = [
    { name: "Asst Sales manager", like: "200+ jobs" },
    { name: "Sales manager", like: "100+ jobs" },
    { name: "Sr sales manager", like: "50+ jobs" },
    { name: "Team leader Sales", like: "350+ jobs" },
    { name: "AGM - Sales", like: "100+ jobs" },
    { name: "DGM - Sales", like: "100+ jobs" },
    { name: "AVP - Sales", like: "100+ jobs" },
    { name: "VP - Sales", like: "50+ jobs" },
    { name: "Director - Sales", like: "50+ jobs" },
    { name: "Manager CRM", like: "200+ jobs" },
    { name: "Operations Head", like: "300+ jobs" },
  ];

  const row2 = [
    { name: "Digital Marketing", like: "500+ jobs" },
    { name: "Digital Marketing - Manager", like: "100+ jobs" },
    { name: "Digital Marketing - Sr Executive", like: "300+ jobs" },
    { name: "Digital Marketing - Head", like: "200+ jobs" },
    { name: "Chief Marketing Officer", like: "500+ jobs" },
    { name: "Executive - CRM", like: "300+ jobs" },
    { name: "Manager - CRM", like: "100+ jobs" },
    { name: "Operation Head", like: "100+ jobs" },
    { name: "Chief Operations Officer", like: "200+ jobs" },
    { name: "Manager", like: "100 jobs" },
  ];

  return (
    <div className="hidden lg:block">
      <AppContainer>
        <Wrapper>
          <Text>Unlock Limitless Sales Potential</Text>
          <Note>
            Discover endless possibilities to grow your business, boost
            conversions, and connect with your audience like never before.
          </Note>

          {/* Marquee Wrapper with Hover Events */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <Marquee>
              <MarqueeGroup isPaused={isPaused}>
                {row1.map((el, index) => (
                  <ImageGroup key={index}>
                    <JobBox>
                      <h1>{el.name}</h1>
                      <h2>{el.like}</h2>
                    </JobBox>
                  </ImageGroup>
                ))}
              </MarqueeGroup>
            </Marquee>

            <Marquee>
              <MarqueeGroup2 isPaused={isPaused}>
                {row2.map((el, index) => (
                  <ImageGroup key={index}>
                    <JobBox>
                      <h1>{el.name}</h1>
                      <h2>{el.like}</h2>
                    </JobBox>
                  </ImageGroup>
                ))}
              </MarqueeGroup2>
            </Marquee>
          </div>
        </Wrapper>
      </AppContainer>
    </div>
  );
}

export default App;

const AppContainer = styled.div`
  height: 60vh;
  color: #000000;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Wrapper = styled.div`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
`;

const Text = styled.div`
  font-size: 35px;
  font-weight: 500;
  margin-bottom: 10px;
  color: #02203c;
`;

const Note = styled.div`
  font-size: 18px;
  font-weight: 200;
  margin-bottom: 40px;
  color: #7c8e9a;
`;

const Marquee = styled.div`
  display: flex;
  width: 1200px;
  overflow: hidden;
  user-select: none;
  mask-image: linear-gradient(
    to right,
    hsl(0 0% 0% / 0),
    hsl(0 0% 0% / 1) 10%,
    hsl(0 0% 0% / 1) 90%,
    hsl(0 0% 0% / 0)
  );
`;

const scrollX = keyframes`
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-100%);
  }
`;

const common = css`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-around;
  white-space: nowrap;
  width: 100%;
  animation: ${scrollX} 30s linear infinite;
`;

const MarqueeGroup = styled.div`
  ${common}
  animation-play-state: ${(props) => (props.isPaused ? "paused" : "running")};
`;

const MarqueeGroup2 = styled.div`
  ${common}
  animation-direction: reverse;
  animation-delay: -3s;
  animation-play-state: ${(props) => (props.isPaused ? "paused" : "running")};
`;

const ImageGroup = styled.div`
  display: grid;
  place-items: center;
  width: clamp(10rem, 1rem + 40vmin, 30rem);
  padding: calc(clamp(10rem, 1rem + 30vmin, 30rem) / 10);
`;

const JobBox = styled.div`
  background-color: white;
  padding: 10px;
  border-radius: 10px;
  text-align: center;
  box-shadow: rgba(99, 99, 99, 0.2) 0px 2px 8px 0px;
  h1 {
    font-size: 16px;
    font-weight: bold;
  }
  h2 {
    font-size: 14px;
  }
`;
