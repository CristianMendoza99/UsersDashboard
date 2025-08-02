import { create } from "zustand";
import { User } from "@interfaces";

type State = {
   loader: boolean
   data: User[] | null
}

type Actions = {
   setState: (state: Partial<State>) => void
}

type IAppStore = State & Actions

const initialState: State = {
   loader: false,

   data: []
}

/**
 * Creamos el store con zustand para manejo de estados.
 */
export const useAppStore = create<IAppStore>((set) => ({
   ...initialState,
   setState: (state: Partial<State>) => set({ ...state })
}))
