/* The clinic, its doctors and its opening hours. Change them here. Times are minutes after midnight: 540 is 9:00. */
window.CLINIC = {
  name: 'Kodom Clinic',
  open: [[540, 780], [840, 1020]], // 9:00 to 1:00, 2:00 to 5:00
  slot: 15, seats: 24, long: 30, // a wait of 30 minutes or more is marked
  // id, name, what for, minutes for one patient
  doctors: [['rahman', 'Dr Farzana Rahman', 'General', 14], ['sen', 'Dr Arup Sen', 'Children', 17], ['khan', 'Dr Imtiaz Khan', 'Bones and joints', 18], ['das', 'Dr Lina Das', 'Skin', 15]],
  why: { rahman: ['Check-up', 'Cough', 'Blood pressure', 'Test results', 'Fever'], sen: ['Vaccine', 'Check-up', 'Ear ache', 'Fever', 'Growth check'], khan: ['Knee pain', 'Back pain', 'Plaster off', 'Sore shoulder', 'X-ray results'], das: ['Rash', 'Mole check', 'Dry skin', 'Follow-up', 'Allergy test'] },
  first: ['Anika', 'Sabbir', 'Mitu', 'Rafiq', 'Jannat', 'Tanvir', 'Shila', 'Habib', 'Nusrat', 'Omar', 'Pritom', 'Rumana', 'Selim', 'Tania', 'Uzzal', 'Yasmin', 'Zahid', 'Bithi', 'Kamal', 'Lopa'],
  last: ['Rahman', 'Hossain', 'Das', 'Uddin', 'Ara', 'Islam', 'Mondol', 'Khan', 'Saha', 'Akter', 'Mia', 'Haque', 'Roy']
};
