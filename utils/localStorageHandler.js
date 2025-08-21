export const localStorageHandler = () => {
  const getItem = (key) => {
    return localStorage ? localStorage.getItem(key) : null;
  };

  const setItem = (key, value) => {
    if (localStorage) {
      localStorage.setItem(key, value);
    }
    return value;
  };

  return {
    getItem,
    setItem,
  };
};
