import React, { useRef } from "react";
import * as S from "./style";

const ProgramTimeline = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  // const [activeStep, setActiveStep] = React.useState(0);
  const steps = [
    {
      number: 1,
      title: "Появление Ведущих",
      description: "Начало праздника с яркого появления",
      icon: "🎤",
    },
    {
      number: 2,
      title: "Делимся на команды",
      description: "Формирование команд для соревнований",
      icon: "👥",
    },
    {
      number: 3,
      title: "Фотосессия с атрибутами",
      description: "Запоминающиеся фото с аксессуарами",
      icon: "📸",
    },
    {
      number: 4,
      title: "Викторина Майнкрафт",
      description: "Интеллектуальная битва на знание игры",
      icon: "❓",
    },
    {
      number: 5,
      title: "Строим стену из блоков",
      description: "Творческое строительство пиксельной стены",
      icon: "🧱",
    },
    // {
    //   number: 6,
    //   title: "Поиск бомб",
    //   description: "Напряженный поиск спрятанных сюрпризов",
    //   icon: "💣",
    // },
    // {
    //   number: 7,
    //   title: "Взрыв стены и поиск кристаллов",
    //   description: "Яркий момент с разрушением и поиском сокровищ",
    //   icon: "💎",
    // },
    // {
    //   number: 8,
    //   title: "Игровое поле",
    //   description: "Активные игры и соревнования",
    //   icon: "🎯",
    // },
    // {
    //   number: 9,
    //   title: "Дискотека со спецэффектами",
    //   description: "Зажигательная дискотека с эффектами",
    //   icon: "💃",
    // },
  ];

  // const scrollToStep = (index: number) => {
  //   if (timelineRef.current) {
  //     const stepWidth = 240; // Ширина шага + отступы
  //     timelineRef.current.scrollTo({
  //       left: index * stepWidth,
  //       behavior: "smooth",
  //     });
  //     setActiveStep(index);
  //   }
  // };

  // const handleScroll = () => {
  //   if (timelineRef.current) {
  //     const scrollPosition = timelineRef.current.scrollLeft;
  //     const stepWidth = 240;
  //     const newActiveStep = Math.round(scrollPosition / stepWidth);
  //     setActiveStep(newActiveStep);
  //   }
  // };

  return (
    <S.Container>
      <S.Title>Маршрут программы</S.Title>

      <S.HorizontalTimeline ref={timelineRef}>
        {steps.map((step, index) => (
          <S.Step key={index}>
            <S.StepNumber>{step.number}</S.StepNumber>
            <S.StepIcon>{step.icon}</S.StepIcon>
            <S.StepTitle>{step.title}</S.StepTitle>
            <S.StepDescription>{step.description}</S.StepDescription>
          </S.Step>
        ))}
      </S.HorizontalTimeline>

      {/* <S.NavigationDots>
        {steps.map((_, index) => (
          <S.Dot
            key={index}
            $active={activeStep === index}
            onClick={() => scrollToStep(index)}
            aria-label={`Перейти к этапу ${index + 1}`}
          />
        ))}
      </S.NavigationDots> */}
    </S.Container>
  );
};

export default ProgramTimeline;
