import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  /* padding: 60px 20px; */
  animation: ${fadeIn} 1s ease-out;
`;



export const ContentWrapper = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  justify-content: center;
  align-items: stretch;
`;

export const TextContent = styled.div`
  flex: 1;
  min-width: 300px;
  padding: 30px;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
`;

export const DecorativeElement = styled.div`
  flex: 1;
  min-width: 300px;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
`;

export const FloatingBalloon = styled.div`
  width: 120px;
  height: 140px;
  background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
  border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
  position: absolute;
  top: 20%;
  left: 30%;
  animation: ${float} 6s ease-in-out infinite;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);

  &:after {
    content: "";
    position: absolute;
    bottom: -15px;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 40px;
    background: linear-gradient(to bottom, #95a5a6, transparent);
  }
`;

export const FloatingBalloon1 = styled.div`
  width: 120px;
  height: 140px;
  background: linear-gradient(135deg, #ff9a9e 0%, #fad0c4 100%);
  border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%;
  position: absolute;
  top: 20%;
  left: 30%;
  animation: ${float} 6s ease-in-out infinite;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);

  &:after {
    content: "";
    position: absolute;
    bottom: -45px;
    left: 50%;
    transform: translateX(-50%);
    width: 2px;
    height: 40px;
    background: linear-gradient(to bottom, #95a5a6, transparent);
  }
`;

export const FloatingConfetti = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%);
  border-radius: 50% 15px 50% 50%;
  position: absolute;
  top: 50%;
  right: 20%;
  animation: ${float} 5s ease-in-out infinite;
  transform: rotate(45deg);
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.08);
`;

export const HighlightText = styled.span`
  background: linear-gradient(90deg, #a1c4fd, #2ecc71);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 600;
`;

export const MissionStatement = styled.p`
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 25px;
  color: #34495e;
`;

export const CelebrationGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 15px;
  margin: 30px 0;
`;

export const CelebrationItem = styled.div`
  text-align: center;
  padding: 15px 10px;
  background: rgba(52, 152, 219, 0.1);
  border-radius: 10px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    background: rgba(52, 152, 219, 0.2);
    box-shadow: 0 5px 15px rgba(52, 152, 219, 0.2);
  }
`;

export const CTAButton = styled.button`
  display: block;
  margin: 30px auto 0;
  padding: 15px 40px;
  background: linear-gradient(90deg, #3498db, #2ecc71);
  color: white;
  border: none;
  border-radius: 50px;
  font-size: 1.1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(52, 152, 219, 0.3);

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 8px 20px rgba(52, 152, 219, 0.4);
  }
`;

// Основной компонент
