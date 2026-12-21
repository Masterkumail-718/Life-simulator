export type NamePool = {
  id: string;
  male: string[];
  female: string[];
  neutral: string[];
  surnames: string[];
  surnameStyle: 'shared' | 'patronymic' | 'none';
};

const commonMale = `Alexander Benjamin Daniel Elijah Gabriel Henry Isaac Jacob Liam Mateo Noah Oliver Samuel Thomas William Adam Amir Arjun Asher Caleb David Ethan Felix Hugo Idris Julian Kai Leo Luca Malik Miles Nathan Omar Rafael Ravi Sebastian Theo Yusuf Aaron Abel Adrian Akira Ali Andre Anthony August Ayaan Beau Bruno Carlos Cyrus Elias Emil Enzo Ezra Farid Finn George Haris Ibrahim Ivan James Jasper Joel Kian Leon Louis Manuel Marco Martin Mason Micah Milan Niko Oscar Peter Quinn Reza Roman Rowan Santiago Tariq Viktor Xavier Zain`.split(' ');
const commonFemale = `Aaliyah Aisha Amelia Ana Anaya Aria Ava Chloe Clara Ella Emma Fatima Freya Grace Hana Isla Ivy Jade Layla Leila Lina Maya Mia Nina Noor Olivia Sofia Zara Abigail Ada Alina Amara Anika Aya Bella Celine Dahlia Elena Esme Farah Gabriela Hala Ines Jasmine June Kiara Laila Lena Lucia Mariam Mira Nadia Naomi Nia Nora Priya Rania Rhea Sara Serena Talia Valentina Wren Yasmin Yuna Zoe Amrita Anouk Beatriz Camille Dalia Farida Hyejin Lila Marisol Noura Afra Aida Basma Cecile Dalal Eman Ghada Hiba Inaya Lubna Muna Sawsan Zainab`.split(' ');
const commonNeutral = `Ari Alex Avery Blair Cameron Casey Charlie Drew Ellis Emery Fin Frankie Harper Jamie Jordan Jules Kai Lee Linden Luca Mika Morgan Nico Noel Quinn Rae Remy Reese River Robin Rowan Sage Sam Shiloh Sky Taylor Tegan Val Wren Zuri Adair Ainsley Akira Amari Angel Ash August Bailey Bellamy Briar Campbell Cedar Chris Dakota Devon Eden Eli Gray Hollis Indigo Ira Jesse Kit Lane Marley Micah Milan Noa Oakley Onyx Parker Phoenix Rain Rory Sasha Scout Sidney Sloane Sol Stevie Terry Zion`.split(' ');
const commonSurnames = `Adams Ahmed Ali Anderson Bailey Baker Bennett Brooks Brown Campbell Carter Chen Clark Collins Cook Cooper Cox Cruz Davis Diaz Edwards Evans Flores Foster Garcia Gomez Gonzalez Gray Green Hall Harris Hayes Hill Hughes Jackson Johnson Jones Kelly Kim King Lee Lewis Long Lopez Martin Martinez Miller Mitchell Moore Morgan Morris Murphy Nelson Nguyen Ortiz Parker Perez Perry Phillips Price Ramirez Reed Reyes Richardson Rivera Roberts Robinson Rogers Ross Russell Sanchez Scott Smith Stewart Sullivan Taylor Thomas Thompson Torres Turner Walker Ward Watson White Williams Wilson Wood Wright Young Zhang`.split(' ');

