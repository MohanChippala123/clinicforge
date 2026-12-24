export const clinicRooms = [
  { id: 'consult', name: 'Consultation Suite', task: 'Interview the patient', tab: 'History', landmark: 'Patient chair', guidance: 'Ask what brought the patient in, when it started, and how it affects daily life. Use follow-up questions to clarify their answers.' },
  { id: 'exam', name: 'Examination Bay', task: 'Review examination options', tab: 'Examination', landmark: 'Exam couch', guidance: 'Request an examination and read the recorded findings. Use the patient chart to review them later.' },
  { id: 'lab', name: 'Diagnostics Lab', task: 'Open tests and results', tab: 'Tests', landmark: 'Analyzer bench', guidance: 'Choose a test based on what you learned in the interview and exam. Read the result and consider which possibilities it supports.' },
  { id: 'plan', name: 'Care Planning Office', task: 'Open assessment and plan', tab: 'Assessment', landmark: 'Planning desk', guidance: 'Choose a working diagnosis, explain which findings support it, and select next steps. Submit the plan to open the debrief.' },
] as const;

export type RoomId = typeof clinicRooms[number]['id'];
