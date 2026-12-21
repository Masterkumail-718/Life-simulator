const varieties = [
  ['count', 'before', 'after', 'shapes', 'add'],
  ['add', 'subtract', 'tens', 'time', 'coins'],
  ['add', 'subtract', 'groups', 'tens', 'time', 'coins'],
  ['multiply', 'divide', 'fractionOf', 'place', 'time', 'coins'],
  ['multiply', 'divide', 'fractionAdd', 'place', 'time', 'perimeter'],
  ['multiply', 'divide', 'fractionMix', 'place', 'time', 'area'],
];

export function mathProblem(kind, n, grade) {
  const a = 2 + n + grade * 12;
  const b = 2 + (n % 6);
  switch (kind) {
    case 'count': return [`What is the number of dots if you see ${'• '.repeat(n + 2).trim()}?`, n + 2, 'Count each dot once.'];
    case 'before': return [`What number comes just before ${a}?`, a - 1, `One less than ${a} is ${a - 1}.`];
    case 'after': return [`What number comes just after ${a}?`, a + 1, `One more than ${a} is ${a + 1}.`];
    case 'shapes': {
      const shapes = ['triangle', 'square', 'rectangle', 'paper triangle', 'square tile', 'rectangle like a door', 'triangle drawn on paper', 'square on a page'];
      const sides = [3,4,4,3,4,4,3,4][n];
      return [`How many straight sides does a ${shapes[n]} have?`, sides, `It has ${sides} straight sides.`];
    }
    case 'add': return [`What is ${a} + ${b}?`, a + b, `Start with ${a} and count up ${b} to get ${a + b}.`];
    case 'subtract': return [`What is ${a + b} − ${b}?`, a, `Taking ${b} away leaves ${a}.`];
    case 'tens': { const tens = n + (grade === 1 ? 1 : 10); return [`What number is ${tens} tens and ${b} ones?`, tens * 10 + b, `The tens are ${tens * 10} and the ones add ${b}.`]; }
    case 'time': {
      const hour = n + 1;
      const shift = Math.max(1, grade);
      const result = (hour + shift - 1) % 12 + 1;
      return [`The clock shows ${hour}:00. What hour will it show ${shift} hour${shift === 1 ? '' : 's'} later?`, result, `Counting forward ${shift} hour${shift === 1 ? '' : 's'} gives ${result}:00 on a 12-hour clock.`];
    }
    case 'coins': return [`You have ${a} tokens and trade ${b} for a pencil. How many tokens remain?`, a - b, `Subtract the ${b} tokens you traded.`];
    case 'groups': return [`There are ${b} bags with ${a} counters in each. How many counters are there?`, a * b, `Add ${a} once for each of the ${b} bags.`];
    case 'multiply': return [`What is ${a} × ${b}?`, a * b, `${b} groups of ${a} contain ${a * b}.`];
    case 'divide': return [`Share ${a * b} counters equally among ${b} people. How many does each get?`, a, `${b} × ${a} = ${a * b}.`];
    case 'fractionOf': return [`What is one ${b === 2 ? 'half' : ({3:'third',4:'quarter',5:'fifth',6:'sixth',7:'seventh'})[b]} of ${a * b}?`, a, `Divide ${a * b} into ${b} equal groups.`];
    case 'place': return [`What is the value of the tens digit in ${(n + 1) * 100 + b * 10 + grade}?`, b * 10, `${b} tens are worth ${b * 10}.`];
    case 'fractionAdd': return [`What is the numerator of ${n + 1}/20 + ${b}/20 before simplifying?`, n + 1 + b, 'Add the numerators and keep the common denominator.'];
    case 'fractionMix': return [`What is the numerator of ${n + 1}/12 + 1/3 when written in twelfths?`, n + 5, 'One third equals four twelfths.'];
    case 'perimeter': return [`What is the perimeter, in centimetres, of a rectangle ${a} cm by ${b} cm?`, 2 * (a + b), 'Add two lengths and two widths.'];
    case 'area': return [`What is the area, in square centimetres, of a rectangle ${a} cm by ${b} cm?`, a * b, 'Multiply the length by the width.'];
  }
  throw Error('Unknown math variety');
}

export function mathBank(grade) {
  const bank = varieties[grade].flatMap((kind, k) => Array.from({ length: 8 }, (_, n) => {
    const [prompt, answer, explanation] = mathProblem(kind, n, grade);
    const clock = kind === 'time';
    const wrong = [];
    for (const candidate of [answer - 1, answer + 1, answer + 2, answer + 3, answer - 2, answer + 4, answer - 3]) {
      if (wrong.length === 3) break;
      if (candidate >= (clock ? 1 : 0) && (!clock || candidate <= 12)) wrong.push(candidate);
    }
    const options = wrong.map(String);
    const correctIndex = (k + n * 3) % 4;
    options.splice(correctIndex, 0, String(answer));
    return { id: `math-${grade}-${kind}-${n}`, grade, subject:'Math', prompt, options, correctIndex, explanation,
      difficulty: ['easy','medium','hard'][Math.floor(k * 3 / varieties[grade].length)] };
  }));
  const handwritten = [
    ['How many corners does a square have?', ['Three','Four','Five','Six'], 1, 'A square has four corners.'],
    ['You put 1 shell with 2 shells. How many shells are there in all?', ['Two','Four','Three','Five'], 2, 'One plus two makes three.'],
    ['How many centimetres make one metre?', ['Ten','One hundred','One thousand','Fifty'], 1, 'A metre equals 100 centimetres.'],
    ['Which fraction is equal to one half?', ['1/4','2/3','3/4','2/4'], 3, 'Two of four equal parts are half.'],
    ['A jug holds 1 litre. How many millilitres is that?', ['100','500','1000','10000'], 2, 'One litre is 1000 millilitres.'],
    ['Which decimal equals three quarters?', ['0.25','0.34','0.7','0.75'], 3, 'Three divided by four is 0.75.'],
  ];
  const [prompt, options, correctIndex, explanation] = handwritten[grade];
  return [...bank, {id:`math-${grade}-hand`, grade, subject:'Math', prompt, options, correctIndex, explanation, difficulty:'medium'}];
}


