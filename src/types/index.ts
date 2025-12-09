export type Pacient = {
    id: string;
    name: string;
    caretaker: string;
    email: string;
    date: string;
    symptoms: string;
};

export type DraftPacient =  Omit<Pacient, "id">;