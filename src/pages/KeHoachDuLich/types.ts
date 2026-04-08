export type DestinationType = 'Biển' | 'Núi' | 'Thành phố';

export interface ExpenseItem {
  id: string;
  category: string; 
  amount: number;   
}

export interface Destination {
  id: string;
  name: string;
  image: string;           
  type: DestinationType;   
  rating: number;          
  description: string;     
  visitTime: number;       
  expenses: ExpenseItem[]; 
  lat: number;             
  lng: number;             
}

export interface ItineraryDest {
  id: string;
  destinationId: string;    
  travelTime: number;       
  startTime: string;        
  departurePointId: string; 
  departureTime: string;    
}


export interface ItineraryDay {
  id: string;
  date: string;                  
  destinations: ItineraryDest[]; 
}


export interface Itinerary {
  id: string;
  title: string;           
  maxBudget: number;       
  days: ItineraryDay[];    
}