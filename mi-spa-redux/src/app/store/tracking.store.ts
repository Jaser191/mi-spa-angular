import { createAction, createReducer, on, props } from '@ngrx/store';

export interface TrackingState {
  tags: { [tag: string]: number };
}

export const initialTrackingState: TrackingState = {
  tags: {}
};

// Punto 7: Action para actualizar la cuenta de tracking tags en Redux
export const trackearClick = createAction(
  '[Tracking] Registrar Click',
  props<{ tag: string }>()
);

// Reducer puro (sin mutar el estado original)
export const trackingReducer = createReducer(
  initialTrackingState,
  on(trackearClick, (state, { tag }) => ({
    ...state,
    tags: {
      ...state.tags,
      [tag]: (state.tags[tag] || 0) + 1
    }
  }))
);
