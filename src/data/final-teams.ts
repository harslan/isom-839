// Final presentations, Wed Dec 16 2026. From the Canvas proposals (disc 202440) and final submissions (261904).
export interface FinalTeam { n: number; title: string; members: string; decision: string; model: string; hue: number; }

export const finalTeams: FinalTeam[] = [
  { n: 1, title: 'Healthcare Workforce Allocation', members: 'Caitie Kelly & Sheikh Nasher', decision: 'How many staff to put in each department and shift, at the lowest labor cost, while meeting patient demand.', model: 'Staffing MILP', hue: 28 },
  { n: 2, title: 'Delta Delay Budget', members: 'Mahbub Morshed Zaman & Daniela Ruiz', decision: 'Where Delta should spend its budget to cut flight delays.', model: 'Budget LP', hue: 205 },
  { n: 3, title: 'University Course Scheduling', members: 'Shraddha Devrukhkar & Elder Borges da Silva', decision: 'Which room and time slot each class gets, to cut cost and conflicts.', model: 'Timetabling MILP', hue: 265 },
  { n: 4, title: 'Music Festival Lineup', members: 'Tanatswa Njanji & Kristina Zamotaeva', decision: 'Which artists to book to earn the most ticket revenue within the budget.', model: 'Knapsack IP', hue: 320 },
  { n: 5, title: 'New Balance Running Price Ladder', members: 'John Gikas & Cem Cereb', decision: 'What price to set on each running shoe to earn the most margin after cannibalization.', model: 'Nonlinear pricing', hue: 12 },
  { n: 6, title: 'Saving Minutes, Saving Lives', members: 'Quynh Chi Le, Ngoc Thach Nhan & Shivani', decision: 'Where Wake County should base its 32 ambulances so the most residents are within 8 minutes.', model: 'Coverage MILP', hue: 150 },
  { n: 7, title: 'IPL Auction', members: 'Kushal Rajesh Sharma', decision: 'Which players an IPL franchise should buy at auction, and the most it should bid for each.', model: 'Predict-then-optimize', hue: 45 },
  { n: 8, title: 'Olist Last-Mile Delivery', members: 'Anshuman Agrawal, Inka Ryter & Juan Diego Ortega Lasso', decision: 'Which vehicle serves which customer, and in what order.', model: 'Vehicle routing', hue: 185 },
];

// The four beats of the project rubric that a listener can judge from the room.
export const beats = [
  { key: 'decision', label: 'The decision', hint: 'A real decision that someone owns?' },
  { key: 'model', label: 'The model', hint: 'An honest objective and constraints?' },
  { key: 'answer', label: 'The answer', hint: 'A solved answer with a dollar (or minute) figure?' },
  { key: 'sensitivity', label: 'The sensitivity', hint: 'Do they show what would change the answer?' },
];
