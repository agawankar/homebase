import HomeIcon from "@mui/icons-material/Home";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import RestaurantIcon from "@mui/icons-material/Restaurant";
import FlightIcon from "@mui/icons-material/Flight";
import SchoolIcon from "@mui/icons-material/School";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import BoltIcon from "@mui/icons-material/Bolt";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import MovieIcon from "@mui/icons-material/Movie";
import CategoryIcon from "@mui/icons-material/Category";
import WorkRoundedIcon from "@mui/icons-material/WorkRounded";

const ICONS_BY_NAME = {
  Household: HomeIcon,
  Groceries: ShoppingCartIcon,
  Restaurant: RestaurantIcon,
  Travel: FlightIcon,
  Education: SchoolIcon,
  Shopping: ShoppingBagIcon,
  EMI: AccountBalanceIcon,
  Utilities: BoltIcon,
  Health: LocalHospitalIcon,
  Entertainment: MovieIcon,
};

export const iconForCategory = (name) => ICONS_BY_NAME[name] || CategoryIcon;

export const iconForIncome = () => WorkRoundedIcon;

// Single call site (like iconForCategory/iconForIncome) so callers never
// pick between the two via an inline ternary in JSX/render scope.
export const iconForTransaction = (item) =>
  item.kind === "expense" ? iconForCategory(item.category?.name) : iconForIncome();
