(async () => {
  const allElements = Array.from(document.querySelectorAll('*'));
  const target = allElements.find(el => el.innerText && el.innerText.includes('史诗级俯瞰镜头'));
  const scene1 = allElements.find(el => el.innerText && el.innerText.includes('Scene 1'));
  
  return {
    foundPart2: !!target,
    part2Text: target ? target.innerText : null,
    foundScene1: !!scene1,
    scene1Text: scene1 ? scene1.innerText : null
  };
})()