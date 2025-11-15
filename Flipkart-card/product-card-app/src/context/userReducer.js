export const initialUI = {
  
};

export const userReducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return { ...state, list: [action.payload, ...state.list] };

    case "DELETE":
      return {
        ...state,
        list: state.list.filter((_, i) => i !== action.payload.index)
      };

    case "START_EDIT":
      return { ...state, editing: { index: action.payload.index, item: action.payload.item } };

    case "CANCEL_EDIT":
      return { ...state, editing: null };

    case "UPDATE": {
      const { index, item } = action.payload;
      const newList = state.list.map((it, i) => (i === index ? item : it));
      return { ...state, list: newList, editing: null };
    }

    case "SET_SEARCH":
      return { ...state, ui: { ...state.ui, search: action.payload } };

    case "SET_FILTER":
      return { ...state, ui: { ...state.ui, ...action.payload } };

    case "SET_SORT":
      return { ...state, ui: { ...state.ui, sortBy: action.payload } };

    default:
      return state;
  }
};
