const STORAGE_KEY = "cinema-ticket-cart";

export const loadCart = () => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) {
      return undefined;
    }

    return JSON.parse(data);
  } catch (error) {
    console.error(error);
    return undefined;
  }
};

export const saveCart = (state) => {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(state)
    );
  } catch (error) {
    console.error(error);
  }
};