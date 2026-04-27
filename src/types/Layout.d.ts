type MenuItem = {
  icon: string;
  url: string;
  children?: Record<string, MenuItem>;
  class: string;
};

type Menu = Record<string, MenuItem>;