const local: Record<string, { male: string; female: string; neutral?: string; surnames: string; style: NamePool['surnameStyle'] }> = {
  north_american: { male: `Aiden Austin Blake Carter Connor Dylan Ethan Jack Mason Noah Owen Wyatt`, female: `Avery Charlotte Emma Harper Madison Olivia Riley Sophia Willow Zoe`, neutral: `Avery Rowan Taylor River Riley`, surnames: `Anderson Brooks Carter Cooper Harris Johnson Miller Parker Smith Taylor`, style: 'shared' },
  caribbean: { male: `Andre Deshawn Dwayne Jamar Malik Marlon Omari Rohan`, female: `Aaliyah Alana Ayanna Imani Janelle Kayla Nia`, neutral: `Ari Kai Nia`, surnames: `Brown Clarke Grant James Lewis Morgan`, style: 'shared' },
  latin_american: { male: `Alejandro Andres Carlos Diego Emilio Gabriel Javier Jose Luis Mateo Rafael`, female: `Camila Daniela Elena Gabriela Isabella Lucia Maria Sofia Valentina`, neutral: `Alex Angel Cruz Sol`, surnames: `Alvarez Castillo Cruz Diaz Garcia Hernandez Lopez Martinez Rivera Torres`, style: 'shared' },
  western_european: { male: `Arthur Benjamin Charles Felix George Henry Hugo James Leo Oliver`, female: `Alice Clara Eleanor Florence Grace Isla Matilda Olivia Rose Sophie`, neutral: `Avery Ellis Jules Robin`, surnames: `Bennett Brown Clarke Evans Hughes Martin Smith Taylor Wilson Wright`, style: 'shared' },
  eastern_european: { male: `Aleksandr Anton Boris Dariusz Dmitri Ivan Jakub Luka Marek Mikhail`, female: `Anastasia Elena Katarina Mila Natalia Olga Sofia Zofia`, neutral: `Alex Sasha Mika Nikita`, surnames: `Ivanov Kowalski Novak Petrov Smirnov`, style: 'patronymic' },
  north_african: { male: `Amine Hamza Karim Khalid Mehdi Mohamed Omar Rachid Youssef`, female: `Amina Aya Farah Imane Leila Mariam Salma Yasmin`, neutral: `Amal Nour`, surnames: `Abdelrahman|Benali|El Amrani|Haddad|Mansour|Bennis|Fassi|Ziani|Boukhris`, style: 'shared' },
  arabian: { male: `Abdullah Ahmed Ali Hamad Hassan Ibrahim Khalid Mohammed Omar Tariq`, female: `Aisha Amira Fatima Huda Layla Mariam Noor Rania Salma`, neutral: `Amal Noor Rayan`, surnames: `Al Farsi|Al Haddad|Al Mansoori|Al Nuaimi|Al Rashid|Al Harbi|Al Otaibi|Al Qahtani|Al Suwaidi`, style: 'shared' },
  persian: { male: `Arash Dariush Farhad Hamid Kian Navid Omid Reza Shahram`, female: `Anahita Darya Farah Laleh Mahsa Nazanin Parisa Shirin`, neutral: `Ari Kian Niki`, surnames: `Ahmadi Farhadi Karimi Mohammadi Rezaei`, style: 'shared' },
  west_african: { male: `Adama Amadou Boubacar Cheikh Ibrahim Kofi Kwame Mamadou Ousmane`, female: `Aminata Awa Fatou Mariama Nene Ngozi Sade`, neutral: `Ayo Kofi Tunde`, surnames: `Camara Diallo Konate Mensah Ndiaye Traore`, style: 'shared' },
  east_african: { male: `Abdi Baraka Daniel Juma Kamau Kato Mwangi Nuru Omondi`, female: `Akinyi Amina Eshe Imani Neema Nia Wanjiku`, neutral: `Amani Nuru Zuri`, surnames: `Abebe Hassan Karanja Muthoni Njoroge Otieno`, style: 'shared' },
  southern_african: { male: `Bongani Kabelo Lethabo Mpho Sipho Thabo Themba`, female: `Amahle Ayanda Lerato Naledi Nomsa Thandiwe Zanele`, neutral: `Lerato Sacha Thando`, surnames: `Dlamini Khumalo Mokoena Ndlovu Nkosi`, style: 'shared' },
  south_asian: { male: `Aarav Arjun Dev Imran Kabir Kiran Rahul Rohan Sameer`, female: `Aanya Aisha Ananya Diya Isha Kavya Meera Priya Sana`, neutral: `Aman Kiran Noor`, surnames: `Ahmed Das Gupta Khan Patel Singh Sharma`, style: 'shared' },
  central_asian: { male: `Azamat Bekzat Daniyar Eldar Ilyas Timur`, female: `Aigul Amina Dinara Madina Samira`, neutral: `Ari Dana Nur`, surnames: `Abdullayev Karimov Nurmatov Tursunov`, style: 'patronymic' },
  east_asian: { male: `Akira Haruto Hiroshi Jun Min-jun Ren Wei Yuki`, female: `Aiko Hana Hye-jin Jia Mei Sakura Yuna`, neutral: `Akira Haru Min Ren`, surnames: `Chen Kim Li Park Tan Wang Zhang`, style: 'shared' },
  southeast_asian: { male: `Agus Anh Budi Huy Minh Rizal Somchai Thanh`, female: `Anh Hoa Linh Mai Nari Putri Sari`, neutral: `An Linh Mai`, surnames: `Nguyen Santos Sari Tran Wijaya`, style: 'none' },
  oceania: { male: `Ari Hemi Jack Kauri Manaia Noah Tama`, female: `Anahera Hana Maia Mere Moana Ruby`, neutral: `Ari Kauri Moana`, surnames: `Brown Clarke Jackson Taylor Williams`, style: 'shared' },
  japanese: { male: 'Haruto Yuto Riku Sota Daiki Itsuki Ren Hayato Kaito Takumi Hiroshi Ryota Kenji Naoki Satoshi Shun', female: 'Yui Aoi Himari Sakura Hina Mio Rin Mei Akari Hana Nanami Misaki Saki Ayaka Haruka Yuna', neutral: 'Akira Haru Hikaru Hinata Kaoru Kei Makoto Minato Nao Rei Ryo Sora Yuki Yū Aoi Ren Itsuki', surnames: 'Sato Suzuki Takahashi Tanaka Watanabe Ito Yamamoto Nakamura Kobayashi Kato Yoshida Yamada Sasaki Yamaguchi Matsumoto Inoue Kimura Hayashi', style: 'shared' },
  korean: { male: 'Min-jun Seo-jun Do-yun Si-woo Ju-won Ha-jun Jun-seo Hyun-woo Ji-ho Woo-jin Tae-hyun Min-ho Ji-hun Sang-hoon Dong-hyun', female: 'Seo-yeon Seo-yun Ji-woo Ha-yun Ha-eun Min-seo Su-bin Ji-eun Ye-rin Eun-ji Yu-jin Hye-jin Na-yeon So-yeon Ye-eun', neutral: 'Ji-min Ji-won Ji-yun Min-ji Su-min Su-hyeon Yu-jin Ji-su So-yun Ha-neul Eun-u Min-seo Ji-yu Seon-u Yu-bin', surnames: 'Kim Lee Park Choi Jeong Kang Cho Yun Jang Im Han Oh Seo Shin Kwon Hwang Ahn Song Yoo Hong', style: 'shared' },
  chinese: { male: 'Hao Wei Jun Yong Jian Zhi Qiang Lei Jie Feng Ming Tao Bin Peng Yu-Hao Zhi-Wei', female: 'Fang Jing Mei Li Xue Yan Yan-Ling Xiao-Mei Jia-Yi Li-Hua Yu-Ting Xin-Yi Jia-Hui Yi-Xuan Shu-Fen Yue', neutral: 'An Chen He Jia Lan Ming Ning Ping Qing Rui Song Wei Wen Xi Xin Yang Yuan Yun', surnames: 'Wang Li Zhang Liu Chen Yang Huang Zhao Wu Zhou Xu Sun Ma Zhu Hu Guo He Lin Luo Liang Zheng', style: 'shared' },
  pakistani: { male: 'Ahmed Ali Bilal Hamza Hassan Ibrahim Imran Junaid Kamran Omar Osman Raza Salman Usman Zain Yasir Fahad Danish', female: 'Aisha Amina Anum Asma Fatima Hafsa Hira Iqra Kiran Mahnoor Maryam Sana Saba Sara Sidra Zainab Zara', neutral: 'Noor Aman Mahin Kiran Dilshad Hadiya Iman Shahnaz Sahar Shams Asal Gul Sahil Rumi Rehan', surnames: 'Ahmed Akhtar Awan Butt Chaudhry Farooq Gilani Haider Hussain Khan Malik Mir Qureshi Raja Rana Shah Siddiqui Syed Yousaf', style: 'shared' },
  bengali: { male: 'Arif Anis Farhan Hasan Imtiaz Jamil Kamal Karim Mahmud Munir Nasir Rafiq Rakib Saif Shakib Tanvir Tareq', female: 'Afia Afsana Amina Anika Farzana Faria Jahan Jannat Lamiya Mahi Mariam Nasrin Nusrat Rima Sadia Samira Tasnim', neutral: 'Aman Ananda Dipu Joya Kiran Mahi Mitu Noor Rumi Sathi Shams Shuvo Suman Tuli Tumpa', surnames: 'Ahmed Akter Biswas Chowdhury Das Dutta Haque Hasan Hossain Islam Kabir Khan Mahmud Miah Mondal Rahman Roy Sarkar Sultana Uddin', style: 'shared' },
};

