import chefImg from "../assets/chef.png";

const Header = () => {
  return (
    <header className="flex items-center justify-center gap-5 bg-white py-5 drop-shadow-md">
      <img src={chefImg} alt="Chef" className="w-12" />
      <h1 className="text-2xl font-medium">Chef Claude</h1>
    </header>
  );
};

export default Header;
