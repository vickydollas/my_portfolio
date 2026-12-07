import { Link } from "react-router-dom";

function Logo() {
  return (
    <div>
      <Link to='/' className='flex gap-3 items-center' aria-label='Vicky, go to the home page'>
        <span className="bg-white text-black text-2xl rounded-full py-2 px-4">V</span>
        <span className='text-xl font-bold text-textColor'>VICKY</span>
      </Link>
    </div>
  );
}

export default Logo;
