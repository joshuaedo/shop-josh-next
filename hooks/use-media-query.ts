import * as React from 'react';

// The same widths Tailwind uses, so the code and the styles always agree on the layout.
const queries = {
  sm: '(min-width: 481px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1024px)',
  xl: '(min-width: 1441px)',
};

const none = { sm: false, md: false, lg: false, xl: false };

const useMediaQuery = () => {
  const [matches, setMatches] = React.useState(none);

  React.useEffect(() => {
    const lists = Object.values(queries).map((query) => matchMedia(query));
    const update = () => {
      const [sm, md, lg, xl] = lists.map((list) => list.matches);
      setMatches({ sm, md, lg, xl });
    };

    update();
    lists.forEach((list) => list.addEventListener('change', update));
    return () =>
      lists.forEach((list) => list.removeEventListener('change', update));
  }, []);

  return matches;
};

export default useMediaQuery;
