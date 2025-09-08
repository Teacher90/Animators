import styled from "styled-components";

// // Стилизованные компоненты
// export const Container = styled.div`
//   max-width: 1000px;
//   margin: 40px auto;
//   padding: 20px;
// `;

// export const Title = styled.h2`
//   text-align: center;
//   font-size: 2.2rem;
//   color: #2c3e50;
//   margin-bottom: 40px;
//   font-family: "Montserrat", sans-serif;
// `;

// export const Timeline = styled.div`
//   position: relative;
//   padding: 20px 0;

//   &:before {
//     content: "";
//     position: absolute;
//     left: 50%;
//     top: 0;
//     bottom: 0;
//     width: 4px;
//     background: linear-gradient(to bottom, #3498db, #2ecc71);
//     transform: translateX(-50%);
//     border-radius: 2px;
//   }
// `;

// export const Step = styled.div<{ direction: string }>`
//   display: flex;
//   justify-content: ${(props) =>
//     props.direction === "left" ? "flex-end" : "flex-start"};
//   margin-bottom: 40px;
//   position: relative;
// `;

// export const StepContent = styled.div<{ direction: string }>`
//   width: 45%;
//   padding: 20px;
//   background: ${(props) =>
//     props.direction === "left"
//       ? "linear-gradient(135deg, #e3f2fd, #bbdefb)"
//       : "linear-gradient(135deg, #e8f5e9, #c8e6c9)"};
//   border-radius: 12px;
//   box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
//   position: relative;

//   &:before {
//     content: "";
//     position: absolute;
//     top: 20px;
//     ${(props) =>
//       props.direction === "left" ? "right: -10px;" : "left: -10px;"}
//     width: 20px;
//     height: 20px;
//     background: ${(props) =>
//       props.direction === "left" ? "#bbdefb" : "#c8e6c9"};
//     transform: rotate(45deg);
//   }
// `;

// export const StepNumber = styled.div`
//   position: absolute;
//   top: 15px;
//   left: 50%;
//   transform: translateX(-50%);
//   width: 40px;
//   height: 40px;
//   background: linear-gradient(135deg, #3498db, #2ecc71);
//   color: white;
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   font-weight: bold;
//   font-size: 1.2rem;
//   z-index: 2;
//   box-shadow: 0 4px 10px rgba(52, 152, 219, 0.3);
// `;

// export const StepTitle = styled.h3`
//   color: #2c3e50;
//   margin-bottom: 10px;
//   font-size: 1.3rem;
// `;

// export const StepDescription = styled.p`
//   color: #34495e;
//   line-height: 1.5;
//   margin: 0;
// `;

// export const StepIcon = styled.span`
//   display: inline-block;
//   margin-right: 10px;
//   font-size: 1.2rem;
// `;

export const Container = styled.div`
  max-width: 100%;
  /* margin: 0 auto;
  padding: 20px; */
`;

export const Title = styled.h2`
  text-align: center;
  font-size: 2.2rem;
  color: #2c3e50;
  margin-bottom: 40px;
  font-family: 'Montserrat', sans-serif;
`;

export const HorizontalTimeline = styled.div`
  display: flex;
  overflow-x:scroll;
  padding-bottom: 15px;
  gap: 0;
  scrollbar-width: thin;
  scrollbar-color: #3498db #151515;

  &::-webkit-scrollbar {
    height: 8px;
  }

  &::-webkit-scrollbar-track {
    background: #f0f0f0;
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: linear-gradient(90deg, #3498db, #2ecc71);
    border-radius: 4px;
  }
`;

export  const Step = styled.div`
  min-width: 220px;
  padding: 25px 20px;
  background: linear-gradient(135deg, #e3f2fd, #ffffff);
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  position: relative;
  text-align: center;
  border: 2px solid #bbdefb;
  margin: 0 10px;

  &:not(:last-child):after {
    content: '→';
    position: absolute;
    right: -25px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 1.5rem;
    color: #3498db;
    font-weight: bold;
  }
`;

export const StepNumber = styled.div`
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, #3498db, #2ecc71);
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  margin: 0 auto 15px;
  font-size: 1.1rem;
  box-shadow: 0 4px 10px rgba(52, 152, 219, 0.3);
`;

export const StepIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 15px;
`;

export const StepTitle = styled.h3`
  color: #2c3e50;
  margin-bottom: 10px;
  font-size: 1.1rem;
  min-height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const StepDescription = styled.p`
  color: #34495e;
  line-height: 1.4;
  font-size: 0.9rem;
  margin: 0;
`;

// export const NavigationDots = styled.div`
//   display: flex;
//   justify-content: center;
//   gap: 8px;
//   margin-top: 20px;
// `;

export const Dot = styled.div<{$active: boolean}>`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${props => props.$active ? '#3498db' : '#ddd'};
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: #2ecc71;
  }
`;