const unique = (values: string[]) => [...new Set(values)];
const extend = (values: string[], fallback: string[]) => unique([...values, ...fallback]).slice(0, 80);

export const namePools: Record<string, NamePool> = Object.fromEntries(Object.entries(local).map(([id, values]) => {
  const entries: NamePool = {
    id,
    male: extend(values.male.split(' '), commonMale),
    female: extend(values.female.split(' '), commonFemale),
    neutral: extend((values.neutral ?? '').split(' ').filter(Boolean), commonNeutral),
    surnames: extend(splitSurnames(values.surnames), commonSurnames),
    surnameStyle: values.style,
  };
  return [id, entries];
}));

export function chooseName(poolId: string, kind: 'male' | 'female' | 'neutral', random: number) {
  const pool = namePools[poolId] ?? namePools.north_american;
  const curated = local[pool.id][kind]?.split(' ').filter(Boolean) ?? [];
  return select(curated.length ? curated : pool[kind], random);
}

export function chooseSurname(poolId: string, random: number) {
  const pool = namePools[poolId] ?? namePools.north_american;
  if (pool.surnameStyle === 'none') return '';
  return select(splitSurnames(local[pool.id].surnames), random);
}

function splitSurnames(value: string) { return value.split(value.includes('|') ? '|' : ' '); }

export function combineName(given: string, surname: string) { return surname ? `${given} ${surname}` : given; }

function select(names: readonly string[], roll: number) {
  return names[Math.min(names.length - 1, Math.floor(Math.max(0, roll) * names.length))];
}
